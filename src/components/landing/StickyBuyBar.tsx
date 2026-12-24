"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

export function StickyBuyBar({ href = "#pricing", location = "sticky_bar" }: { href?: string; location?: string } = {}) {
  const [pastHero, setPastHero] = useState(false);
  const [atPricing, setAtPricing] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 620);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = document.getElementById("pricing");
    let io: IntersectionObserver | undefined;
    if (el) {
      io = new IntersectionObserver(([e]) => setAtPricing(e.isIntersecting), { threshold: 0.15 });
      io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const show = pastHero && !atPricing;

  return (
    <div
      className={`md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E7E5E4] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#1C1917] leading-tight">€49, one-time</p>
          <p className="text-xs text-[#57534E] leading-tight">7-day full refund</p>
        </div>
        <Link
          href={href}
          tabIndex={show ? 0 : -1}
          onClick={() => trackEvent("home_cta_click", { location, href })}
          className="ml-auto inline-flex items-center justify-center h-11 px-5 text-sm font-medium rounded bg-[#1D4ED8] text-white whitespace-nowrap"
        >
          Get the guides
        </Link>
      </div>
    </div>
  );
}
