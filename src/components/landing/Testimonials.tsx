import { TESTIMONIALS } from "@/lib/testimonials";

export function Testimonials() {
  const items = TESTIMONIALS.filter((t) => t.permission && t.quote.trim());
  if (items.length === 0) return null;

  return (
    <section className="py-16 md:py-20 border-t border-[#E7E5E4] bg-white">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        <p className="text-[11px] font-semibold text-[#B45309] uppercase tracking-[0.1em] mb-6">
          FROM PEOPLE WHO TRIED IT
        </p>
        <h2 className="text-[2.25rem] font-semibold text-[#1C1917] tracking-[-0.03em] leading-[1.15] mb-10 max-w-xl">
          What early users said.
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {items.map((t) => (
            <figure key={t.name + t.quote.slice(0, 12)} className="rounded-lg border border-[#E7E5E4] bg-[#FBF8F1] p-6 flex flex-col">
              <blockquote className="text-[#1C1917] leading-[1.7] flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[#E7E5E4] text-sm">
                <span className="font-semibold text-[#1C1917]">{t.name}</span>
                <span className="text-[#57534E]">, {t.role}</span>
                <span className="block text-xs text-[#78716C] mt-1">{t.tried}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
