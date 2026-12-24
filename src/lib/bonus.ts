/**
 * Early-buyer bonus: everyone who buys before the deadline gets a seat at a live group Q&A.
 *
 * The deadline is enforced in code, not by editing copy:
 *   - Pricing block:   client check against the visitor's clock (hides itself after the deadline).
 *   - Success page:    server check against the purchase time (marketing.paidAt, else now).
 *   - Welcome email:   server check against the Stripe session's creation time.
 *   - Sequence emails: server check against the moment the email is sent.
 *
 * Lisbon is on UTC+0 in January and February (summer time starts at the end of March), so
 * "Sunday 31 January 2027, 23:59 Lisbon time" ends at 2027-02-01T00:00:00Z. The check is strict
 * "before that instant", so a purchase at 23:59:59 Lisbon time still counts.
 *
 * The session link is never hardcoded. It comes from the BONUS_SESSION_URL environment variable
 * (server side only); when it is empty the pages and the email say we will email the link.
 */
export const BONUS_DEADLINE = new Date("2027-02-01T00:00:00Z");
/** Q&A runs Thursday 4 February 2027, 18:00 to 19:00 Lisbon time (UTC+0). */
export const BONUS_SESSION_END = new Date("2027-02-04T19:00:00Z");

export function isBonusOpen(at: Date | number = Date.now()): boolean {
  return new Date(at).getTime() < BONUS_DEADLINE.getTime();
}

/** Still worth showing the Q&A details to someone who qualified: until the session is over. */
export function isBonusSessionUpcoming(now: Date | number = Date.now()): boolean {
  return new Date(now).getTime() < BONUS_SESSION_END.getTime();
}

/** Server only. Empty string when BONUS_SESSION_URL is not set. */
export function bonusSessionUrl(): string {
  const url = process.env.BONUS_SESSION_URL?.trim() ?? "";
  return /^https?:\/\//i.test(url) ? url : "";
}

export const BONUS_COPY = {
  pricing:
    "buy before 31 January and join a live group Q&A on 4 February. Bring the problem you're stuck on and we'll work through it together. Recording included.",
  emailLine:
    "If you buy before 31 January, you also get a seat at a live group Q&A on 4 February to work through whatever you're stuck on.",
  title: "Your early-buyer bonus: live group Q&A",
  when: "Thursday 4 February 2027 · 18:00 Lisbon time · 60 minutes, online",
  what: "Bring the problem you're stuck on with your build and we'll work through it together. The recording is sent to everyone who registers.",
  noLink: "We'll email you the link",
  cta: "Save your seat",
} as const;
