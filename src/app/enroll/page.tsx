"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { trackConversion } from "@/lib/analytics";
import { TierCheckout } from "@/components/TierCheckout";

const PATH = [
  { step: "Define", title: "Define your problem", outcome: "A one-page tool brief: scope, inputs, outputs and the first build step." },
  { step: "Build", title: "Build the core logic", outcome: "A working prototype, the part that does the work, even if rough." },
  { step: "Usable", title: "Make it usable", outcome: "An interface another person can use without your help." },
  { step: "Test", title: "Connect and test", outcome: "Connected to your stack and tested with at least one real user." },
  { step: "Ship", title: "Ship it", outcome: "A live tool, plus your certificate of completion." },
];

const FAQS = [
  {
    q: "How does it work?",
    a: "You buy once and get access straight away. Open the first guide for your role and follow it step by step, at your own pace. There are no live sessions and nothing to schedule.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No. You build with Claude using prompts, and each guide tells you what to type, what you should see, and what to do if it doesn't. You do need to be comfortable learning by doing.",
  },
  {
    q: "How much time does it take?",
    a: "The guides are designed to fit around a full-time job: about four to six hours a week. Go faster or slower, it's up to you.",
  },
  {
    q: "What does the support plan add?",
    a: "Direct email support with a reply within 2 working days, plus peer matching if you'd like someone to build alongside. The Guides plan includes the AI coach in the app.",
  },
  {
    q: "What's the refund policy?",
    a: "Ask within 7 days of buying and we'll refund you in full. The details are on the refund page.",
  },
  {
    q: "Can I get a VAT invoice?",
    a: "Yes. You get an invoice by email after you pay. If you need a VAT number or other paperwork for employer reimbursement, contact us and we will provide it.",
  },
];

export default function EnrollPage() {
  const [role, setRole] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    setRole(new URLSearchParams(window.location.search).get("role"));
    trackConversion("view_content", { content_name: "enroll_page" });
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF8F1]">
      <header className="bg-white border-b border-[#E7E5E4]">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 h-14 flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold text-[#1C1917] tracking-[-0.02em]">
            Torvi
          </Link>
          <span className="text-xs text-[#78716C]">From €49 · one-time</span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 sm:px-10 py-12 space-y-14">
        <div>
          <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.08em] bg-[#FEF3C7] text-[#B45309] px-2 py-0.5 rounded-sm mb-5">
            Self-paced · Start immediately
          </span>
          <h1 className="text-[2.25rem] sm:text-[2.75rem] font-semibold text-[#1C1917] tracking-[-0.035em] leading-[1.1] mb-4">
            Build the tool you keep{" "}
            <span className="bg-[linear-gradient(transparent_62%,#FCD34D_62%)]">waiting for someone else to build.</span>
          </h1>
          <p className="text-[1.0625rem] text-[#57534E] leading-[1.75] max-w-xl">
            Step-by-step guides written for your role. Pick one real problem from your week, build the fix with Claude, and ship it. You get access the moment you buy.
          </p>
        </div>

        <div id="pricing">
          <TierCheckout role={role} location="enroll" />
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-5">THE BUILD PATH</p>
          <div className="bg-white border border-[#E7E5E4] rounded-lg overflow-hidden divide-y divide-[#E7E5E4]">
            {PATH.map((w) => (
              <div key={w.step} className="px-5 py-4 flex gap-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1D4ED8] mt-0.5 w-14 shrink-0">
                  {w.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1C1917] mb-0.5">{w.title}</p>
                  <p className="text-xs text-[#78716C] leading-[1.6]">You end with: {w.outcome}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-5">FAQ</p>
          <div className="divide-y divide-[#E7E5E4]">
            {FAQS.map((faq, i) => (
              <div key={faq.q}>
                <button
                  className="w-full flex items-start justify-between py-4 text-left gap-6"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="text-sm font-semibold text-[#1C1917]">{faq.q}</span>
                  <svg
                    width="14" height="14" viewBox="0 0 14 14" fill="none"
                    className={`shrink-0 mt-0.5 text-[#78716C] transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  >
                    <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {openFaq === i && <p className="pb-4 text-sm text-[#57534E] leading-[1.75]">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E7E5E4] bg-white mt-12">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between text-xs text-[#A8A29E]">
          <span>Torvi</span>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-[#78716C] transition-colors">Home</Link>
            <Link href="/refund" className="hover:text-[#78716C] transition-colors">Refund policy</Link>
            <Link href="/contact" className="hover:text-[#78716C] transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
