"use client";

import { useState } from "react";
import Link from "next/link";
import { attributionPayload } from "@/lib/attribution";
import { trackEvent, trackConversion } from "@/lib/analytics";
import { newEventId, trackMetaEvent } from "@/lib/meta-pixel";
import { TIERS, type Tier } from "@/lib/tiers";
import { EarlyBuyerBonus } from "@/components/EarlyBuyerBonus";

const FEATURES: Record<Tier, string[]> = {
  guides: [
    "Every guide for your role, step by step",
    "Exact prompts, checklists and common mistakes",
    "AI coach inside the app",
    "Certificate when you ship",
  ],
  guides_support: [
    "Everything in Guides",
    "Direct email support, reply within 2 working days",
    "Peer matching on request",
  ],
};

interface Props {
  role?: string | null;
  location: string;
}

/** Two-tier self-serve checkout. Collects an email, then sends the buyer to Stripe. */
export function TierCheckout({ role = null, location }: Props) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState<Tier | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function buy(tier: Tier) {
    if (!email) {
      setError("Enter your work email first.");
      return;
    }
    setLoading(tier);
    setError(null);
    trackEvent("checkout_tier_clicked", { tier, location, role: role ?? undefined });
    const eventId = newEventId();
    trackMetaEvent(
      "InitiateCheckout",
      { value: TIERS[tier].price, currency: "EUR", content_name: TIERS[tier].label },
      eventId
    );
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role, tier, eventId, ...attributionPayload() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }
      trackConversion("initiate_checkout", { value: TIERS[tier].price, currency: "EUR" });
      window.location.href = data.url;
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-[#1C1917] mb-1.5" htmlFor={`email-${location}`}>
        Your work email
      </label>
      <input
        id={`email-${location}`}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        autoComplete="email"
        className="w-full sm:max-w-sm h-11 px-3 text-sm rounded border border-[#E7E5E4] bg-white text-[#1C1917] placeholder-[#A8A29E] outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8] mb-5"
      />

      <div className="grid sm:grid-cols-2 gap-4">
        {(Object.keys(TIERS) as Tier[]).map((tier) => {
          const featured = tier === "guides";
          return (
            <div
              key={tier}
              className={`rounded-lg p-6 bg-white flex flex-col ${
                featured ? "border-2 border-[#1D4ED8]" : "border border-[#E7E5E4]"
              }`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-2">
                {TIERS[tier].label}
              </p>
              <p className="text-3xl font-semibold text-[#1C1917] tracking-[-0.03em] leading-none">
                €{TIERS[tier].price}
              </p>
              <p className={`text-xs text-[#78716C] mt-1 ${tier === "guides" ? "mb-3" : "mb-5"}`}>one-time · lifetime access</p>
              {tier === "guides" && <EarlyBuyerBonus />}
              <ul className="space-y-2 mb-6 text-sm text-[#1C1917] leading-[1.6] flex-1">
                {FEATURES[tier].map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span className="mt-1 w-4 h-4 shrink-0 rounded-full bg-[#F0FDF4] flex items-center justify-center text-[10px] text-[#15803D]" aria-hidden="true">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => buy(tier)}
                disabled={loading !== null}
                className={`h-11 min-h-[44px] w-full text-sm font-medium rounded transition-colors disabled:opacity-60 ${
                  featured
                    ? "bg-[#1D4ED8] text-white hover:bg-[#1e40af]"
                    : "bg-white text-[#1D4ED8] border border-[#1D4ED8] hover:bg-[#EFF6FF]"
                }`}
              >
                {loading === tier ? "Redirecting to checkout…" : `Get ${TIERS[tier].label} — €${TIERS[tier].price}`}
              </button>
              <p className="text-xs text-[#57534E] text-center mt-2.5">7-day full refund, no questions asked</p>
            </div>
          );
        })}
      </div>

      {error && <p className="text-xs text-red-600 mt-3">{error}</p>}
      <p className="text-xs text-[#57534E] leading-[1.6] mt-4 max-w-2xl">
        <span className="font-semibold text-[#1C1917]">Not included in the price:</span> the tools you build with. Claude and Cursor both have free plans, but Cursor&apos;s free plan has limited usage, so a longer build may need a paid plan. You also create a Claude API key, which Anthropic bills by usage. Check each tool&apos;s current pricing before you start.
      </p>
      <p className="text-xs text-[#78716C] mt-4">
        Secure checkout by Stripe · Invoice by email ·{" "}
        <Link href="/refund" className="underline underline-offset-2 hover:text-[#1C1917]">
          7-day refund policy
        </Link>
      </p>
    </div>
  );
}
