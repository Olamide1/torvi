import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import Stripe from "stripe";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/db/models/User";
import { createSession } from "@/lib/auth/session";
import { serverTrackPurchase } from "@/lib/conversions/server";

function getStripe() { return new Stripe(process.env.STRIPE_SECRET_KEY!); }

function isAdminEmail(email: string): boolean {
  const adminEmails = (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase());
  return adminEmails.includes(email.toLowerCase());
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("session_id");
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (!sessionId) {
    return NextResponse.redirect(new URL("/", appUrl));
  }

  try {
    const stripeSession = await getStripe().checkout.sessions.retrieve(sessionId);

    if (stripeSession.payment_status !== "paid") {
      return NextResponse.redirect(new URL("/quiz", appUrl));
    }

    const email =
      (stripeSession.metadata?.email ?? stripeSession.customer_details?.email ?? "").toLowerCase();

    if (!email) {
      return NextResponse.redirect(new URL("/login", appUrl));
    }

    await connectDB();
    const user = await User.findOne({ email }).lean();

    if (!user) {
      return NextResponse.redirect(new URL("/login", appUrl));
    }

    // Stripe has confirmed this payment above. Mark the account paid right away so the buyer is
    // never bounced to the enrol page if this redirect beats the webhook. The webhook still runs and
    // sets plan, role and the welcome email. Only free accounts are touched (never refunded ones).
    await User.updateOne({ _id: user._id, billingStatus: "free" }, { $set: { billingStatus: "paid" } });

    await createSession(String(user._id), isAdminEmail(email));

    // Server-side purchase conversion (value comes from the Stripe session)
    const amountTotal = stripeSession.amount_total ? stripeSession.amount_total / 100 : 49;

    // Hand the confirmed purchase to the browser so the pixel can send its half of the Meta Purchase
    // (same event id as the webhook's server event: the Stripe session id). Short-lived, not httpOnly.
    (await cookies()).set(
      "torvi_purchase",
      JSON.stringify({ id: stripeSession.id, value: amountTotal, currency: (stripeSession.currency ?? "eur").toUpperCase() }), // Next URL-encodes cookie values itself
      { maxAge: 600, path: "/", sameSite: "lax", secure: process.env.NODE_ENV === "production" }
    );
    serverTrackPurchase(email, amountTotal, stripeSession.id, `${appUrl}/mission`).catch(() => {});

    const doneUrl = new URL("/auth/done", appUrl);
    doneUrl.searchParams.set("uid", String(user._id));
    doneUrl.searchParams.set("next", "/mission");

    return NextResponse.redirect(doneUrl);
  } catch {
    return NextResponse.redirect(new URL("/login", appUrl));
  }
}
