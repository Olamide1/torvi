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
