/**
 * Server-side conversion events for TikTok Events API. (Meta CAPI lives in lib/meta-capi.ts.)
 * No-ops when the required env vars are absent, so it is safe to call unconditionally.
 *
 * Required env vars:
 *   TIKTOK_PIXEL_ID        — your TikTok Pixel ID
 *   TIKTOK_CAPI_TOKEN      — Events API access token from TikTok Business Center
 */

import crypto from "crypto";

function sha256(value: string): string {
  return crypto.createHash("sha256").update(value.toLowerCase().trim()).digest("hex");
}

type ServerEvent = "Lead" | "Purchase" | "CompleteRegistration" | "InitiateCheckout" | "Subscribe";

interface ServerEventPayload {
  email: string;
  eventSourceUrl?: string;
  value?: number;
  currency?: string;
  orderId?: string;
}

// ─── TikTok Events API ───────────────────────────────────────────────────────

const TIKTOK_EVENT_MAP: Record<ServerEvent, string> = {
  Lead: "SubmitForm",
  Purchase: "CompletePayment",
  CompleteRegistration: "CompleteRegistration",
  InitiateCheckout: "InitiateCheckout",
  Subscribe: "Subscribe",
};

async function sendTikTokEvent(event: ServerEvent, payload: ServerEventPayload) {
  const pixelId = process.env.TIKTOK_PIXEL_ID;
  const token = process.env.TIKTOK_CAPI_TOKEN;
  if (!pixelId || !token) return;

  try {
    await fetch("https://business-api.tiktok.com/open_api/v1.3/pixel/track/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Access-Token": token,
      },
      body: JSON.stringify({
        pixel_code: pixelId,
        event: TIKTOK_EVENT_MAP[event],
        timestamp: new Date().toISOString(),
        context: {
          user: { email: sha256(payload.email) },
          page: { url: payload.eventSourceUrl },
        },
        properties:
          payload.value !== undefined
            ? { value: payload.value, currency: payload.currency ?? "EUR", order_id: payload.orderId }
            : undefined,
      }),
    });
  } catch {
    // Never let conversion tracking failures surface to the user
  }
}

// ─── Public API ──────────────────────────────────────────────────────────────

export async function serverTrackLead(email: string, sourceUrl?: string) {
  await sendTikTokEvent("Lead", { email, eventSourceUrl: sourceUrl });
}

export async function serverTrackPurchase(email: string, value: number, orderId?: string, sourceUrl?: string) {
  await sendTikTokEvent("Purchase", { email, value, orderId, eventSourceUrl: sourceUrl });
}

export async function serverTrackSubscribe(email: string, sourceUrl?: string) {
  await sendTikTokEvent("Subscribe", { email, eventSourceUrl: sourceUrl });
}
