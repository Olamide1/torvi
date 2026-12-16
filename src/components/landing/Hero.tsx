import { HomeCta } from "./HomeCta";
import { HeroCollage } from "./HeroCollage";

export function Hero() {
  return (
    <section className="bg-[#FBF8F1] pt-20 pb-24">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        {/* Top label */}
        <p className="text-[11px] font-semibold text-[#B45309] uppercase tracking-[0.1em] mb-8">
          TORVI · SELF-PACED BUILD GUIDES
        </p>

        <div className="grid lg:grid-cols-[1fr_480px] gap-16 items-start">
          {/* Left */}
          <div>
            <h1
              className="font-semibold text-[#1C1917] leading-[1.04] tracking-[-0.04em] mb-6"
              style={{ fontSize: "clamp(2.5rem, 5.6vw, 4.5rem)" }}
            >
              Build the internal tool you keep{" "}
              <span className="relative inline-block">
                <span className="font-display italic font-normal text-[#B45309] tracking-[-0.02em]">waiting on engineering</span>
                <svg className="absolute left-0 -bottom-2 w-full h-3" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 8 C 40 2, 70 12, 110 6 S 190 2, 230 7 S 280 9, 298 4" fill="none" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              &nbsp;for.
            </h1>

            <p className="text-[1.0625rem] text-[#57534E] leading-[1.75] max-w-lg mb-8">
              Step-by-step guides for product, ops and consulting leaders. Pick the tool you need, follow the steps with Claude, and ship a working version. No coding background needed. An AI coach answers questions about your actual build.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
              <HomeCta
                href="#pricing"
                location="hero_buy"
                className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-[0.9375rem] font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] btn-pop tracking-[-0.01em] min-h-[44px]"
              >
                Get the guides — €49
              </HomeCta>
              <HomeCta
                href="/quiz"
                location="hero_free_kit"
                className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-6 text-[0.9375rem] font-medium rounded border border-[#1C1917]/20 text-[#1C1917] hover:bg-white transition-colors min-h-[44px]"
              >
                Try the free role kit first
              </HomeCta>
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[#57534E] mb-5">
              {["One-time, no subscription", "Start immediately", "7-day full refund"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <span className="text-[#15803D]" aria-hidden="true">✓</span>
                  {t}
                </li>
              ))}
            </ul>

            <HomeCta
              href="/examples/project-intake"
              location="hero_example"
              className="text-sm font-medium text-[#1D4ED8] hover:text-[#1e40af] underline underline-offset-4"
            >
              See a working example tool →
            </HomeCta>
          </div>

          {/* Right: SVG architecture diagram */}
          <div className="hidden lg:block pt-2">
            <HeroCollage />
          </div>
        </div>
      </div>
    </section>
  );
}
