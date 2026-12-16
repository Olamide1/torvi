"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  SAMPLES, TYPE_LABEL, URGENCY_LABEL, routeRequest,
  type IntakeInput, type RequestType, type Urgency,
} from "@/lib/examples/intake";

const TONES = {
  green: "bg-[#DCFCE7] text-[#15803D]",
  blue: "bg-[#DBEAFE] text-[#1D4ED8]",
  amber: "bg-[#FEF3C7] text-[#B45309]",
} as const;

const EMPTY: IntakeInput = { title: "", details: "", type: "analytics", urgency: "this_week" };

export function IntakeDemo() {
  const [items, setItems] = useState<IntakeInput[]>(SAMPLES);
  const [draft, setDraft] = useState<IntakeInput>(EMPTY);
  const [used, setUsed] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.title.trim()) return;
    setItems((prev) => [draft, ...prev]);
    setDraft(EMPTY);
    if (!used) {
      setUsed(true);
      trackEvent("example_tool_used", { tool: "project_intake" });
    }
  }

  const field = "w-full rounded border border-[#D6D3D1] bg-white px-3 py-2.5 text-sm text-[#1C1917] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/40";

  return (
    <div className="grid lg:grid-cols-[340px_1fr] gap-6">
      <form onSubmit={submit} className="bg-white border border-[#E7E5E4] rounded-xl p-5 space-y-4 h-fit">
        <p className="text-sm font-semibold text-[#1C1917]">New request</p>
        <div>
          <label htmlFor="t" className="block text-xs font-medium text-[#57534E] mb-1">What is it?</label>
          <input id="t" className={field} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="One clear sentence" maxLength={120} />
        </div>
        <div>
          <label htmlFor="d" className="block text-xs font-medium text-[#57534E] mb-1">Details</label>
          <textarea id="d" className={`${field} min-h-[88px]`} value={draft.details} onChange={(e) => setDraft({ ...draft, details: e.target.value })} placeholder="What for, and who needs it?" maxLength={400} />
        </div>
        <div>
          <label htmlFor="ty" className="block text-xs font-medium text-[#57534E] mb-1">Type</label>
          <select id="ty" className={field} value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value as RequestType })}>
            {Object.entries(TYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="u" className="block text-xs font-medium text-[#57534E] mb-1">How urgent?</label>
          <select id="u" className={field} value={draft.urgency} onChange={(e) => setDraft({ ...draft, urgency: e.target.value as Urgency })}>
            {Object.entries(URGENCY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <button type="submit" className="w-full h-11 rounded bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1e40af] transition-colors">
          Route this request
        </button>
        <p className="text-[11px] text-[#78716C] leading-relaxed">Sample tool. What you type stays in this tab and is not stored or sent anywhere.</p>
      </form>

      <div className="bg-white border border-[#E7E5E4] rounded-xl p-5">
        <p className="text-sm font-semibold text-[#1C1917] mb-1">Project intake</p>
        <p className="text-xs text-[#78716C] mb-3">{items.length} requests routed</p>
        <ul aria-live="polite">
          {items.map((it, i) => {
            const r = routeRequest(it);
            return (
              <li key={`${it.title}-${i}`} className="py-4 border-t border-[#F3F1EE] first:border-t-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[#1C1917]">{it.title}</p>
                    <p className="text-xs text-[#78716C] mt-0.5">{TYPE_LABEL[it.type]} · {URGENCY_LABEL[it.urgency]}</p>
                  </div>
                  <span className={`shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full ${TONES[r.tone]}`}>{r.owner}</span>
                </div>
                <p className="text-xs text-[#57534E] mt-2"><span className="font-semibold">Next:</span> {r.target}</p>
                {r.flags.map((f) => <p key={f} className="text-xs text-[#B45309] mt-1">{f}</p>)}
                {r.needsInfo.map((n) => <p key={n} className="text-xs text-[#B45309] mt-1">{n}</p>)}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
