import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/db/models/User";
import "@/lib/db/models/Track";
import "@/lib/db/models/Archetype";
import { sendKitEmail } from "@/lib/email";
import { serverTrackLead } from "@/lib/conversions/server";
import { sendMetaEvent, metaContextFromRequest } from "@/lib/meta-capi";
import { metaRole } from "@/lib/meta-role";
import { sanitizeAttribution } from "@/lib/attribution-server";
import { verifySession } from "@/lib/auth/session";

export async function GET(req: Request) {
  try {
    // Lists real users, so admins only. Nothing in the app calls this.
    const session = await verifySession();
    if (!session?.isAdmin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    await connectDB();
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");
    const query = email ? { email: email.toLowerCase() } : {};
    const users = await User.find(query)
      .populate("trackId", "name slug")
      .populate("archetypeId", "name slug")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json({ users });
  } catch {
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const email = body.email?.toLowerCase();
    if (!email) return NextResponse.json({ error: "email is required" }, { status: 400 });

    // Only these fields may be set by an anonymous caller. Billing/learning
    // state beyond "lead" is set by Stripe webhooks and the app, never the client.
    const attribution = sanitizeAttribution(body.attribution);
    const safe = {
      email,
      fullName: typeof body.fullName === "string" ? body.fullName.slice(0, 200) : "",
      quizRole: typeof body.quizRole === "string" ? body.quizRole.slice(0, 100) : null,
      quizGoal: typeof body.quizGoal === "string" ? body.quizGoal.slice(0, 100) : null,
      learningStatus: "lead" as const,
      ...(attribution && { attribution }),
      // Starts the follow-up email sequence (see lib/automation/nurture.ts). Only new leads get this.
      marketing: { nurtureStartAt: new Date(), nurtureStep: 0 },
    };

    // Upsert: create if not exists, return existing if duplicate
    const isNew = !(await User.exists({ email }));
    let user;
    if (isNew) {
      user = await User.create(safe);
    } else {
      // Existing user: keep first touch, refresh last touch if they came back via an ad
      const update: Record<string, unknown> = {};
      if (attribution?.last) update["attribution.last"] = attribution.last;
      const existing = await User.findOne({ email }).select("attribution").lean();
      if (attribution?.first && !existing?.attribution?.first) update["attribution.first"] = attribution.first;
      user = Object.keys(update).length
        ? await User.findOneAndUpdate({ email }, { $set: update }, { new: true }).lean()
        : await User.findOne({ email }).lean();
    }

    // Send starter kit email + fire server-side lead conversion for new leads
    if (isNew && !email.endsWith("@example.com")) {
      const roleLabel = typeof body.roleLabel === "string" ? body.roleLabel : "Torvi";
      sendKitEmail(email, roleLabel).catch(() => {});
      serverTrackLead(email).catch(() => {});
      // Meta CAPI Lead. Same event id as the browser Lead so Meta counts it once.
      const ctx = metaContextFromRequest(req);
      const eventId = typeof body.eventId === "string" ? body.eventId.slice(0, 100) : undefined;
      await sendMetaEvent({
        eventName: "Lead",
        eventId,
        customData: { content_name: "Role kit", ...(metaRole(safe.quizRole) && { role: metaRole(safe.quizRole)! }) },
        email,
        eventSourceUrl: ctx.eventSourceUrl,
        clientIp: ctx.clientIp,
        userAgent: ctx.userAgent,
        fbp: ctx.fbp,
        fbc: ctx.fbc,
      });
    }

    // Public endpoint: return only the id, and the same status for new and existing emails,
    // so it cannot be used to read someone's record or to check whether an email is registered.
    return NextResponse.json({ user: { _id: user?._id } }, { status: 200 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to create user";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
