// Sends ONE test PageView through the Meta Conversions API so you can confirm the token works.
// Server-side only. Usage: npm run meta:test   (reads .env.local; needs META_TEST_EVENT_CODE)
// Refuses to run in production, and refuses to run without a test event code (so it can never create a real event).
import { readFileSync } from "node:fs";

if (process.env.NODE_ENV === "production") { console.error("Disabled in production."); process.exit(1); }
try {
  for (const line of readFileSync(new URL("../.env.local", import.meta.url), "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch { /* no .env.local: rely on the shell environment */ }

const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1896715074663027";
const token = process.env.META_CAPI_ACCESS_TOKEN;
const testCode = process.env.META_TEST_EVENT_CODE;
if (!token) { console.error("META_CAPI_ACCESS_TOKEN is not set."); process.exit(1); }
if (!testCode) { console.error("Set META_TEST_EVENT_CODE (Events Manager > Test events) first. Not sending."); process.exit(1); }

const res = await fetch(`https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    data: [{
      event_name: "PageView", event_time: Math.floor(Date.now() / 1000), event_id: `test-${Date.now()}`,
      action_source: "website", event_source_url: "https://torvilearning.online/",
      user_data: { client_ip_address: "203.0.113.7", client_user_agent: "torvi-capi-test" },
    }],
    test_event_code: testCode,
  }),
}).catch((e) => { console.error("Request failed:", e.message); process.exit(1); });

const body = await res.json().catch(() => ({}));
console.log(`Pixel ${pixelId}: HTTP ${res.status}`);
console.log(JSON.stringify(body, null, 2));
console.log(res.ok ? "Token works. Check Events Manager > Test events." : "Meta rejected it (see error above).");
