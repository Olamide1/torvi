import type { PSEOPage } from "@/lib/pseo/pages";

/** Per-page questions with matching FAQPage structured data. Renders nothing without questions. */
export function PseoFaq({ faq }: { faq?: PSEOPage["faq"] }) {
  if (!faq?.length) return null;
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div>
      <h2 className="text-sm font-semibold text-[#1C1917] uppercase tracking-[0.08em] mb-4">Questions</h2>
      <div className="divide-y divide-[#E7E5E4] border-y border-[#E7E5E4]">
        {faq.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-sm font-semibold text-[#1C1917]">
              {f.q}
              <span className="text-[#78716C] group-open:rotate-45 transition-transform text-lg leading-none">+</span>
            </summary>
            <p className="mt-2 text-sm text-[#57534E] leading-[1.75]">{f.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
