import { NextResponse } from "next/server";
import Stripe from "stripe";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/db/models/User";
import { sanitizeAttribution } from "@/lib/attribution-server";
import { TIERS, parseTier } from "@/lib/tiers";
import { metaContextFromRequest, sendMetaEvent } from "@/lib/meta-capi";
import { randomUUID } from "crypto";

function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!);
}

export async function POST(req: Request) {
  try {
    const { email: rawEmail, role, tier: rawTier, attribution: rawAttribution, eventId: rawEventId } = await req.json();
    const tier = parseTier(rawTier);
    const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : rawEmail;
    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    // Make sure a user record exists (with ad attribution) before payment, so the
    // Stripe webhook and post-payment login can always find them.
    try {
      await connectDB();
      const attribution = sanitizeAttribution(rawAttribution);
      const existing = await User.findOne({ email }).select("learningStatus attribution").lean();
      if (!existing) {
        await User.create({
          email,
          fullName: email.split("@")[0],
          learningStatus: "checkout_started",
          quizRole: typeof role === "string" ? role.slice(0, 100) : null,
          ...(attribution && { attribution }),
        });
      } else {
        const set: Record<string, unknown> = {};
        if (existing.learningStatus === "lead") set.learningStatus = "checkout_started";
        if (attribution?.last) set["attribution.last"] = attribution.last;
        if (attribution?.first && !existing.attribution?.first) set["attribution.first"] = attribution.first;
        if (Object.keys(set).length) await User.updateOne({ email }, { $set: set });
      }
    } catch (e) {
      console.error("checkout: failed to upsert user", e); // never block payment on this
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    // Facts the webhook needs to send a server-side Purchase to Meta (read back from session metadata).
    const ctx = metaContextFromRequest(req);
    const metaMeta: Record<string, string> = {
      meta_event_id: randomUUID(),
      ...(ctx.fbp && { meta_fbp: ctx.fbp }),
      ...(ctx.fbc && { meta_fbc: ctx.fbc }),
      ...(ctx.clientIp && { meta_ip: ctx.clientIp }),
      ...(ctx.userAgent && { meta_ua: ctx.userAgent }),
      ...(ctx.eventSourceUrl && { meta_url: ctx.eventSourceUrl.slice(0, 450) }),
    };

    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price: process.env[TIERS[tier].envKey]!,
          quantity: 1,
        },
      ],
      customer_email: email,
      invoice_creation: { enabled: true },
      metadata: { email, role: role ?? "", tier, ...metaMeta },
      success_url: `${appUrl}/api/auth/stripe-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/quiz`,
      allow_promotion_codes: true,
    });

    // Server-side InitiateCheckout, same event id as the browser event so Meta counts it once.
    await sendMetaEvent({
      eventName: "InitiateCheckout",
      eventId: typeof rawEventId === "string" ? rawEventId.slice(0, 100) : undefined,
      email,
      value: TIERS[tier].price,
      currency: "EUR",
      customData: { content_name: TIERS[tier].label },
      eventSourceUrl: ctx.eventSourceUrl,
      clientIp: ctx.clientIp,
      userAgent: ctx.userAgent,
      fbp: ctx.fbp,
      fbc: ctx.fbc,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Checkout failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
