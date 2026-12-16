import { HomeCta } from "./HomeCta";
import { Accent } from "./Accent";

export function LandingCTA() {
  return (
    <section className="py-20 md:py-24 bg-[#1C1917]">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        <p className="text-[11px] font-semibold text-[#F59E0B] uppercase tracking-[0.1em] mb-8">
          SELF-PACED
        </p>
        <h2
          className="font-semibold text-white leading-[0.97] tracking-[-0.04em] mb-8 max-w-2xl"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
        >
          Buy now. <Accent dark>Start tonight.</Accent>
        </h2>
        <p className="text-[#78716C] text-base mb-10">
          No cohort to wait for. From €49, one-time. Go at your own pace.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 items-start">
          <HomeCta
            href="#pricing"
            location="final_buy"
            className="inline-flex items-center justify-center h-12 px-8 text-base font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] btn-pop min-h-[44px]"
          >
            Get the guides — €49
          </HomeCta>
          <HomeCta
            href="/quiz"
            location="final_free_kit"
            className="inline-flex items-center justify-center h-12 px-8 text-base font-medium rounded border border-white/20 text-white hover:bg-white/5 transition-colors min-h-[44px]"
          >
            Or start with the free role kit
          </HomeCta>
        </div>
        <p className="mt-6 text-xs text-[#57534E]">
          7-day full refund &middot; invoice by email
        </p>
      </div>
    </section>
  );
}
