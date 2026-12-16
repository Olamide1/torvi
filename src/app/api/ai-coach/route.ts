import { NextResponse } from "next/server";
import OpenAI from "openai";
import { connectDB } from "@/lib/db/mongodb";
import { AIHelpThread } from "@/lib/db/models/AIHelpThread";
import { User } from "@/lib/db/models/User";
import { Guide } from "@/lib/db/models/Guide";
import { verifySession } from "@/lib/auth/session";
import "@/lib/db/models/Track";
import "@/lib/db/models/Archetype";

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function GET(req: Request) {
  try {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
    await connectDB();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 });
    if (userId !== session.userId && !session.isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const threads = await AIHelpThread.find({ userId })
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();
    return NextResponse.json({ threads });
  } catch {
    return NextResponse.json({ error: "Failed to fetch AI threads" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await verifySession();
    if (!session) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
    await connectDB();
    const body = await req.json();
    const { userId, message, threadId } = body;

    if (!userId || !message || typeof message !== "string") {
      return NextResponse.json({ error: "userId and message required" }, { status: 400 });
    }
    if (userId !== session.userId && !session.isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    if (message.length > 2000) {
      return NextResponse.json({ error: "Please keep your message under 2,000 characters." }, { status: 400 });
    }

    // Load user context
    const user = await User.findById(userId)
      .populate("trackId", "name slug")
      .populate("archetypeId", "name slug")
      .lean();

    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
    if (user.billingStatus !== "paid" && !session.isAdmin) {
      return NextResponse.json({ error: "The AI coach is available once you have the guides." }, { status: 403 });
    }

    // Daily cap per learner so one account cannot run up the model bill.
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const sentToday = await AIHelpThread.aggregate([
      { $match: { userId: user._id } },
      { $unwind: "$messages" },
      { $match: { "messages.role": "user", "messages.timestamp": { $gte: since } } },
      { $count: "n" },
    ]);
    if ((sentToday[0]?.n ?? 0) >= 40) {
      return NextResponse.json({ error: "You have reached today's coach limit. Try again tomorrow." }, { status: 429 });
    }

    const trackName =
      user.trackId && typeof user.trackId === "object" && "name" in user.trackId
        ? (user.trackId as { name: string }).name
        : "your track";
    const archetypeName =
      user.archetypeId && typeof user.archetypeId === "object" && "name" in user.archetypeId
        ? (user.archetypeId as { name: string }).name
        : "your build type";

    // Path-aware guide retrieval — week + track + archetype priority.
    // Track-level and archetype-specific guides share the same trackId, so
    // without archetypeId set we must exclude archetype-specific guides
    // explicitly, or every archetype's guide for this week would match.
    const contextQuery: Record<string, unknown> = user.archetypeId
      ? {
          weekId: user.currentWeek,
          $or: [
            { archetypeId: user.archetypeId },
            { archetypeId: null, trackId: user.trackId },
            { trackId: null },
          ],
        }
      : {
          weekId: user.currentWeek,
          archetypeId: null,
          $or: [{ trackId: user.trackId }, { trackId: null }],
        };
    const relevantGuides = await Guide.find(contextQuery)
      .select("title purpose expectedOutput commonMistakes doneChecklist")
      .limit(5)
      .lean();

    // Get or create thread
    let thread;
    if (threadId) {
      thread = await AIHelpThread.findOne({ _id: threadId, userId: user._id });
    }
    if (!thread) {
      thread = new AIHelpThread({
        userId,
        currentWeek: user.currentWeek,
        trackId: user.trackId,
        archetypeId: user.archetypeId,
        currentGuideId: user.currentGuideId,
        currentGuideStep: user.currentGuideStep,
        blockerCategory: body.blockerCategory ?? "general",
        messages: [],
      });
    }

    thread.messages.push({ role: "user", content: message, timestamp: new Date() });

    let aiResponse: string;

    if (openai) {
      // System prompt is path-aware and scoped — not a general coding assistant
      const systemPrompt = [
        `You are the Torvi AI coach. You are calm, direct, and exact.`,
        `You help learners ship one useful work tool. You do not give generic advice.`,
        ``,
        `Current learner context:`,
        `- Step: ${(user.currentWeek ?? 0) + 1} of 5`,
        `- Track: ${trackName}`,
        `- Build type: ${archetypeName}`,
        `- Learning state: ${user.learningStatus}`,
        relevantGuides.length > 0
          ? [
              ``,
              `Relevant guides for this learner's current stage:`,
              ...relevantGuides.map(
                (g) =>
                  `- ${g.title}: ${g.purpose}. Expected output: ${g.expectedOutput}.`
              ),
            ].join("\n")
          : "",
        ``,
        `Rules:`,
        `- Ask what they are trying to do if unclear`,
        `- Ask what went wrong and what they already tried`,
        `- Point to the exact guide or step if relevant`,
        `- Give hints in stages, not full solutions`,
        `- Stay within the scope of their current step and build type`,
        `- If the blocker needs a person, say so plainly: the Guides + support plan includes email help, and anyone can use the contact page. Never mention office hours, a cohort or Slack, they do not exist`,
        `- Do not act like a general chatbot`,
        `- Keep responses short and direct`,
      ]
        .filter((l) => l !== "")
        .join("\n");

      const previousMessages = (thread.messages as Array<{ role: string; content: string }>)
        .slice(-10) // keep last 10 messages for context
        .map((m) => ({ role: m.role as "user" | "assistant", content: m.content }));

      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [{ role: "system", content: systemPrompt }, ...previousMessages],
          max_tokens: 600,
          temperature: 0.4,
        });
        aiResponse = completion.choices[0]?.message?.content ?? "I was unable to generate a response. Try again.";
      } catch (e) {
        console.error("ai-coach model error:", e instanceof Error ? e.message : e);
        aiResponse =
          "The AI coach is temporarily unavailable. Your message is saved. Please try again in a little while, or send us a note on the contact page and we will help you directly.";
      }
    } else {
      // No API key — return a clear placeholder
      aiResponse =
        "The AI coach is temporarily unavailable. Please try again in a little while, or send us a note on the contact page and we will help you directly.";
    }

    thread.messages.push({ role: "assistant", content: aiResponse, timestamp: new Date() });
    await thread.save();

    return NextResponse.json({ threadId: thread._id, response: aiResponse });
  } catch (err) {
    console.error("ai-coach error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "The AI coach hit a problem. Please try again." }, { status: 500 });
  }
}
