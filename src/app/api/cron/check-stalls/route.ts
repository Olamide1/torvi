import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { runStallCheck } from "@/lib/automation/progression";

// Called daily by the Netlify scheduled function netlify/functions/stall-check.mts.
// Add ?dry=1 to preview how many people it would email without changing anything.
// Protected by a shared secret in production.
export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    const auth = req.headers.get("authorization");
    const secret = process.env.CRON_SECRET;
    if (!secret || auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  await connectDB();
  const dry = new URL(req.url).searchParams.get("dry") === "1";
  const result = await runStallCheck(dry);
  return NextResponse.json({ ok: true, ...result });
}
