"use client";

import { Accent } from "./Accent";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const FAQS = [
  {
    q: "What if it does not work for me?",
    a: "You have 7 days to ask for a full refund, no questions asked. Open the first guide, try the prompts on a real task, and decide. If you would rather try something first, the free role kit gives you a prompt pack and a tool brief template.",
  },
  {
    q: "What exactly happens after I pay?",
    a: "You land on a mission screen immediately. It shows your first task and a short setup checklist, and your guides are unlocked. The system tells you what to do next. There is nothing to schedule and no one to wait for.",
  },
  {
    q: "How much time does this take?",
    a: "Four to six hours a week is the recommended pace, but you set it. The path is designed for people with jobs, not students.",
  },
  {
    q: "What counts as getting the certificate?",
    a: "Submitting a deliverable at each step and completing a final build review. The certificate reflects a shipped output, not a task completion count.",
  },
  {
    q: "What if I fall behind?",
    a: "It happens, and the path is built for it. You only ever have one task in front of you, and the AI coach can answer questions about your actual build at any time. If you want a person to ask, the support plan adds email help.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No. You build with Claude and Cursor using prompts. You will need to be comfortable learning by doing, but no prior technical experience is required.",
  },
  {
    q: "What else do I need to pay for?",
    a: "The guides cover everything except the tools you build with. Claude and Cursor both have free plans to start, but Cursor's free plan has limited usage, so a longer build may need a paid Cursor plan. The setup step also asks you to create a Claude API key, which Anthropic bills by usage. Check each tool's current pricing before you start.",
  },
  {
    q: "Can I get a VAT invoice?",
    a: "Yes. You get an invoice by email after you pay. If you need a VAT number or other paperwork for employer reimbursement, contact us and we will provide it.",
  },
  {
    q: "What is the difference between Guides and Guides + support?",
    a: "Both include every guide for your role, the AI coach and the certificate. Guides + support adds direct email support with a reply within 2 working days, plus peer matching if you want someone to build alongside.",
  },
  {
    q: "What if it is not the right fit?",
    a: "Ask for a refund within 7 days of buying and you will get it in full. The details are on the refund page.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 md:py-24 border-t border-[#E7E5E4] bg-white">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-16">
          <div>
            <p className="text-[11px] font-semibold text-[#B45309] uppercase tracking-[0.1em] mb-6">FAQ</p>
            <h2 className="text-[2.25rem] font-semibold text-[#1C1917] tracking-[-0.03em] leading-[1.15] mb-4">
              Common <Accent>questions</Accent>
            </h2>
            <p className="text-sm text-[#78716C] leading-[1.75]">
              Anything else?{" "}
              <a href="/contact" className="text-[#1D4ED8] hover:underline">
                Contact us
              </a>
            </p>
          </div>

          <div className="divide-y divide-[#E7E5E4]">
            {FAQS.map((faq, i) => (
              <div key={i} className="py-0">
                <button
                  className="w-full flex items-start justify-between py-5 text-left gap-8"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span className="text-sm font-semibold text-[#1C1917] leading-snug">{faq.q}</span>
                  <ChevronDown
                    size={14}
                    className={cn("text-[#78716C] flex-shrink-0 mt-0.5 transition-transform duration-200", open === i && "rotate-180")}
                  />
                </button>
                {open === i && (
                  <p className="pb-5 text-sm text-[#78716C] leading-[1.75]">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
