"use client";

import { Accent } from "./Accent";

import Link from "next/link";
import { TierCheckout } from "@/components/TierCheckout";

export function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-24 border-t border-[#E7E5E4] bg-[#FBF8F1]">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        <p className="text-[11px] font-semibold text-[#B45309] uppercase tracking-[0.1em] mb-6">PRICING</p>
        <h2 className="text-[2.25rem] font-semibold text-[#1C1917] tracking-[-0.03em] leading-[1.15] mb-4 max-w-xl">
          Pay once. <Accent>Build at your own pace.</Accent>
        </h2>
        <p className="text-[#57534E] leading-[1.75] max-w-lg mb-10">
          No cohort to wait for and no subscription. Pick a plan, get access straight away, and follow the guides for your role.
        </p>

        <div className="flex items-start gap-3 max-w-xl mb-8 rounded-lg border border-[#E7E5E4] bg-white px-5 py-4">
          <span className="mt-0.5 text-[#15803D]" aria-hidden="true">✓</span>
          <p className="text-sm text-[#1C1917] leading-[1.7]">
            <span className="font-semibold">7-day full refund, no questions asked.</span>{" "}
            <span className="text-[#57534E]">Open the first guide, try the prompts, and if it is not for you, ask for your money back.</span>{" "}
            <Link href="/refund" className="underline underline-offset-2 text-[#1D4ED8]">Policy</Link>
          </p>
        </div>

        <TierCheckout location="home" />

        <p className="text-sm text-[#57534E] mt-10">
          Want to see a guide first?{" "}
          <Link href="/sample-guide" className="font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1e40af]">Read one in full, free</Link>.{" "}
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
