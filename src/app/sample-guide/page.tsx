import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MarkdownBody } from "@/components/ui/MarkdownBody";
import { HomeCta } from "@/components/landing/HomeCta";
import { Accent } from "@/components/landing/Accent";
import { SampleGuideTracker } from "@/components/MetaPageTrackers";
import { PM_ARCHETYPE_CURRICULUM } from "@/lib/seed/curriculum-archetypes-pm";

export const metadata: Metadata = {
  title: "Free sample guide: define your research helper | Torvi",
  description:
    "Read one full Torvi guide for free. This is step 1 of 5 on the product manager research helper path: scope the tool, write the brief, set done criteria.",
};

// Static content, so the page does not depend on the database.
const path = PM_ARCHETYPE_CURRICULUM.filter((g) => g.archetypeSlug === "research-helper").sort((a, b) => a.weekId - b.weekId);
const guide = path[0];

export default function SampleGuidePage() {
  return (
    <>
      <SampleGuideTracker />
      <Navbar variant="public" />
      <main className="bg-[#FBF8F1]">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 pt-14 pb-6">
          <p className="text-[11px] font-semibold text-[#B45309] uppercase tracking-[0.1em] mb-4">
            FREE SAMPLE · STEP 1 OF 5 · PRODUCT MANAGER PATH
          </p>
          <h1 className="text-[2.25rem] font-semibold text-[#1C1917] tracking-[-0.03em] leading-[1.12] mb-4">
            This is what a guide <Accent>actually looks like.</Accent>
          </h1>
          <p className="text-[#57534E] leading-[1.75] max-w-xl">
            Below is one full guide, unedited, so you can judge it before you pay anything. It is the first of five on the research helper path: a tool that turns interview transcripts, surveys or tickets into themes with quotes.
          </p>
        </div>

        <div className="max-w-3xl mx-auto px-6 sm:px-10 pb-10 space-y-6">
          <article className="rounded-xl border border-[#E7E5E4] bg-white p-7 sm:p-9">
            <h2 className="text-[1.5rem] font-semibold text-[#1C1917] tracking-[-0.02em] leading-snug mb-2">{guide.title}</h2>
            <p className="text-sm text-[#57534E] leading-[1.75] mb-4">{guide.purpose}</p>
            <p className="text-xs text-[#78716C] mb-6">About {guide.estimatedTimeMinutes} minutes · {guide.steps.length} steps</p>

            <div className="rounded-lg bg-[#FEF3C7] border border-[#FCD9A0] px-5 py-4 mb-8">
              <p className="text-[10px] font-semibold text-[#92400E] uppercase tracking-widest mb-1">What you finish with</p>
              <p className="text-sm text-[#1C1917] leading-relaxed">{guide.expectedOutput}</p>
            </div>

            <MarkdownBody content={guide.contentBody} />

            <h3 className="text-sm font-semibold text-[#1C1917] mt-10 mb-4">The steps</h3>
            <ol className="space-y-4">
              {guide.steps.map((s, i) => (
                <li key={s.order} className="flex gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1C1917] text-white flex items-center justify-center text-[11px] font-semibold mt-0.5">{i + 1}</span>
                  <div className="space-y-1.5">
                    <p className="text-sm text-[#1C1917] font-medium leading-relaxed">{s.instruction}</p>
                    {s.expectedResult && <p className="text-xs text-[#57534E] leading-relaxed"><span className="font-semibold text-[#15803D]">Done when:</span> {s.expectedResult}</p>}
                    {s.commonErrorNote && <p className="text-xs text-[#92400E] leading-relaxed bg-[#FFF7E6] rounded px-2.5 py-1.5"><span className="font-semibold">Common mistake:</span> {s.commonErrorNote}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </article>

          <section className="rounded-xl border border-[#E7E5E4] bg-white p-7">
            <h2 className="text-base font-semibold text-[#1C1917] mb-1">The other four steps on this path</h2>
            <p className="text-sm text-[#57534E] mb-4">Each one is a guide like the one above, with the prompts you paste into Claude.</p>
            <ol className="space-y-2.5">
              {path.map((g, i) => (
                <li key={g.slug} className="flex items-baseline gap-3 text-sm">
                  <span className="font-display italic text-xl text-[#B45309] w-5">{i + 1}</span>
                  <span className={i === 0 ? "text-[#78716C]" : "text-[#1C1917] font-medium"}>{g.title}</span>
                  {i === 0 && <span className="text-xs text-[#15803D]">free, above</span>}
                </li>
              ))}
            </ol>
            <p className="text-xs text-[#78716C] mt-4">Ops and consulting roles have their own paths with the same five steps.</p>
          </section>

          <section className="rounded-xl bg-[#1C1917] text-white p-8">
            <h2 className="text-[1.5rem] font-semibold tracking-[-0.02em] leading-snug mb-2">
              Like it? <Accent dark>Get all five.</Accent>
            </h2>
            <p className="text-sm text-[#D6D3D1] leading-[1.75] mb-6 max-w-lg">
              €49 once, no subscription. Start immediately and go at your own pace. If it is not for you, ask for a full refund within 7 days, no questions asked.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <HomeCta href="/#pricing" location="sample_guide_buy" className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-[0.9375rem] font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] btn-pop min-h-[44px]">
                Get the guides — €49
              </HomeCta>
              <HomeCta href="/quiz" location="sample_guide_free_kit" className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-6 text-[0.9375rem] font-medium rounded border border-white/25 text-white hover:bg-white/5 min-h-[44px]">
                Or get the free role kit
              </HomeCta>
            </div>
          </section>

          <p className="text-xs text-[#78716C] text-center pb-6">
            <Link href="/" className="underline underline-offset-2">Back to the home page</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
