import Link from "next/link";

type Row = { name: string; status: string; tone: "green" | "blue" | "amber" };

const TONES: Record<Row["tone"], string> = {
  green: "bg-[#DCFCE7] text-[#15803D]",
  blue: "bg-[#DBEAFE] text-[#1D4ED8]",
  amber: "bg-[#FEF3C7] text-[#B45309]",
};

const EXAMPLES: Record<string, { title: string; rows: Row[] }> = {
  product_manager: {
    title: "Project intake",
    rows: [
      { name: "Q1 analytics request", status: "Routed · Data", tone: "green" },
      { name: "Pricing page copy", status: "Routed · Design", tone: "blue" },
      { name: "Onboarding bug triage", status: "Needs owner", tone: "amber" },
      { name: "Vendor access request", status: "Routed · IT", tone: "green" },
    ],
  },
  ops_leader: {
    title: "Weekly ops report",
    rows: [
      { name: "Tickets closed vs. last week", status: "Updated", tone: "green" },
      { name: "SLA breaches", status: "2 flagged", tone: "amber" },
      { name: "Backlog by team", status: "Updated", tone: "green" },
      { name: "Send to leadership", status: "Scheduled · Mon", tone: "blue" },
    ],
  },
  consultant: {
    title: "Client diagnostic",
    rows: [
      { name: "Intake questionnaire", status: "Complete", tone: "green" },
      { name: "Process scoring", status: "Scored", tone: "blue" },
      { name: "Gaps to review", status: "3 flagged", tone: "amber" },
      { name: "Recommendation draft", status: "Ready", tone: "green" },
    ],
  },
};

/** Decorative example of the kind of tool learners build. Purely illustrative, not a customer result. */
export function HeroToolCard({ role }: { role: string }) {
  const ex = EXAMPLES[role] ?? EXAMPLES.product_manager;
  return (
    <div className="relative">
      <div aria-hidden="true" className="bg-white rounded-2xl border border-black/5 shadow-[0_24px_60px_-20px_rgba(28,25,23,0.28)] overflow-hidden">
        <div className="flex gap-1.5 px-4 py-3 border-b border-[#EFEDEA]">
          <i className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#E7E5E4]" />
        </div>
        <div className="px-5 py-5">
          <p className="text-[15px] font-semibold text-[#1C1917]">{ex.title}</p>
          <p className="text-xs text-[#78716C] mb-3">An example of the kind of tool you&apos;ll build</p>
          {ex.rows.map((r, i) => (
            <div
              key={r.name}
              className={`flex items-center justify-between py-3 text-sm text-[#1C1917] ${
                i < ex.rows.length - 1 ? "border-b border-[#F3F1EE]" : ""
              }`}
            >
              <span>{r.name}</span>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${TONES[r.tone]}`}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
      {role === "product_manager" && (
        <Link href="/examples/project-intake" className="mt-3 inline-block text-sm font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1e40af]">
          Try a working version →
        </Link>
      )}
    </div>
  );
}
