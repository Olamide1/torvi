/* eslint-disable @typescript-eslint/no-explicit-any */
import { readConsent } from "@/lib/consent";
import { metaRole } from "@/lib/meta-role";

type Params = Record<string, string | number | boolean | undefined>;

const STANDARD_EVENTS = new Set([
  "PageView", "ViewContent", "Lead", "InitiateCheckout", "Purchase", "CompleteRegistration", "Subscribe",
]);

/** Random id shared by the browser event and its server-side twin so Meta deduplicates them. */
export function newEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/**
 * Sends one event to the Meta Pixel. No-ops unless the visitor accepted marketing cookies
 * and the pixel has loaded. Non-standard names (e.g. SampleGuideOpened) go out as custom events.
 */
export function trackMetaEvent(name: string, params?: Params, eventId?: string): void {
  if (typeof window === "undefined" || readConsent() !== "granted") return;
  const method = STANDARD_EVENTS.has(name) ? "track" : "trackCustom";
  const send = () => (window as any).fbq(method, name, params ?? {}, eventId ? { eventID: eventId } : undefined);
  if (typeof (window as any).fbq === "function") return send();
  // The pixel script may still be loading (e.g. an event fired on first render): retry for ~6 seconds.
  let tries = 0;
  const timer = window.setInterval(() => {
    if (typeof (window as any).fbq === "function") { window.clearInterval(timer); send(); }
    else if (++tries >= 30) window.clearInterval(timer);
  }, 200);
}

/**
 * If the visitor arrived from an ad (fbclid in the URL) and has no _fbc cookie yet,
 * create it so the click is attributed even if the pixel loads late. 90-day expiry.
 */
export function ensureFbcCookie(): void {
  if (typeof document === "undefined") return;
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  if (!fbclid || /(?:^|; )_fbc=/.test(document.cookie)) return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  const value = `fb.1.${Date.now()}.${fbclid.slice(0, 200)}`;
  document.cookie = `_fbc=${encodeURIComponent(value)}; Max-Age=${60 * 60 * 24 * 90}; Path=/; SameSite=Lax${secure}`;
}

/**
 * Lead, at most once per email address per browser. The same form can be submitted from several
 * places (quiz email step, quiz result, landing page), but it is still one signup.
 */
export function trackLead(email: string, role: string | null | undefined, eventId: string): void {
  if (typeof window === "undefined") return;
  let h = 5381;
  for (const ch of email.trim().toLowerCase()) h = ((h << 5) + h + ch.charCodeAt(0)) | 0;
  const key = `torvi_meta_lead_${(h >>> 0).toString(36)}`;
  try {
    if (localStorage.getItem(key)) return;
    if (readConsent() === "granted") localStorage.setItem(key, "1");
  } catch { /* storage blocked: fall through and send */ }
  trackMetaEvent("Lead", { content_name: "Role kit", ...(metaRole(role) && { role: metaRole(role) }) }, eventId);
}
