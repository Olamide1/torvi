"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "@/lib/consent";
import { newEventId, trackMetaEvent } from "@/lib/meta-pixel";

const PRICING_FLAG = "torvi_meta_pricing_viewed";

/** ViewContent, once per browser session, the first time the #pricing section scrolls into view. */
export function PricingViewTracker() {
  const pathname = usePathname();
  const consent = useConsent();

  useEffect(() => {
    if (consent !== "granted" || sessionStorage.getItem(PRICING_FLAG)) return;
    const el = document.getElementById("pricing");
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        sessionStorage.setItem(PRICING_FLAG, "1");
        trackMetaEvent("ViewContent", { content_name: "Pricing", currency: "EUR" }, newEventId());
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname, consent]);

  return null;
}

/** Custom event for the free sample guide page. */
export function SampleGuideTracker() {
  const consent = useConsent();
  const sent = useRef(false);

  useEffect(() => {
    if (consent !== "granted" || sent.current) return;
    sent.current = true;
    trackMetaEvent("SampleGuideOpened", { content_name: "Sample guide" }, newEventId());
  }, [consent]);

  return null;
}

const PURCHASE_COOKIE = "torvi_purchase";

/**
 * Browser Purchase, sent once, only after Stripe has confirmed the payment. The success route
 * (/api/auth/stripe-success) leaves a 10-minute cookie with the Stripe session id and the amount
 * Stripe charged. The event id is that session id, the same id the webhook uses for the server-side
 * Purchase, so Meta counts the two as one. Waits for cookie consent; the cookie is cleared once sent.
 */
export function PurchaseTracker() {
  const consent = useConsent();
  const sent = useRef(false);

  useEffect(() => {
    if (consent !== "granted" || sent.current) return;
    const m = document.cookie.match(new RegExp(`(?:^|; )${PURCHASE_COOKIE}=([^;]*)`));
    if (!m) return;
    sent.current = true;
    try {
      const p = JSON.parse(decodeURIComponent(m[1])) as { id?: string; value?: number; currency?: string };
      const done = `torvi_meta_purchase_${p.id}`;
      if (typeof p.id === "string" && p.id.startsWith("cs_") && Number.isFinite(p.value) && !localStorage.getItem(done)) {
        trackMetaEvent("Purchase", { value: p.value, currency: (p.currency ?? "EUR").toUpperCase() }, p.id);
        localStorage.setItem(done, "1");
      }
    } catch { /* malformed cookie: ignore */ }
    document.cookie = `${PURCHASE_COOKIE}=; Max-Age=0; Path=/`;
  }, [consent]);

  return null;
}
