"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { setConsent, useConsent } from "@/lib/consent";

/** Asks once for marketing-cookie consent. Accept and Decline are equally prominent. */
export function CookieBanner() {
  const consent = useConsent();
  const pathname = usePathname();
  if (consent !== "unset" || pathname.startsWith("/admin")) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed z-[60] bottom-3 inset-x-3 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-md rounded-lg bg-[#1C1917] text-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
    >
      <p className="text-sm leading-relaxed text-[#E7E5E4]">
        Can we use marketing cookies? They tell us which ads actually bring people here. Torvi works the same either way.{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-white">Privacy</Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setConsent("denied")}
          className="flex-1 h-10 rounded border border-[#57534E] text-sm font-medium text-white hover:bg-[#292524] transition-colors"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => setConsent("granted")}
          className="flex-1 h-10 rounded bg-white text-sm font-medium text-[#1C1917] hover:bg-[#F5F5F4] transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
