const TOOLS = [
  "Research helper", "Intake workflow", "Client diagnostic tool", "Roadmap review tool",
  "Reporting helper", "Delivery tracker", "Task routing tool", "Meeting planner",
  "Insight generator",
];

export function ToolTicker() {
  const row = [...TOOLS, ...TOOLS];
  return (
    <div className="bg-[#1C1917] text-white overflow-hidden border-y border-[#1C1917]" aria-label="Tools you can build with the guides">
      <div className="flex whitespace-nowrap w-max torvi-marquee py-3.5">
        {row.map((t, i) => (
          <span key={i} className="flex items-center text-sm tracking-[-0.01em]">
            <span className="px-6">{t}</span>
            <span className="text-[#F59E0B]" aria-hidden="true">✺</span>
          </span>
        ))}
      </div>
    </div>
  );
}
