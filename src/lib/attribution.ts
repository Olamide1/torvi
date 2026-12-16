/**
 * Ad attribution capture.
 *
 * Reads UTM parameters and ad click IDs from the landing URL and stores them
 * in localStorage — first touch (never overwritten) and last touch (updated
 * whenever a visit arrives with new campaign params). Both are sent along when
 * a lead is created so we can tie leads and paid users back to a campaign/ad.
 */

export interface Touch {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  gclid?: string;
  ttclid?: string;
  fbp?: string; // Meta browser id cookie (_fbp) — improves CAPI matching
  fbc?: string; // Meta click id cookie (_fbc)
  landingPath?: string;
  referrer?: string;
  at?: string;
}

export interface Attribution {
  first?: Touch;
  last?: Touch;
}

const KEY = "torvi_attribution_v1";
const PARAM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "ttclid",
] as const;

function readCookie(name: string): string | undefined {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

function clean(value: string | null | undefined): string | undefined {
  const v = value?.trim().slice(0, 200);
  return v ? v : undefined;
}

export function readAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Attribution;
  } catch {
    return {};
  }
}

/** Call once per page load (from the root layout). */
export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const touch: Touch = {};
    for (const k of PARAM_KEYS) {
      const v = clean(params.get(k));
      if (v) touch[k] = v;
    }

    const hasCampaignParams = Object.keys(touch).length > 0;
    const existing = readAttribution();

    // Not an ad visit and we already have attribution: nothing to record.
    if (!hasCampaignParams && existing.first) return;

    const referrer = clean(document.referrer);
    const external = referrer && !referrer.includes(window.location.host) ? referrer : undefined;

    touch.fbp = clean(readCookie("_fbp"));
    touch.fbc = clean(readCookie("_fbc"));
    touch.landingPath = window.location.pathname;
    touch.referrer = external;
    touch.at = new Date().toISOString();

    const next: Attribution = { first: existing.first ?? touch, last: existing.last };
    if (hasCampaignParams || !next.last) next.last = touch;
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Attribution must never break the page
  }
}

/** Compact payload for API calls. Empty object when nothing is known. */
export function attributionPayload(): { attribution?: Attribution } {
  const a = readAttribution();
  // fbp/fbc cookies can appear after first paint; refresh them on the last touch
  if (typeof window !== "undefined" && a.last) {
    a.last.fbp = a.last.fbp ?? clean(readCookie("_fbp"));
    a.last.fbc = a.last.fbc ?? clean(readCookie("_fbc"));
  }
  return a.first || a.last ? { attribution: a } : {};
}
