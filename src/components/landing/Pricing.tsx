"use client";

import Link from "next/link";
import { TierCheckout } from "@/components/TierCheckout";

export function Pricing() {
  return (
    <section id="pricing" className="py-[120px] border-t border-[#E7E5E4] bg-[#FBF8F1]">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        <p className="text-[11px] font-semibold text-[#B45309] uppercase tracking-[0.1em] mb-6">PRICING</p>
        <h2 className="text-[2.25rem] font-semibold text-[#1C1917] tracking-[-0.03em] leading-[1.15] mb-4 max-w-xl">
          Pay once. Build at your own pace.
        </h2>
        <p className="text-[#57534E] leading-[1.75] max-w-lg mb-10">
          No cohort to wait for and no subscription. Pick a plan, get access straight away, and follow the guides for your role.
        </p>

        <TierCheckout location="home" />

        <p className="text-sm text-[#57534E] mt-10">
          Not ready to buy?{" "}
          <Link href="/quiz" className="font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1e40af]">
            Start with the free role kit
          </Link>
          : a prompt pack, a tool brief template and a first-build worksheet.
        </p>
      </div>
    </section>
  );
}
