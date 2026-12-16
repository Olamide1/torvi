import { createHmac, timingSafeEqual } from "node:crypto";

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("SESSION_SECRET is not set");
  return s;
}

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const sign = (payload: string) => createHmac("sha256", secret()).update(`unsub:${payload}`).digest("base64url");

/** Signed, non-expiring token that lets one email address unsubscribe itself. */
export function makeUnsubToken(email: string): string {
  const p = b64(email.trim().toLowerCase());
  return `${p}.${sign(p)}`;
}

/** Returns the email if the token is genuine, otherwise null. */
export function readUnsubToken(token: string | null | undefined): string | null {
  if (!token) return null;
  const [p, sig] = token.split(".");
  if (!p || !sig) return null;
  const expected = sign(p);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    return Buffer.from(p, "base64url").toString("utf8");
  } catch {
    return null;
  }
}

export function unsubscribeUrl(email: string): string {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  return `${appUrl}/unsubscribe?t=${makeUnsubToken(email)}`;
}
