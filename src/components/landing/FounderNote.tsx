import Link from "next/link";
import { FOUNDER, TEAM_LINE } from "@/lib/founder";
import { Accent } from "./Accent";

export function FounderNote({ className = "" }: { className?: string }) {
  const hasPerson = FOUNDER.name.trim().length > 0 && FOUNDER.story.length > 0;

  return (
    <section className={className} aria-labelledby="who-behind">
      <p className="text-[11px] font-semibold text-[#B45309] uppercase tracking-[0.1em] mb-5">WHO IS BEHIND THIS</p>

      {hasPerson ? (
        <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-start">
          <div>
            <div
              className="w-[88px] h-[88px] rounded-full bg-[#F59E0B] border-2 border-[#1C1917] shadow-[3px_3px_0_#1C1917] flex items-center justify-center font-display text-5xl text-[#1C1917]"
              aria-hidden="true"
            >
              {FOUNDER.name.charAt(0)}
            </div>
            <p className="mt-4 text-lg font-semibold text-[#1C1917] tracking-[-0.02em] leading-tight">{FOUNDER.name}</p>
            {FOUNDER.role && <p className="text-sm text-[#57534E]">{FOUNDER.role}</p>}
            {FOUNDER.proof.length > 0 && (
              <ul className="mt-5 space-y-2">
                {FOUNDER.proof.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-[#1C1917] leading-snug">
                    <span className="text-[#B45309] mt-0.5" aria-hidden="true">✺</span>
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h2 id="who-behind" className="text-[1.75rem] sm:text-[2rem] font-semibold text-[#1C1917] tracking-[-0.03em] leading-[1.15] mb-5 max-w-2xl">
              {FOUNDER.headline}
            </h2>
            <div className="space-y-4 text-[#44403C] leading-[1.8] max-w-2xl">
              {FOUNDER.story.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <Link href="/about" className="inline-block mt-5 text-sm font-medium text-[#1D4ED8] underline underline-offset-4">
              About Torvi
            </Link>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl">
          <h2 id="who-behind" className="text-[1.5rem] font-semibold text-[#1C1917] tracking-[-0.02em] leading-snug mb-3">
            Built by a small team that <Accent>builds this way.</Accent>
          </h2>
          <p className="text-[#57534E] leading-[1.75]">{TEAM_LINE}</p>
          <Link href="/about" className="inline-block mt-3 text-sm font-medium text-[#1D4ED8] underline underline-offset-4">
            About Torvi
          </Link>
        </div>
      )}
    </section>
  );
}
