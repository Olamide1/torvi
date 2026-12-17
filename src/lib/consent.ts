"use client";

import { useSyncExternalStore } from "react";

/**
 * Marketing-cookie consent. Stored in a first-party cookie so the server can read it too
 * (server-side events drop fbp/fbc unless the visitor accepted).
 */
export type Consent = "granted" | "denied" | "unset";

export const CONSENT_COOKIE = "torvi_consent";
const CHANGE_EVENT = "torvi-consent-change";

export function readConsent(): Consent {
  if (typeof document === "undefined") return "unset";
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
  return m?.[1] === "granted" ? "granted" : m?.[1] === "denied" ? "denied" : "unset";
}

export function setConsent(value: "granted" | "denied") {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  return () => window.removeEventListener(CHANGE_EVENT, cb);
}

/** Server snapshot is "denied" so nothing marketing-related renders or loads during SSR. */
export function useConsent(): Consent {
  return useSyncExternalStore(subscribe, readConsent, () => "denied");
}
