import { Accent } from "./Accent";
export function WhatYouLeaveWith() {
  const outcomes = [
    {
      title: "A shipped tool",
      description: "Working, tested, handed off to at least one real user.",
    },
    {
      title: "A reusable workflow",
      description: "A documented prompt and build process you can repeat.",
    },
    {
      title: "A template pack",
      description: "Everything you built along the way, ready to adapt.",
    },
    {
      title: "A certificate",
      description: "Issued on completion. Backed by an output, not a quiz.",
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-[#1C1917]">
      <div className="max-w-page mx-auto px-6 sm:px-10">
        <p className="text-[11px] font-semibold text-[#F59E0B] uppercase tracking-[0.1em] mb-10">
          ON COMPLETION
        </p>

        <div>
          {/* Outcomes grid */}
          <div>
            <h2 className="text-[2.25rem] font-semibold text-white tracking-[-0.03em] leading-[1.15] mb-10">
              What you <Accent dark>leave with</Accent>
            </h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {outcomes.map((item) => (
                <div key={item.title} className="border-t-2 border-[#B45309] pt-5">
                  <h3 className="text-base font-semibold text-white mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#A8A29E] leading-[1.75]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
