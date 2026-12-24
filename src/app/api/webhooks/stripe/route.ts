import { NextResponse } from "next/server";
import Stripe from "stripe";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/db/models/User";
import { Track } from "@/lib/db/models/Track";
import { sendWelcomeEmail, sendMembershipWelcomeEmail, sendRefundEmail } from "@/lib/email";
import { bonusSessionUrl, isBonusOpen } from "@/lib/bonus";
import { parseTier } from "@/lib/tiers";
import { applySupportUpgrade } from "@/lib/billing/upgrade";
import { sendMetaEventOnce } from "@/lib/meta-capi";

// Maps quiz role IDs to track slugs seeded in the DB
const ROLE_TO_TRACK: Record<string, string> = {
  product_manager: "product-pm",
  ops_leader: "ops-workflow",
  consultant: "consultant-client",
  founder: "product-pm",
  team_lead: "ops-workflow",
};

function getStripe() { return new Stripe(process.env.STRIPE_SECRET_KEY!); }

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  await connectDB();

  // --- One-time guides purchase (tier in session metadata) ---
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    if (session.payment_status !== "paid") {
      return NextResponse.json({ ok: true });
    }

    // Only handle one-time payments here; subscriptions are handled below
    if (session.mode !== "payment") {
      return NextResponse.json({ ok: true });
    }

    // This Stripe account also takes payments for other products, and Stripe sends every payment event
    // to every endpoint. Only handle sessions that Torvi's own checkout created (they carry a tier,
    // or the support-upgrade flag). Anything else must not become a Torvi Purchase or email.
    if (!session.metadata?.tier && session.metadata?.upgrade !== "support") {
      return NextResponse.json({ ok: true });
    }

    // Server-side Purchase to Meta. The webhook is the only source (never the browser), once per session id.
    {
      const m = session.metadata ?? {};
      await sendMetaEventOnce(`Purchase:${session.id}`, {
        eventName: "Purchase",
        eventId: session.id, // same id the browser Purchase uses (see PurchaseTracker), so Meta deduplicates
        email: session.customer_details?.email ?? m.email,
        value: (session.amount_total ?? 0) / 100,
        currency: (session.currency ?? "eur").toUpperCase(),
        eventSourceUrl: m.meta_url,
        clientIp: m.meta_ip,
        userAgent: m.meta_ua,
        fbp: m.meta_fbp,
        fbc: m.meta_fbc,
      });
    }

    const email = (
      session.metadata?.email ?? session.customer_details?.email ?? ""
    ).toLowerCase();

    if (!email) return NextResponse.json({ ok: true });

    // Support upgrade (+support on top of Guides). Must be handled before the purchase logic below,
    // which would reset the buyer to "enrolled" and set their plan back to Guides.
    if (session.metadata?.upgrade === "support") {
      try {
        await applySupportUpgrade(email);
      } catch {
        console.error("Failed to apply support upgrade:", email);
        return NextResponse.json({ error: "DB update failed" }, { status: 500 });
      }
      return NextResponse.json({ ok: true });
    }

    try {
      // Resolve track from quiz role if present
      const quizRole = session.metadata?.role ?? "";
      const trackSlug = ROLE_TO_TRACK[quizRole] ?? null;
      let trackId = null;
      if (trackSlug) {
        const track = await Track.findOne({ slug: trackSlug }).lean();
        if (track) trackId = track._id;
      }

      const updateFields: Record<string, unknown> = {
        billingStatus: "paid",
        learningStatus: "enrolled",
        plan: parseTier(session.metadata?.tier),
        stripeCustomerId: session.customer as string,
        "marketing.paidAt": new Date(),
      };
      if (trackId) updateFields.trackId = trackId;

      const user = await User.findOneAndUpdate(
        { email },
        updateFields,
        { new: true }
      );

      if (user) {
        const trackLabel = trackSlug?.replace("-", " / ") ?? "your role";
        // Early-buyer bonus: judged by when the purchase happened, not when this webhook ran.
        const bonus = isBonusOpen(session.created * 1000) ? { url: bonusSessionUrl() } : null;
        await sendWelcomeEmail(email, user.fullName ?? "", trackLabel, parseTier(session.metadata?.tier), bonus).catch((e) =>
          console.error("welcome email failed:", e instanceof Error ? e.message : e)
        );
      }
    } catch {
      console.error("Failed to update user after payment:", email);
      return NextResponse.json({ error: "DB update failed" }, { status: 500 });
    }
  }

  // --- Refund: a fully refunded Torvi purchase ends access (the 7-day refund promise) ---
  if (event.type === "charge.refunded") {
    const charge = event.data.object as Stripe.Charge;
    // Only full refunds end access. Partial refunds are left for a person to handle.
    if (!charge.refunded) return NextResponse.json({ ok: true });
    const paymentIntent = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
    if (!paymentIntent) return NextResponse.json({ ok: true });

    try {
      // Torvi checkouts do not create a Stripe customer, so find the purchase through its checkout session.
      const found = await getStripe().checkout.sessions.list({ payment_intent: paymentIntent, limit: 1 });
      const refunded = found.data[0];
      // Ignore refunds for other products on this Stripe account.
      if (!refunded || (!refunded.metadata?.tier && refunded.metadata?.upgrade !== "support")) {
        return NextResponse.json({ ok: true });
      }
      const email = (refunded.metadata?.email ?? refunded.customer_details?.email ?? "").toLowerCase();
      if (!email) return NextResponse.json({ ok: true });

      if (refunded.metadata?.upgrade === "support") {
        // The +support add-on was refunded: back to Guides, access stays.
        await User.updateOne({ email, plan: "guides_support" }, { $set: { plan: "guides" }, $unset: { "marketing.supportUpgradedAt": "" } });
        return NextResponse.json({ ok: true });
      }

      // Idempotent: only a currently-paid account changes, so a repeated event sends no second email.
      const user = await User.findOneAndUpdate(
        { email, billingStatus: "paid" },
        { $set: { billingStatus: "refunded", plan: null } },
        { new: true }
      );
      if (user) {
        await sendRefundEmail(email, user.fullName ?? "").catch((e) => console.error("refund email failed:", e instanceof Error ? e.message : e));
      }
    } catch (e) {
      console.error("Failed to process refund:", e instanceof Error ? e.message : e);
      return NextResponse.json({ error: "Refund handling failed" }, { status: 500 }); // Stripe retries
    }
    return NextResponse.json({ ok: true });
  }

  // --- Membership subscription created ---
  if (event.type === "customer.subscription.created") {
    const subscription = event.data.object as Stripe.Subscription;
    const customerId = subscription.customer as string;

    try {
      const user = await User.findOneAndUpdate(
        { stripeCustomerId: customerId },
        {
          billingStatus: "membership_active",
          learningStatus: "member_active",
          upsellStatus: "converted",
          stripeSubscriptionId: subscription.id,
        },
        { new: true }
      );

      if (user) {
        await sendMembershipWelcomeEmail(user.email, user.fullName ?? "");
      }
    } catch {
      console.error("Failed to activate membership:", customerId);
      return NextResponse.json({ error: "DB update failed" }, { status: 500 });
    }
  }

  // --- Membership subscription cancelled ---
  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object as Stripe.Subscription;
    const customerId = subscription.customer as string;

    try {
      await User.findOneAndUpdate(
        { stripeCustomerId: customerId },
        {
          billingStatus: "paid",
          learningStatus: "churned",
          stripeSubscriptionId: null,
        }
      );
    } catch {
      console.error("Failed to cancel membership:", customerId);
      return NextResponse.json({ error: "DB update failed" }, { status: 500 });
    }
  }

  // --- Payment failed on subscription ---
  if (event.type === "invoice.payment_failed") {
    const invoice = event.data.object as Stripe.Invoice;
    const customerId = invoice.customer as string;

    try {
      await User.findOneAndUpdate(
        { stripeCustomerId: customerId },
        { billingStatus: "payment_issue" }
      );
    } catch {
      console.error("Failed to flag payment issue:", customerId);
    }
  }

  return NextResponse.json({ ok: true });
}
