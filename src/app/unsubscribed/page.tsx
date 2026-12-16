import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Unsubscribed — Torvi", robots: { index: false } };

export default function UnsubscribedPage() {
  return (
    <div className="min-h-screen bg-[#FBF8F1] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white border border-[#E7E5E4] rounded-xl p-8">
        <p className="text-sm font-semibold text-[#1C1917] mb-6">Torvi</p>
        <h1 className="text-xl font-semibold text-[#1C1917] mb-2">You&apos;re unsubscribed</h1>
        <p className="text-sm text-[#57534E] leading-relaxed mb-6">You won&apos;t get any more follow-up emails from us. Your free kit links still work.</p>
        <Link href="/" className="text-sm font-medium text-[#1D4ED8] underline underline-offset-2">Back to Torvi</Link>
      </div>
    </div>
  );
}
