import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { runNurture } from "@/lib/automation/nurture";

// Called hourly by the scheduled function in netlify/functions/nurture.mts.
// Same shared-secret protection as the other cron route. Add ?dry=1 to preview without sending.
export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    const auth = req.headers.get("authorization");
    if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }
  const dry = new URL(req.url).searchParams.get("dry") === "1";
  await connectDB();
  const result = await runNurture(dry);
  return NextResponse.json({ ok: true, ...result });
}
