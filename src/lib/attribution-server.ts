import type { IAttributionTouch } from "@/lib/db/models/User";

const TOUCH_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "fbclid", "gclid", "ttclid", "fbp", "fbc", "landingPath", "referrer", "at",
] as const;

function sanitizeTouch(raw: unknown): IAttributionTouch | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const out: Record<string, string> = {};
  for (const k of TOUCH_KEYS) {
    const v = (raw as Record<string, unknown>)[k];
    if (typeof v === "string" && v.trim()) out[k] = v.trim().slice(0, 200);
  }
  return Object.keys(out).length ? (out as IAttributionTouch) : undefined;
}

/** Whitelists keys and caps lengths — client input is never trusted as-is. */
export function sanitizeAttribution(raw: unknown): { first?: IAttributionTouch; last?: IAttributionTouch } | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const first = sanitizeTouch((raw as Record<string, unknown>).first);
  const last = sanitizeTouch((raw as Record<string, unknown>).last);
  if (!first && !last) return undefined;
  return { ...(first && { first }), ...(last && { last }) };
}
