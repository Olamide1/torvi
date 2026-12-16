import { HomeCta } from "./HomeCta";

export function ExampleBand() {
  return (
    <section className="py-14 border-t border-[#E7E5E4] bg-white">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center border border-[#E7E5E4] rounded-lg p-8 bg-[#FBF8F1]">
          <div>
            <p className="text-[11px] font-semibold text-[#B45309] uppercase tracking-[0.1em] mb-3">
              SEE THE END RESULT
            </p>
            <h2 className="text-[1.5rem] font-semibold text-[#1C1917] tracking-[-0.02em] leading-snug mb-2">
              A project intake router. Built without writing code.
            </h2>
            <p className="text-sm text-[#57534E] leading-[1.75] max-w-xl">
              Paste in a request and it works out the owner, how urgent it is, and what is missing. This is the kind of tool the guides walk you through building. It is a worked example made by the Torvi team with Claude, not a customer result. Try it with sample data.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <HomeCta
              href="/examples/project-intake"
              location="example_band"
              className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium rounded bg-[#1C1917] text-white hover:bg-black transition-colors whitespace-nowrap min-h-[44px]"
            >
              Try the working tool →
            </HomeCta>
            <HomeCta
              href="/sample-guide"
              location="example_band_sample_guide"
              className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium rounded border border-[#1C1917]/25 text-[#1C1917] hover:bg-white transition-colors whitespace-nowrap min-h-[44px]"
            >
              Read a free guide →
            </HomeCta>
          </div>
        </div>
      </div>
    </section>
  );
}
