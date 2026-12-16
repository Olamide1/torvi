import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function WaitlistCapture() {
  return (
    <section className="py-16 border-t border-[#E7E5E4] bg-white">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        <div className="border border-[#E7E5E4] rounded-lg overflow-hidden">

          {/* Left: free kit via quiz */}
          <div className="bg-white px-8 py-8">
            <p className="text-[11px] font-semibold text-[#78716C] uppercase tracking-[0.1em] mb-3">FREE · NO CARD</p>
            <p className="text-base font-semibold text-[#1C1917] mb-1">Get your role starter kit</p>
            <p className="text-sm text-[#78716C] mb-5 leading-relaxed">
              Prompt pack, tool brief template, and first-week worksheet. Takes 90 seconds. Delivered by email.
            </p>
            <Link
              href="/quiz"
              className="inline-flex items-center gap-1.5 h-10 px-5 text-sm font-medium rounded border border-[#1C1917]/20 text-[#1C1917] hover:bg-[#F7F6F3] transition-colors min-h-[44px] tracking-[-0.01em]"
            >
              Take the 90-second quiz
              <ArrowRight size={13} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
