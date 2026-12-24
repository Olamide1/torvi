import crypto from "crypto";
import { connectDB } from "@/lib/db/mongodb";
import { MetaEvent } from "@/lib/db/models/MetaEvent";

/**
 * Meta Conversions API (server side).
 * Env: NEXT_PUBLIC_META_PIXEL_ID, META_CAPI_ACCESS_TOKEN (server only), META_TEST_EVENT_CODE (optional).
 * Nothing here throws: tracking must never break a form or checkout.
 */

const GRAPH_VERSION = "v21.0";
const DEFAULT_PIXEL_ID = "1896715074663027";

export interface MetaEventInput {
  eventName: string;
  eventId?: string;
  email?: string;
  value?: number;
  currency?: string;
  /** Extra custom_data fields, e.g. { role: "pm" } */
  customData?: Record<string, string | number>;
  eventSourceUrl?: string;
  clientIp?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
}

function sha256(value: string): string {
  return crypto.createHash("sha256").update(value.toLowerCase().trim()).digest("hex");
}

/** Returns true if Meta accepted the event. */
export async function sendMetaEvent(input: MetaEventInput): Promise<boolean> {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || DEFAULT_PIXEL_ID;
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!token) return false;

  const event = {
    event_name: input.eventName,
    event_time: Math.floor(Date.now() / 1000),
    ...(input.eventId && { event_id: input.eventId }),
    action_source: "website",
    ...(input.eventSourceUrl && { event_source_url: input.eventSourceUrl }),
    user_data: {
      ...(input.email && { em: [sha256(input.email)] }),
      ...(input.clientIp && { client_ip_address: input.clientIp }),
      ...(input.userAgent && { client_user_agent: input.userAgent }),
      ...(input.fbp && { fbp: input.fbp }),
      ...(input.fbc && { fbc: input.fbc }),
    },
    ...((input.value !== undefined || input.customData) && {
      custom_data: {
        ...input.customData,
        ...(input.value !== undefined && { value: input.value, currency: (input.currency ?? "EUR").toUpperCase() }),
      },
    }),
  };
  const testCode = process.env.META_TEST_EVENT_CODE;

  try {
    const res = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: [event], ...(testCode && { test_event_code: testCode }) }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      // Log only Meta's status and error message. Never the URL (it carries the token) or the token.
      const msg = await res.json().then((j) => String(j?.error?.message ?? "").slice(0, 300)).catch(() => "");
      console.error(`[meta-capi] ${input.eventName} failed: HTTP ${res.status} ${msg}`);
      return false;
    }
    // Log Meta's reply (never the URL or token): how many events it accepted, its trace id for support,
    // and any warnings, e.g. a test_event_code that matches no open Test Events session.
    const reply = await res.json().catch(() => ({}));
    const warn = Array.isArray(reply?.messages) ? ` messages=${JSON.stringify(reply.messages).slice(0, 300)}` : "";
    console.log(
      `[meta-capi] ${input.eventName} sent: event_id=${input.eventId ?? "-"} events_received=${reply?.events_received ?? "?"} fbtrace_id=${reply?.fbtrace_id ?? "-"} test=${testCode ? "yes" : "no"}${warn}`
    );
    return true;
  } catch (err) {
    console.error(`[meta-capi] ${input.eventName} failed:`, err instanceof Error ? err.message : "unknown error");
    return false;
  }
}

/**
 * Sends the event at most once per key. Claims the key first (unique index), sends, and
 * releases the key if Meta rejected it so a later retry can try again.
 */
export async function sendMetaEventOnce(key: string, input: MetaEventInput): Promise<void> {
  try {
    await connectDB();
    try {
      await MetaEvent.create({ key });
    } catch (e) {
      if ((e as { code?: number }).code === 11000) return; // already sent
      throw e;
    }
    const ok = await sendMetaEvent(input);
    if (!ok) await MetaEvent.deleteOne({ key }).catch(() => {});
  } catch (err) {
    console.error("[meta-capi] once-send failed:", err instanceof Error ? err.message : "unknown error");
  }
}

// ─── Request context ─────────────────────────────────────────────────────────

export interface MetaRequestContext {
  clientIp?: string;
  userAgent?: string;
  eventSourceUrl?: string;
  fbp?: string;
  fbc?: string;
  consented: boolean;
}

function cookieFrom(header: string | null, name: string): string | undefined {
  const m = header?.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  if (!m) return undefined;
  try { return decodeURIComponent(m[1]); } catch { return m[1]; }
}

/**
 * Reads what Meta wants from the incoming request. fbp/fbc are only returned when the visitor
 * accepted marketing cookies; IP and user agent are always included (server-side events).
 */
export function metaContextFromRequest(req: Request): MetaRequestContext {
  const h = req.headers;
  const cookies = h.get("cookie");
  const consented = cookieFrom(cookies, "torvi_consent") === "granted";
  const clientIp =
    h.get("x-nf-client-connection-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? undefined;
  return {
    clientIp: clientIp || undefined,
    userAgent: h.get("user-agent")?.slice(0, 400) || undefined,
    eventSourceUrl: h.get("referer") || undefined,
    consented,
    ...(consented && { fbp: cookieFrom(cookies, "_fbp")?.slice(0, 200), fbc: cookieFrom(cookies, "_fbc")?.slice(0, 200) }),
  };
}
