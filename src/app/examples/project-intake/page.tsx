import type { Metadata } from "next";
import Link from "next/link";
import { IntakeDemo } from "./IntakeDemo";

export const metadata: Metadata = {
  title: "Example tool: project intake — Torvi",
  description: "A working example of the kind of internal tool you build with Torvi's guides. Runs in your browser with sample data.",
};

const STEPS = [
  { n: "1", t: "Write the brief", d: "One problem, one user, the inputs, the output and how you will know it works. Here: requests arrive by email and chat, and the PM spends meetings deciding who owns them." },
  { n: "2", t: "Write the rules down", d: "Request type decides the owner. Urgency decides the response target. A short list of sensitive words adds a flag. Vague requests are held until someone asks one question." },
  { n: "3", t: "Test on real, messy requests", d: "Sample requests include a one-line title with no detail and a vendor request that mentions customer data, because tidy examples hide the failures." },
];

export default function ProjectIntakeExample() {
  return (
    <div className="min-h-screen bg-[#FBF8F1]">
      <header className="bg-white border-b border-[#E7E5E4]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 h-14 flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold text-[#1C1917] tracking-[-0.02em]">Torvi</Link>
          <Link href="/lp/product-manager#hero-form" className="inline-flex items-center h-8 px-4 text-xs font-semibold rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors">
            Get the free PM kit
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 sm:px-10 py-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B45309] mb-4">EXAMPLE TOOL · FOR PRODUCT MANAGERS</p>
        <h1 className="text-[2rem] sm:text-[2.5rem] font-semibold text-[#1C1917] tracking-[-0.035em] leading-[1.1] mb-4 max-w-2xl">
          A project intake tool that routes requests without a meeting
        </h1>
        <p className="text-[1.0625rem] text-[#57534E] leading-[1.75] max-w-2xl mb-10">
          This is a working example of the kind of tool Torvi&apos;s guides help you build. Try it: add a request and see where it goes and why.
          It was built by the Torvi team with Claude as a worked example, using sample data. It is not a customer result.
        </p>

        <IntakeDemo />

        <section className="mt-16 border-t border-[#E7E5E4] pt-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-6">HOW A TOOL LIKE THIS GETS BUILT</p>
          <ol className="grid sm:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <li key={s.n}>
                <p className="text-sm font-semibold text-[#B45309] mb-1">Step {s.n}</p>
                <p className="text-base font-semibold text-[#1C1917] mb-2">{s.t}</p>
                <p className="text-sm text-[#57534E] leading-[1.7]">{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 bg-white border border-[#E7E5E4] rounded-xl p-8">
          <h2 className="text-xl font-semibold text-[#1C1917] tracking-[-0.02em] mb-2">Build one for your own team</h2>
          <p className="text-sm text-[#57534E] leading-[1.7] max-w-xl mb-6">
            Start with the free PM kit: five Claude prompts, a tool brief template and a first-build worksheet. When you are ready, the guides take you from brief to a working tool at your own pace.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/lp/product-manager#hero-form" className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors">
              Get the free PM kit
            </Link>
            <Link href="/#pricing" className="text-sm font-medium text-[#1D4ED8] underline underline-offset-2">See the guides, from €49</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
