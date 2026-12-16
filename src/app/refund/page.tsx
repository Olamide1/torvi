import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy — Torvi",
  description: "Torvi's refund policy for guide purchases and membership.",
};

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F3]">
      <header className="bg-white border-b border-[#E7E5E4]">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 h-14 flex items-center">
          <Link href="/" className="text-sm font-semibold text-[#1C1917] tracking-[-0.02em]">
            Torvi
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 sm:px-10 py-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-4">
          POLICY
        </p>
        <h1 className="text-[2rem] font-semibold text-[#1C1917] tracking-[-0.03em] leading-[1.15] mb-8">
          Refund policy
        </h1>

        <div className="space-y-8 text-sm text-[#1C1917] leading-[1.8]">

          <section>
            <h2 className="font-semibold mb-2">7-day refund window</h2>
            <p className="text-[#78716C]">
              If you bought Guides or Guides + support, you can request a full refund within 7 days of your purchase date. No questions asked.
            </p>
            <p className="text-[#78716C] mt-2">
              If you added support to Guides later (the upgrade), the same 7-day window applies to the upgrade, counted from the day you upgraded. A refund of the upgrade returns the upgrade payment only and your Guides access stays.
            </p>
          </section>

          <section>
            <h2 className="font-semibold mb-2">After 7 days</h2>
            <p className="text-[#78716C]">
              After 7 days, refunds are no longer available. If something is wrong with your access or the guides, contact us and we will fix it.
            </p>
          </section>

          <section>
            <h2 className="font-semibold mb-2">Membership</h2>
            <p className="text-[#78716C]">
              Membership is a month-to-month subscription. You can cancel at any time from your Stripe billing portal. Access continues until the end of your current billing period. No partial-month refunds.
            </p>
          </section>

          <section>
            <h2 className="font-semibold mb-2">How to request a refund</h2>
            <p className="text-[#78716C]">
              Send a message through our{" "}
              <Link href="/contact" className="text-[#1D4ED8] hover:underline">
                contact page
              </Link>{" "}
              with your purchase email address. We process refunds within 2 business days. Stripe returns the amount to your original payment method within 5–10 business days depending on your bank.
            </p>
          </section>

          <section>
            <h2 className="font-semibold mb-2">VAT invoices</h2>
            <p className="text-[#78716C]">
              You get an invoice by email after you pay. If you need a VAT number or other documentation for employer reimbursement, contact us and we will provide it.
            </p>
          </section>

        </div>

        <div className="mt-12 pt-6 border-t border-[#E7E5E4] flex gap-4 text-xs text-[#A8A29E]">
          <Link href="/" className="hover:text-[#78716C] transition-colors">Home</Link>
          <Link href="/enroll" className="hover:text-[#78716C] transition-colors">Enrol</Link>
          <Link href="/#faq" className="hover:text-[#78716C] transition-colors">FAQ</Link>
        </div>
      </main>
    </div>
  );
}
