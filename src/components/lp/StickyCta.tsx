"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

/** Mobile-only bottom bar that appears after the hero scrolls away and jumps back to the signup form. */
export function StickyCta({ role, label }: { role: string; label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const form = document.getElementById("hero-form");
      const kit = document.getElementById("kit");
      const pastHero = window.scrollY > 520;
      const kitVisible = kit ? kit.getBoundingClientRect().top < window.innerHeight * 0.8 && kit.getBoundingClientRect().bottom > 0 : false;
      setShow(!!form && pastHero && !kitVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sm:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-[#E7E5E4] px-4 py-3 transition-transform duration-200 ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <a
        href="#kit"
        onClick={() => trackEvent("lp_cta_click", { location: "sticky_bar", role })}
        className="flex items-center justify-center h-11 rounded bg-[#1D4ED8] text-white text-sm font-medium"
        tabIndex={show ? 0 : -1}
      >
        {label}
      </a>
    </div>
  );
}
