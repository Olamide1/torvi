# Torvi launch audit (24 December 2026)

Scope: tracking, email, access control, wording and purchase flow, before ad spend. Findings are marked
**Fixed** (changed and tested), **Open** (needs a decision or an action outside the code) or **Verified** (checked, no change).

## 1. Security and access

| # | Finding | Status |
|---|---|---|
| 1.1 | **Admin data readable with a forged cookie.** The middleware decoded the login cookie without checking its signature, and the admin route handlers had no check of their own. An unsigned, made-up "admin" cookie returned the learner list, automation events and track performance on the live site. | **Fixed.** Middleware now verifies the signature and fails closed if `SESSION_SECRET` is missing. Every admin route also checks for an admin session itself. Tested on a local production build with five cookies (none, forged, wrong secret, valid non-admin, valid admin): only a valid admin gets in. |
| 1.2 | `/api/support`, `/api/artifacts`, `/api/artifacts/[id]`, `/api/progress` had no auth (support cases, artifacts and progress readable or writable by anyone). None are used by the UI. | **Fixed.** Admin-only. |
| 1.3 | Paid guide text readable by anyone through `/api/guides`; free-kit leads could sign in and open the hub and guides. | **Fixed** (commit `339c11a`). Hub, guide pages, mission page and the guides API require a paid account. |
| 1.4 | Guides, tracks, archetypes and runs could be created by anyone (POST, no auth). | **Fixed** (`339c11a`). Admin-only. |
| 1.5 | The Stripe account is shared with other products, and every payment event reached Torvi's webhook. A sale elsewhere could become a Torvi Purchase event or email. | **Fixed** (`7e25dc8`). Only checkout sessions carrying a Torvi tier or the upgrade flag are handled. |
| 1.6 | `/api/tracks`, `/api/resources`, `/api/runs/[id]` are public reads of catalogue data (role names, free kit slugs). | **Verified.** No personal or paid content. |
| 1.7 | The live Stripe webhook secret in Netlify matches the one Stripe holds for the endpoint. | **Open.** Cannot be read back from Stripe. Proven by the first real purchase (or a delivery check in the Stripe dashboard). |

## 2. Tracking (Meta)

| # | Finding | Status |
|---|---|---|
| 2.1 | Events Manager showed no Lead or Purchase because no real lead or purchase had happened since the tracking shipped (only user in the database dates from April). | **Verified.** |
| 2.2 | No browser Purchase existed, and the server Purchase used a random id the browser never saw, so there was nothing to deduplicate against. | **Fixed** (`bf558e0`). Browser Purchase after Stripe confirms payment, `value`, `currency: EUR`, `eventID` = Stripe session id; the webhook uses the same id. |
| 2.3 | First version of the Purchase cookie was encoded twice, so the browser skipped the event. Found only in an end-to-end run with a Stripe test-mode payment. | **Fixed** (`bf558e0`). |
| 2.4 | Server events returned `events_received=1` with a trace id and no warnings; the token works against dataset `1896715074663027`. Test-conditions experiment (normal vs headless user agent, loopback IP, localhost URL) was sent for comparison in Test Events. | **Verified.** Production logs now show `events_received` and `fbtrace_id` per event (`e037d4c`). |
| 2.5 | Test event code is never set in production. | **Verified.** |
| 2.6 | Declined-consent visitors still send hashed email, IP and user agent server-side (as specified). | **Open.** Privacy page updated; a legal check is suggested. |

## 3. Email

| # | Finding | Status |
|---|---|---|
| 3.1 | **The production Resend API key was invalid**, so no email of any kind sent (kit, follow-ups, welcome, magic link). Errors were swallowed. | **Fixed.** New key set as a Netlify secret; a send through the production key and sender succeeded. |
| 3.2 | A failed welcome email made the Stripe webhook return an error after the buyer was already marked paid (Stripe would retry). | **Fixed.** The email failure is now logged and does not fail the webhook. |
| 3.3 | Refunds changed nothing: a refunded buyer kept access and got the support upsell. | **Fixed.** `charge.refunded` ends access for full refunds, reverts a refunded +support upgrade, ignores partial refunds and other products, and sends one refund email. **Open:** the live Stripe endpoint must be subscribed to `charge.refunded`, or none of this runs. |
| 3.4 | First pitch email came on day 7; one abandoned-checkout reminder. | **Fixed.** Sequence is now day 1, 3, 5 (pitch), 8 (last note); two checkout reminders. |
| 3.5 | Sender is `hello@placeholderllc.name.ng` (verified in Resend), the company's own domain. | **Verified, accepted.** Placeholder LLC owns the domain, so no change. A Torvi-branded sender would need SPF/DKIM/DMARC records at the DNS host (Whogohost) if wanted later. |

## 4. Wording and offer

| # | Finding | Status |
|---|---|---|
| 4.1 | `/quiz` first screen said "What is your role?" with no mention of the free kit the ads promise. | **Fixed.** "Pick your role to get your free kit", with the kit contents. |
| 4.2 | Footer "Enrol now" led to the free-kit quiz. | **Fixed.** Leads to checkout. |
| 4.3 | Extra costs (Claude, Cursor, API key billed by usage) were disclosed only in the FAQ. | **Fixed.** Also shown under the prices, and in the footer. |
| 4.4 | Privacy page described a "guided 4-week programme". | **Fixed.** Updated and re-dated. |
| 4.5 | Terms page said membership renews monthly; Refund page had a Membership section; the quiz asked "Run only, or run plus membership?". No membership is sold. | **Fixed.** Removed from terms and refund pages; quiz step now reads "Which plan fits you?". The unused membership checkout code remains in the backend. |
| 4.6 | No registered address, company number or VAT number appears anywhere. | **Open.** Not invented. Add if required. |
| 4.7 | Early-buyer bonus (Q&A on 4 February) built to spec; deadline enforced in code. See `src/lib/bonus.ts` and the README. | **Fixed.** Needs `BONUS_SESSION_URL` set in Netlify. |

## 5. Not verified from here
- A real email arriving in a real inbox (sandbox send only).
- A real purchase and refund on the live Stripe account.
- Browser and server events shown as a pair in Test Events (code verified; the pairing view needs a human browser session).
- Search rankings or conversion impact of the SEO pages.
