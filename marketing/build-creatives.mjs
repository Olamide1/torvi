// Renders Torvi ad creatives (PNG) from the approved copy in ad-variations.md.
// Run: node marketing/build-creatives.mjs   (uses installed Google Chrome)
import { chromium } from "../node_modules/playwright-core/index.mjs";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "creatives");
mkdirSync(out, { recursive: true });

// id, label shown top-left, headline, supporting line, cta
const ADS = [
  // Angle A: the backlog
  ["A-PM", "FOR PRODUCT MANAGERS", "Your internal tool has been in the backlog for three quarters.", "Build it yourself with Claude, following a step-by-step guide made for PMs.", "Get the free PM kit"],
  ["A-Ops", "FOR OPS LEADERS", "The same report gets rebuilt by hand every Monday.", "Build the tool that does it. Step-by-step guides, at your own pace.", "Get the free Ops kit"],
  ["A-Consultant", "FOR CONSULTANTS", "Your clients keep asking for the same tool. You keep building it in a spreadsheet.", "Turn your repeat work into a tool you own.", "Get the free Consultant kit"],
  // Angle B: proof of work
  ["B-PM", "FOR PRODUCT MANAGERS", "A certificate says you sat through a course. A shipped tool says you can build.", "Follow a guide for your role and finish with a working internal tool.", "Get the free PM kit"],
  ["B-Ops", "FOR OPS LEADERS", "Your next review needs a demo.", "Ship a working tool and show the hours it saves.", "Get the free Ops kit"],
  ["B-Consultant", "FOR CONSULTANTS", "Anyone can say they use AI. You can show the tool.", "Build a client-ready tool, step by step. Confidentiality-first.", "Get the free Consultant kit"],
  // Angle C: the old way
  ["C-PM", "FOR PRODUCT MANAGERS", "10+ years of experience shouldn't mean 10+ years of doing it the old way.", "Replace the status-chasing meeting with a tool you built.", "Get the free PM kit"],
  ["C-Ops", "FOR OPS LEADERS", "Two hours of manual assembly, every week, forever.", "This is a small project, not an IT project. Start with the free kit.", "Get the free Ops kit"],
  ["C-Consultant", "FOR CONSULTANTS", "You rebuild the same diagnostic every engagement.", "Productise your method into a tool you reuse on every client.", "Get the free Consultant kit"],
  // Angle D: objections
  ["D1-NotTechnical", "FOR SENIOR PROFESSIONALS", "You don't need to write code. You need to know the problem.", "Step-by-step guides: what to type, what you should see, what to do when it breaks.", "Try the free prompt pack"],
  ["D2-NotACourse", "FOR SENIOR PROFESSIONALS", "A cheap course teaches you about AI. This one ends with a tool you shipped.", "Not another course. A guided build for your role. Start free.", "Get the free kit"],
  ["D3-NoTime", "FOR SENIOR PROFESSIONALS", "Built for people with full calendars.", "About four to six hours a week, at your own pace, with a clear target for every step.", "Get the free kit"],
  // Pass 2: structures borrowed from long-running adjacent ads (see ad-variations.md section 8)
  ["E1-Contrast", "FOR SENIOR PROFESSIONALS", "Everyone is experimenting with AI. A smaller group is shipping tools their team uses.", "", "Get the free kit", ["Intake flows that route themselves", "Weekly reports that build themselves", "Status portals nobody has to chase"]],
  ["E2-Identity", "FOR SENIOR PROFESSIONALS", "You already know the problem. Now build the fix.", "One tool, a guide for every step. Designed for non-technical professionals.", "Get the free prompt pack"],
  ["E3-CalloutPM", "FOR PRODUCT MANAGERS", "Still waiting on engineering for your internal tool?", "Build it yourself with Claude, step by step. No coding background needed.", "Get the free PM kit"],
  ["E4-CalloutOps", "FOR OPS LEADERS", "Still rebuilding the same ops report by hand every week?", "Build the tool that does it. Practical, step by step, with an AI coach when you're stuck.", "Get the free Ops kit"],
  ["E5-CalloutConsultant", "FOR CONSULTANTS", "Still sending clients a deck when they asked for a tool?", "Build a reusable, client-ready tool at your own pace.", "Get the free Consultant kit"],
];
const FORMATS = { feed: [1080, 1350], story: [1080, 1920] };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const html = ([, label, head, sub, cta, list], w, h) => {
  const story = h > 1500;
  const size = head.length > 70 ? (story ? 84 : 76) : head.length > 45 ? (story ? 96 : 88) : (story ? 116 : 104);
  return `<!doctype html><html><head><style>
*{box-sizing:border-box;margin:0}
body{width:${w}px;height:${h}px;background:#FBF8F1;color:#1C1917;font-family:Inter,-apple-system,"Helvetica Neue",Arial,sans-serif;
 padding:${story ? "250px 84px 280px" : "84px"};display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;justify-content:space-between;align-items:center;font-size:26px;letter-spacing:.1em;font-weight:600;color:#B45309}
.logo{font-size:40px;letter-spacing:-.02em;color:#1C1917;font-weight:700}
h1{font-size:${size}px;line-height:1.06;letter-spacing:-.04em;font-weight:650;max-width:900px}
p{font-size:${story ? 44 : 40}px;line-height:1.45;color:#57534E;margin-top:40px;max-width:840px}
ul{list-style:none;padding:0;margin-top:44px}li{font-size:40px;line-height:1.3;padding:18px 0 18px 44px;border-top:2px solid #E7DFCF;position:relative;color:#1C1917;font-weight:500}li::before{content:"";position:absolute;left:0;top:34px;width:20px;height:20px;border-radius:50%;background:#1D4ED8}
.rule{width:96px;height:8px;background:#1D4ED8;margin-bottom:44px}
.cta{display:inline-block;background:#1D4ED8;color:#fff;font-size:38px;font-weight:600;padding:30px 52px;border-radius:10px}
.foot{display:flex;justify-content:space-between;align-items:center}
.tag{font-size:26px;color:#57534E}
</style></head><body>
<div class="top"><span class="logo">Torvi</span><span>${esc(label)}</span></div>
<div><div class="rule"></div><h1>${esc(head)}</h1>${sub ? `<p>${esc(sub)}</p>` : ""}${list ? `<ul>${list.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}</div>
<div class="foot"><span class="cta">${esc(cta)}</span><span class="tag">torvilearning.online</span></div>
</body></html>`;
};

const browser = await chromium.launch({ channel: "chrome" });
for (const [fname, [w, h]] of Object.entries(FORMATS)) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  for (const ad of ADS) {
    await page.setContent(html(ad, w, h));
    await page.screenshot({ path: join(out, `${ad[0]}_${fname}.png`) });
  }
}
await browser.close();
console.log(`Rendered ${ADS.length * 2} creatives to ${out}`);
