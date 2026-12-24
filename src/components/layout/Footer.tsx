import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#1C1917] border-t border-[#292524]">
      <div className="max-w-page mx-auto px-6 sm:px-10 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="space-y-3 md:col-span-1">
            <div className="font-semibold text-white text-sm tracking-tight">Torvi</div>
            <p className="text-xs text-[#78716C] leading-relaxed max-w-xs">
              Step-by-step build guides for senior professionals. Ship a work tool. Earn a certificate. Move on.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-semibold text-[#44403C] uppercase tracking-[0.1em]">Product</div>
            <nav className="space-y-2">
              {[
                { label: "How it works", href: "#how-it-works" },
                { label: "Role paths", href: "#paths" },
                { label: "Pricing", href: "#pricing" },
                { label: "FAQ", href: "#faq" },
                { label: "For product managers", href: "/for/vibe-coding-for-product-managers" },
                { label: "For operations managers", href: "/for/ai-coding-training-for-operations-manager" },
                { label: "Choosing a course", href: "/for/best-vibe-coding-course-for-non-developers" },
              ].map((item) => (
                <div key={item.label}>
                  <Link href={item.href} className="text-sm text-[#78716C] hover:text-white transition-colors">{item.label}</Link>
                </div>
              ))}
            </nav>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-semibold text-[#44403C] uppercase tracking-[0.1em]">Support</div>
            <nav className="space-y-2">
              {[
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Refund policy", href: "/refund" },
                { label: "Terms", href: "/terms" },
                { label: "Privacy", href: "/privacy" },
              ].map((item) => (
                <div key={item.label}>
                  <Link href={item.href} className="text-sm text-[#78716C] hover:text-white transition-colors">{item.label}</Link>
                </div>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <div className="text-[11px] font-semibold text-[#44403C] uppercase tracking-[0.1em]">Self-paced</div>
            <div className="text-sm text-[#78716C]">Start immediately. From €49, one-time.</div>
            <Link
              href="/enroll"
              className="inline-flex items-center justify-center h-9 px-4 text-sm font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors"
            >
              Enrol now
            </Link>
          </div>
        </div>

        <div className="border-t border-[#292524] mt-12 pt-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 text-xs text-[#57534E]">
          <div className="space-y-1.5 max-w-xl">
            <div>© {new Date().getFullYear()} Torvi, a product of Placeholder LLC.</div>
            <div className="leading-[1.6]">
              Prices are in euros. The tools you build with (Claude, Cursor) are billed separately by their makers: they have free plans, but a longer build can need a paid plan, and the Claude API key is billed by usage. Torvi is independent and is not affiliated with Anthropic or Cursor.
            </div>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <Link href="/refund" className="hover:text-white transition-colors">Refunds</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
