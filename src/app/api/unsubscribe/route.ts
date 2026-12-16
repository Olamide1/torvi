import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/db/models/User";
import { readUnsubToken } from "@/lib/unsubscribe";

// POST so mail scanners that pre-fetch links cannot unsubscribe people by accident.
// Also serves the one-click List-Unsubscribe header (mail clients POST to the same URL).
export async function POST(req: Request) {
  const url = new URL(req.url);
  const email = readUnsubToken(url.searchParams.get("t"));
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? url.origin;
  if (!email) return NextResponse.redirect(new URL("/unsubscribe?error=1", appUrl), 303);

  await connectDB();
  await User.updateOne(
    { email },
    { $set: { "marketing.unsubscribed": true, "marketing.unsubscribedAt": new Date() } }
  );
  return NextResponse.redirect(new URL("/unsubscribed", appUrl), 303);
}
