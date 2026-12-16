import { HomeCta } from "./HomeCta";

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
              className="font-semibold text-[#1C1917] leading-[1.02] tracking-[-0.04em] mb-6"
              style={{ fontSize: "clamp(2.5rem, 5.6vw, 4.5rem)" }}
            >
              Build the internal tool you keep waiting on engineering for.
            </h1>

            <p className="text-[1.0625rem] text-[#57534E] leading-[1.75] max-w-lg mb-8">
              Step-by-step guides for product, ops and consulting leaders. Pick the tool you need, follow the steps with Claude, and ship a working version. No coding background needed. An AI coach answers questions about your actual build.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
              <HomeCta
                href="#pricing"
                location="hero_buy"
                className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-7 text-[0.9375rem] font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors tracking-[-0.01em] min-h-[44px]"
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
            <BuildDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}

function BuildDiagram() {
  const boxW = 200;
  const boxH = 44;
  const startX = 40;
  const centerX = startX + boxW / 2;
  const gapY = 28;
  const rowH = boxH + gapY;

  const y0 = 20;  // Your problem
  const y1 = y0 + rowH; // Step 1
  const y2 = y1 + rowH; // Step 2
  const y3 = y2 + rowH; // Step 3
  const y4 = y3 + rowH; // Step 4
  const y5 = y4 + rowH; // Step 5
  const y6 = y5 + rowH; // Output

  const totalH = y6 + boxH + 20;

  return (
    <svg
      viewBox={`0 0 ${startX * 2 + boxW} ${totalH}`}
      width={startX * 2 + boxW}
      height={totalH}
      aria-label="Five-step build path diagram"
    >
      {/* Connecting lines */}
      <line x1={centerX} y1={y0 + boxH} x2={centerX} y2={y1} stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1={centerX} y1={y1 + boxH} x2={centerX} y2={y2} stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1={centerX} y1={y2 + boxH} x2={centerX} y2={y3} stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1={centerX} y1={y3 + boxH} x2={centerX} y2={y4} stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1={centerX} y1={y4 + boxH} x2={centerX} y2={y5} stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1={centerX} y1={y5 + boxH} x2={centerX} y2={y6} stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Arrowheads */}
      {[y1, y2, y3, y4, y5, y6].map((y) => (
        <polygon key={y} points={`${centerX - 4},${y - 6} ${centerX + 4},${y - 6} ${centerX},${y}`} fill="#D6D3D1" />
      ))}

      {/* Box: Your problem */}
      <rect x={startX} y={y0} width={boxW} height={boxH} rx="3" fill="white" stroke="#E7E5E4" strokeWidth="1" />
      <text x={startX + 12} y={y0 + 16} fontSize="9.5" fontWeight="600" fill="#78716C" fontFamily="system-ui" letterSpacing="0.08em">YOUR PROBLEM</text>
      <text x={startX + 12} y={y0 + 31} fontSize="11" fill="#78716C" fontFamily="system-ui">One work problem worth solving</text>

      {/* Step 1 */}
      <rect x={startX} y={y1} width={boxW} height={boxH} rx="3" fill="white" stroke="#E7E5E4" strokeWidth="1" />
      <text x={startX + 12} y={y1 + 15} fontSize="9" fontWeight="600" fill="#78716C" fontFamily="system-ui" letterSpacing="0.06em">STEP 1</text>
      <text x={startX + 12} y={y1 + 30} fontSize="11.5" fill="#1C1917" fontFamily="system-ui">Write your tool brief</text>

      {/* Step 2 — active (accent) */}
      <rect x={startX} y={y2} width={boxW} height={boxH} rx="3" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
      <rect x={startX} y={y2} width="3" height={boxH} rx="1.5" fill="#1D4ED8" />
      <text x={startX + 14} y={y2 + 15} fontSize="9" fontWeight="600" fill="#1D4ED8" fontFamily="system-ui" letterSpacing="0.06em">STEP 2</text>
      <text x={startX + 14} y={y2 + 30} fontSize="11.5" fontWeight="600" fill="#1C1917" fontFamily="system-ui">Draft: working prototype</text>

      {/* Step 3 */}
      <rect x={startX} y={y3} width={boxW} height={boxH} rx="3" fill="white" stroke="#E7E5E4" strokeWidth="1" />
      <text x={startX + 12} y={y3 + 15} fontSize="9" fontWeight="600" fill="#78716C" fontFamily="system-ui" letterSpacing="0.06em">STEP 3</text>
      <text x={startX + 12} y={y3 + 30} fontSize="11.5" fill="#1C1917" fontFamily="system-ui">Make it usable</text>

      {/* Step 4 */}
      <rect x={startX} y={y4} width={boxW} height={boxH} rx="3" fill="white" stroke="#E7E5E4" strokeWidth="1" />
      <text x={startX + 12} y={y4 + 15} fontSize="9" fontWeight="600" fill="#78716C" fontFamily="system-ui" letterSpacing="0.06em">STEP 4</text>
      <text x={startX + 12} y={y4 + 30} fontSize="11.5" fill="#1C1917" fontFamily="system-ui">Review and polish</text>

      {/* Step 5 */}
      <rect x={startX} y={y5} width={boxW} height={boxH} rx="3" fill="white" stroke="#E7E5E4" strokeWidth="1" />
      <text x={startX + 12} y={y5 + 15} fontSize="9" fontWeight="600" fill="#78716C" fontFamily="system-ui" letterSpacing="0.06em">STEP 5</text>
      <text x={startX + 12} y={y5 + 30} fontSize="11.5" fill="#1C1917" fontFamily="system-ui">Ship it</text>

      {/* Output box */}
      <rect x={startX} y={y6} width={boxW} height={boxH} rx="3" fill="#1C1917" stroke="#1C1917" strokeWidth="1" />
      <text x={startX + 12} y={y6 + 16} fontSize="9.5" fontWeight="600" fill="#78716C" fontFamily="system-ui" letterSpacing="0.08em">OUTPUT</text>
      <text x={startX + 12} y={y6 + 31} fontSize="11" fontWeight="600" fill="white" fontFamily="system-ui">Shipped tool + certificate</text>
    </svg>
  );
}
