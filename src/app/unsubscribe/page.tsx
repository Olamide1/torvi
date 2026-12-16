import type { Metadata } from "next";
import Link from "next/link";
import { readUnsubToken } from "@/lib/unsubscribe";

export const metadata: Metadata = { title: "Unsubscribe — Torvi", robots: { index: false } };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ t?: string; error?: string }> }) {
  const { t, error } = await searchParams;
  const valid = !error && !!readUnsubToken(t);
  return (
    <div className="min-h-screen bg-[#FBF8F1] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white border border-[#E7E5E4] rounded-xl p-8">
        <p className="text-sm font-semibold text-[#1C1917] mb-6">Torvi</p>
        {valid ? (
          <form method="POST" action={`/api/unsubscribe?t=${encodeURIComponent(t!)}`}>
            <h1 className="text-xl font-semibold text-[#1C1917] mb-2">Unsubscribe from Torvi emails?</h1>
            <p className="text-sm text-[#57534E] leading-relaxed mb-6">
              You will stop getting follow-up emails about building with Claude. Emails about a purchase, such as receipts and sign-in links, will still be sent.
            </p>
            <button type="submit" className="h-11 px-5 text-sm font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors">
              Yes, unsubscribe me
            </button>
          </form>
        ) : (
          <>
            <h1 className="text-xl font-semibold text-[#1C1917] mb-2">This link doesn&apos;t work</h1>
            <p className="text-sm text-[#57534E] leading-relaxed">
              It may be incomplete. Use the unsubscribe link in your most recent email, or <Link href="/contact" className="text-[#1D4ED8] underline">contact us</Link> and we&apos;ll remove you.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
