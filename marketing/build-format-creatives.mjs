// Creatives modelled on the FORMATS of ads that are running in the niche (see ad-variations.md section 3).
// Structure is borrowed, never wording or branding. Offer is Torvi's: free role kit first, guides later.
// Run: node marketing/build-format-creatives.mjs   (uses installed Google Chrome)
import { chromium } from "../node_modules/playwright-core/index.mjs";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "creatives", "formats");
mkdirSync(out, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const BG = "#FBF8F1", INK = "#1C1917", MUTED = "#57534E", AMBER = "#B45309", BLUE = "#1D4ED8", LINE = "#E7DFCF";
const FONT = `Inter,-apple-system,"Helvetica Neue",Arial,sans-serif`;

const ROLES = {
  pm: { label: "FOR PRODUCT MANAGERS", plural: "product managers", single: "product manager", kit: "PM" },
  ops: { label: "FOR OPS LEADERS", plural: "ops leaders", single: "ops leader", kit: "Ops" },
  consultant: { label: "FOR CONSULTANTS", plural: "consultants", single: "consultant", kit: "Consultant" },
};

const base = (w, h, extra = "") => `*{box-sizing:border-box;margin:0}
body{width:${w}px;height:${h}px;font-family:${FONT};display:flex;flex-direction:column;justify-content:space-between;${extra}}
.cta{display:inline-block;background:${BLUE};color:#fff;font-size:38px;font-weight:600;padding:30px 52px;border-radius:10px}
.foot{display:flex;justify-content:space-between;align-items:center}`;

const asterisk = (size, color) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 100 100">${[0, 45, 90, 135].map((r) => `<rect x="44" y="4" width="12" height="92" rx="6" fill="${color}" transform="rotate(${r} 50 50)"/>`).join("")}</svg>`;

// ---------- Format 1: big number + free resource (Techpresso-style) ----------
const bignum = (r, w, h) => {
  const story = h > 1500;
  const R = ROLES[r];
  return `<!doctype html><html><head><style>${base(w, h, `background:${INK};color:${BG};padding:${story ? "250px 84px 280px" : "84px"}`)}
.top{display:flex;justify-content:space-between;font-size:26px;letter-spacing:.1em;font-weight:600;color:#F59E0B}
.logo{font-size:40px;letter-spacing:-.02em;color:${BG};font-weight:700}
.num{font-size:${story ? 640 : 520}px;line-height:.82;font-weight:800;letter-spacing:-.06em;color:#F59E0B}
.pill{display:inline-block;border:3px solid #F59E0B;color:#F59E0B;font-size:30px;font-weight:700;letter-spacing:.1em;padding:8px 22px;border-radius:8px;margin:28px 0 20px}
h1{font-size:${story ? 92 : 84}px;line-height:1.04;letter-spacing:-.035em;font-weight:700;max-width:900px}
p{font-size:38px;line-height:1.4;color:#D6D3D1;margin-top:28px;max-width:860px}
.chips{display:flex;gap:16px;flex-wrap:wrap;margin-top:36px}.chips span{font-size:28px;font-weight:600;border:2px solid #57534E;border-radius:999px;padding:10px 24px;color:${BG}}
.cta{background:#F59E0B;color:${INK}}.tag{font-size:26px;color:#A8A29E}
</style></head><body>
<div class="top"><span class="logo">Torvi</span><span>${R.label}</span></div>
<div><div class="num">5</div><span class="pill">FREE</span><h1>Claude prompts for ${R.plural}</h1>
<p>Five different jobs from your real week. Paste in your own notes and go.</p>
<div class="chips"><span>+ Tool brief template</span><span>+ First-build worksheet</span></div></div>
<div class="foot"><span class="cta">Get the free ${R.kit} kit</span><span class="tag">torvilearning.online</span></div>
</body></html>`;
};

// ---------- Format 2: contrast callout (BeepCareers-style "Every X teaches Y. Very few Z.") ----------
const contrast = (w, h) => {
  const story = h > 1500;
  return `<!doctype html><html><head><style>${base(w, h, `background:${BG};color:${INK};padding:${story ? "250px 84px 280px" : "84px"}`)}
.top{display:flex;justify-content:space-between;font-size:26px;letter-spacing:.1em;font-weight:600;color:${AMBER}}.logo{font-size:40px;letter-spacing:-.02em;color:${INK};font-weight:700}
.a{font-size:${story ? 104 : 96}px;line-height:1.05;letter-spacing:-.04em;font-weight:650;color:#A8A29E}
.b{font-size:${story ? 112 : 104}px;line-height:1.05;letter-spacing:-.04em;font-weight:700;margin-top:56px}
.b em{font-style:normal;background:linear-gradient(transparent 62%, #FCD9A6 62%)}
p{font-size:40px;line-height:1.45;color:${MUTED};margin-top:48px;max-width:840px}
.tag{font-size:26px;color:${MUTED}}
</style></head><body>
<div class="top"><span class="logo">Torvi</span><span>FOR SENIOR PROFESSIONALS</span></div>
<div><div class="a">Every AI course teaches prompting.</div><div class="b">Very few end with <em>a tool your team uses.</em></div><p>Torvi's guides end with one working tool. Start with the free kit.</p></div>
<div class="foot"><span class="cta">Get the free kit</span><span class="tag">torvilearning.online</span></div>
</body></html>`;
};

// ---------- Format 3: from / to identity shift (NextLeap-style "from I use ChatGPT to I shipped") ----------
const TO = {
  pm: "I built our project intake tool.",
  ops: "I built the weekly report that builds itself.",
  consultant: "I built the diagnostic I reuse on every client.",
};
const fromTo = (r, w, h) => {
  const story = h > 1500;
  const R = ROLES[r];
  return `<!doctype html><html><head><style>${base(w, h, `background:${BG};color:${INK};padding:${story ? "250px 84px 280px" : "84px"}`)}
.top{display:flex;justify-content:space-between;font-size:26px;letter-spacing:.1em;font-weight:600;color:${AMBER}}.logo{font-size:40px;letter-spacing:-.02em;color:${INK};font-weight:700}
.card{border-radius:20px;padding:56px 56px 60px}
.from{background:#EFEAE0;color:#78716C}.to{background:#fff;border:3px solid ${INK};color:${INK};margin-top:28px;position:relative}
.k{font-size:28px;font-weight:700;letter-spacing:.14em;margin-bottom:22px}.to .k{color:${AMBER}}
.q{font-size:${story ? 80 : 72}px;line-height:1.08;letter-spacing:-.035em;font-weight:650}
.arrow{text-align:center;font-size:64px;color:${BLUE};margin:18px 0 -6px;line-height:1}
p{font-size:36px;line-height:1.45;color:${MUTED};margin-top:44px;max-width:860px}
.tag{font-size:26px;color:${MUTED}}
</style></head><body>
<div class="top"><span class="logo">Torvi</span><span>${R.label}</span></div>
<div><div class="card from"><div class="k">FROM</div><div class="q">&ldquo;I use Claude to draft emails.&rdquo;</div></div><div class="arrow">&#8595;</div>
<div class="card to"><div class="k">TO</div><div class="q">&ldquo;${esc(TO[r])}&rdquo;</div></div>
<p>Step-by-step guides for working ${R.plural}. Start with the free kit.</p></div>
<div class="foot"><span class="cta">Get the free ${R.kit} kit</span><span class="tag">torvilearning.online</span></div>
</body></html>`;
};

// ---------- Format 4: swipe carousel, one example per slide with a mock tool card (Marcelo Neves-style) ----------
const TOOLS = {
  pm: [
    { t: "Project intake tool", d: "Routes requests to the right owner automatically. No more intake meetings.", card: "Project intake", rows: [["Q1 analytics request", "Routed · Data", "g"], ["Pricing page copy", "Routed · Design", "b"], ["Onboarding bug triage", "Needs owner", "a"], ["Vendor access request", "Routed · IT", "g"]] },
    { t: "Spec review dashboard", d: "Tracks PRD status across the roadmap without chasing updates in Slack.", card: "PRD status", rows: [["Search revamp", "In review", "b"], ["Billing export", "Approved", "g"], ["Mobile onboarding", "Needs changes", "a"], ["Admin roles", "Approved", "g"]] },
    { t: "Stakeholder portal", d: "One place for status updates. No recurring update meeting required.", card: "Status this week", rows: [["Checkout redesign", "On track", "g"], ["Data migration", "At risk", "a"], ["Partner API", "On track", "g"], ["Weekly summary", "Sent · Mon", "b"]] },
  ],
  ops: [
    { t: "Weekly ops report", d: "Pulls from your sources and formats itself. No manual assembly.", card: "Weekly ops report", rows: [["Tickets closed vs. last week", "Updated", "g"], ["SLA breaches", "2 flagged", "a"], ["Backlog by team", "Updated", "g"], ["Send to leadership", "Scheduled · Mon", "b"]] },
    { t: "SLA monitor", d: "Flags breaches before they become escalations. Runs without you.", card: "SLA monitor", rows: [["Priority 1 tickets", "Within SLA", "g"], ["Vendor responses", "2 at risk", "a"], ["Onboarding requests", "Within SLA", "g"], ["Escalation alert", "Sent", "b"]] },
    { t: "Intake workflow", d: "Routes requests to the right place without the back-and-forth.", card: "Intake workflow", rows: [["Access request", "Routed · IT", "g"], ["Budget question", "Routed · Finance", "b"], ["Unclear request", "Needs owner", "a"], ["Policy question", "Routed · HR", "g"]] },
  ],
  consultant: [
    { t: "Client diagnostic tool", d: "Surfaces findings from intake data automatically. Structures the output.", card: "Client diagnostic", rows: [["Intake questionnaire", "Complete", "g"], ["Process scoring", "Scored", "b"], ["Gaps to review", "3 flagged", "a"], ["Recommendation draft", "Ready", "g"]] },
    { t: "Delivery tracker", d: "Client-facing progress view without the weekly status email chain.", card: "Delivery tracker", rows: [["Discovery interviews", "Done", "g"], ["Current-state map", "In progress", "b"], ["Workshop pack", "Needs review", "a"], ["Final readout", "Scheduled", "b"]] },
    { t: "Recommendation generator", d: "Turns your structured inputs into a repeatable deliverable format.", card: "Recommendations", rows: [["Findings loaded", "12 items", "b"], ["Priorities ranked", "Done", "g"], ["Client-safe wording", "Check", "a"], ["Draft deliverable", "Ready", "g"]] },
  ],
};
const PILL = { g: "background:#DCFCE7;color:#15803D", b: "background:#DBEAFE;color:#1D4ED8", a: "background:#FEF3C7;color:#B45309" };
const W = 1080, H = 1350;
const slideBase = (inner) => `<!doctype html><html><head><style>${base(W, H, `background:${BG};color:${INK};padding:84px`)}
.top{display:flex;justify-content:space-between;align-items:center;font-size:26px;letter-spacing:.1em;font-weight:600;color:${AMBER}}.logo{font-size:40px;letter-spacing:-.02em;color:${INK};font-weight:700}
h1{font-size:96px;line-height:1.04;letter-spacing:-.04em;font-weight:700}h1 em{font-style:normal;color:${AMBER}}
.swipe{font-size:32px;font-weight:600;color:${MUTED}}.num{font-size:44px;font-weight:700;color:${AMBER};margin-bottom:18px}
h2{font-size:88px;line-height:1.04;letter-spacing:-.04em;font-weight:700}
p.d{font-size:40px;line-height:1.45;color:${MUTED};margin-top:32px;max-width:860px}
.mock{background:#fff;border:2px solid ${LINE};border-radius:20px;padding:32px 36px;margin-top:48px}
.mock .mt{font-size:30px;font-weight:700;padding-bottom:20px;border-bottom:2px solid ${LINE};margin-bottom:6px}
.row{display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:2px solid #F3EEE2;font-size:32px}.row:last-child{border:0}
.pill{font-size:26px;font-weight:600;border-radius:999px;padding:6px 20px;white-space:nowrap}
.note{font-size:24px;color:#78716C;margin-top:18px}
li{list-style:none;font-size:40px;line-height:1.3;padding:22px 0 22px 64px;border-top:2px solid ${LINE};position:relative;font-weight:500}
li::before{content:"\\2713";position:absolute;left:8px;top:20px;color:${BLUE};font-weight:800}
.tag{font-size:26px;color:${MUTED}}
</style></head><body>${inner}</body></html>`;

const carousel = (r) => {
  const R = ROLES[r];
  const top = `<div class="top"><span class="logo">Torvi</span><span>${R.label}</span></div>`;
  const slides = [];
  slides.push(slideBase(`${top}<div>${asterisk(150, AMBER)}<h1 style="margin-top:40px">3 internal tools a ${R.single} can <em>build</em> with Claude</h1></div><div class="swipe">Swipe &rarr;</div>`));
  TOOLS[r].forEach((x, i) => {
    slides.push(slideBase(`${top}<div><div class="num">${i + 1}.</div><h2>${esc(x.t)}</h2><p class="d">${esc(x.d)}</p>
<div class="mock"><div class="mt">${esc(x.card)}</div>${x.rows.map(([a, b, c]) => `<div class="row"><span>${esc(a)}</span><span class="pill" style="${PILL[c]}">${esc(b)}</span></div>`).join("")}</div>
<div class="note">Illustrative example of the kind of tool you build. Not a customer result.</div></div><div class="swipe">${i < 2 ? "Swipe &rarr;" : "One more &rarr;"}</div>`));
  });
  slides.push(slideBase(`${top}<div><h2>Start with the free ${R.kit} kit.</h2><ul style="margin-top:44px;padding:0"><li>5 Claude prompts for 5 jobs in your week</li><li>A tool brief template</li><li>A first-build worksheet</li></ul></div>
<div class="foot"><span class="cta">Get the free ${R.kit} kit</span><span class="tag">torvilearning.online</span></div>`));
  return slides;
};

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: W, height: 1920 } });
let n = 0;
const shot = async (html, name, w, h) => {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html);
  await page.screenshot({ path: join(out, `${name}.png`) });
  n++;
};
for (const [fmt, [w, h]] of Object.entries({ feed: [1080, 1350], story: [1080, 1920] })) {
  for (const r of Object.keys(ROLES)) {
    await shot(bignum(r, w, h), `F1-Bignum-${r}_${fmt}`, w, h);
    await shot(fromTo(r, w, h), `F3-FromTo-${r}_${fmt}`, w, h);
  }
  await shot(contrast(w, h), `F2-Contrast_${fmt}`, w, h);
}
for (const r of Object.keys(ROLES)) {
  const s = carousel(r);
  for (let i = 0; i < s.length; i++) await shot(s[i], `F4-Carousel-${r}_slide${i + 1}`, W, H);
}
await browser.close();
console.log(`Rendered ${n} creatives to ${out}`);
