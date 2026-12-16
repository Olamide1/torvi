export function HeroCollage() {
  return (
    <div className="relative mx-auto w-full max-w-[460px] pt-6 pb-4" aria-label="Example of a finished tool">
      {/* back card */}
      <div className="absolute inset-x-6 top-10 bottom-0 rounded-xl bg-[#F59E0B]/25 rotate-[3deg]" aria-hidden="true" />

      {/* main card */}
      <div className="relative rounded-xl border-2 border-[#1C1917] bg-white shadow-[6px_6px_0_#1C1917] overflow-hidden">
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b-2 border-[#1C1917] bg-[#FBF8F1]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
          <span className="ml-3 text-xs font-medium text-[#57534E]">Project intake router</span>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#B45309] mb-1.5">Incoming request</p>
            <p className="text-sm text-[#1C1917] leading-[1.6] bg-[#FBF8F1] rounded-md p-3 border border-[#E7E5E4]">
              &ldquo;Can someone pull Q3 churn by plan? It is blocking the launch review on Friday.&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-2 text-[#B45309]" aria-hidden="true">
            <span className="h-px flex-1 bg-[#E7E5E4]" />
            <span className="text-lg leading-none">↓</span>
            <span className="h-px flex-1 bg-[#E7E5E4]" />
          </div>

          <dl className="grid grid-cols-[88px_1fr] gap-y-2.5 text-sm items-center">
            <dt className="text-[#78716C]">Routed to</dt>
            <dd><span className="inline-block rounded-full bg-[#EFF6FF] text-[#1D4ED8] px-2.5 py-0.5 text-xs font-semibold">Data team</span></dd>
            <dt className="text-[#78716C]">Urgency</dt>
            <dd><span className="inline-block rounded-full bg-[#FEF3C7] text-[#92400E] px-2.5 py-0.5 text-xs font-semibold">Reply within 1 day</span></dd>
            <dt className="text-[#78716C]">Missing</dt>
            <dd className="text-[#1C1917]">Which churn definition to use</dd>
          </dl>
        </div>
      </div>

      {/* stickers */}
      <div
        className="torvi-float absolute -top-1 -right-3 rounded-md bg-[#F59E0B] text-[#1C1917] border-2 border-[#1C1917] px-3 py-1.5 text-xs font-bold shadow-[3px_3px_0_#1C1917]"
        style={{ ["--r" as string]: "6deg" }}
      >
        no code needed
      </div>
      <div
        className="torvi-float absolute -bottom-3 -left-4 flex flex-col items-center justify-center w-[88px] h-[88px] rounded-full bg-white border-2 border-dashed border-[#B45309] text-center text-[#B45309]"
        style={{ ["--r" as string]: "-10deg", animationDelay: "1.2s" }}
      >
        <span className="font-display italic text-2xl leading-none">7-day</span>
        <span className="text-[10px] font-bold uppercase tracking-wider leading-tight mt-0.5">full<br />refund</span>
      </div>
      <p className="mt-6 text-center text-xs text-[#78716C]">A sample of the kind of tool you build. <a href="/examples/project-intake" className="underline underline-offset-2 text-[#1D4ED8]">Try it live</a></p>
    </div>
  );
}
