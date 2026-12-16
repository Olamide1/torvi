# Torvi funnel and upsell map

Written 2026-12-16. "Built" means the code exists in the working tree (uncommitted). "Not deployed" applies to everything below until it is committed and pushed.

## 1. The funnel, stage by stage

| Stage | What happens | Where | Status |
|---|---|---|---|
| 1. Ad | Free-kit creative to `/lp/<role>` with UTMs | `marketing/creatives/formats/` | Built, not running |
| 2. Landing page | Hero email capture (free kit), €49 link secondary, sticky free-kit bar on mobile | `src/app/lp/[role]/page.tsx` | Built |
| 3. Capture | `POST /api/users` creates the lead, stores first and last touch, starts the follow-up clock | `src/app/api/users/route.ts` | Built |
| 4. Kit email | Prompt pack, tool brief, first-build worksheet, "Get the guides, from €49", unsubscribe line | `sendKitEmail` | Built, copy fixed |
| 5. Follow-ups | Day 2, day 4, day 7 emails (below) | `src/lib/automation/nurture.ts` | Built, needs scheduling secret |
| 6. Abandoned checkout | One reminder 2 to 72 hours after checkout started | same file | Built |
| 7. Purchase | Stripe checkout, €49 or €79, webhook marks paid and saves `plan` | `/api/checkout`, `/api/webhooks/stripe` | Built, **not tested with a real or test payment** |
| 8. Welcome | "You're in", mentions support if on €79 | `sendWelcomeEmail` | Clean |
| 9. Build | Guides in the hub, AI coach | hub, mission | Exists, still uses a week-based progression model internally |
| 10. Stall | Check-in email after 7 days idle | `runStallCheck` | Copy fixed, **not scheduled** (see section 4) |
| 11. Certificate | Email on approval | `sendCertificateEmail` | Exists |
| 12. Upsell A: add support, +€30 | Hub banner for Guides buyers, offer email 3 days after purchase, upgrade checkout, webhook applies it | `/api/checkout/upgrade`, `lib/billing/upgrade.ts` | Built, **needs a Stripe price** (see section 4), not tested through Stripe |
| 13. Certificate upsell (membership) | Sends finishers to a €79/month membership | `sendUpsellEmail` | **Conflicts with the new pricing, pause it** |

## 2. Follow-up emails (free-kit leads who have not bought)

| # | When | Subject | Job | Main link |
|---|---|---|---|---|
| Kit | Immediately | Your [role] starter kit | Deliver the kit, one soft offer link | Prompt pack, template, worksheet, guides |
| 1 | Day 2 | Try one prompt on a real task today | Get them to use the kit on real work | Prompt pack |
| 2 | Day 4 | What a finished tool looks like | Show the proof and the 3-step method | Example tool (PM) or role landing page, then tool brief |
| 3 | Day 7 | Ready to build one? | The offer: €49 and €79, refund, no subscription | `/enroll?role=` |
| Cart | 2h to 3 days after checkout started | Your Torvi checkout is still open | Remove the common doubts | `/enroll?role=` |

Rules the sender follows: only leads created after the feature went live, never unsubscribed people, never buyers, one email per run per person, nothing sent more than 5 days late, every email has a signed unsubscribe link and one-click header. People who bought drop out automatically.

## 3. Upsell map (decisions for you)

Current state: after a certificate is issued, the code sends "Keep the momentum going" and points to **Torvi membership** (€79 a month, template library). The home page no longer sells membership, and the hub, terms and refund pages still mention it. So the upsell and the new pricing disagree, and someone who finishes a guide today would be offered a product the marketing doesn't describe.

Options, in the order I would try them:

| # | Upsell | Who and when | What it needs | My view |
|---|---|---|---|---|
| A | **Add support to Guides** (+€30, takes a €49 buyer to the €79 plan) | Guides buyers, offered on day 3 after purchase and in the hub | **Built.** One Stripe price (€30 one-time), set as `STRIPE_PRICE_SUPPORT_UPGRADE` | Best first upsell. They already trust you, and support is the thing people want when stuck. Refund: same 7 days, upgrade only (refund page updated). |
| B | **Second guide, one-time** (another role or tool) | After the certificate | A second guide track per role, a checkout price | Natural next step for finishers, no subscription needed. Needs content. |
| C | **Team licence** (3 to 5 seats) | Buyers whose email domain is a company, after they ship | A seat model and an invoice flow | Highest value per sale, but a bigger build. Test demand first with a "Want this for your team?" link. |
| D | **Membership, monthly** | Finishers | A real library of templates that grows | Don't launch until there is something that grows. A subscription with nothing new in it will churn and hurt refunds. |

Suggested sequence: A first (small build), then B or C based on who asks. Until a decision is made, **I would pause the certificate upsell email** so no one is sent to a membership page that isn't marketed.

## 4. Things to switch on before spending (checklist)

1. **Netlify env vars:** `CRON_SECRET` (any long random string), `SESSION_SECRET` (already used for auth), `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `NEXT_PUBLIC_APP_URL`, `STRIPE_PRICE_GUIDES`, `STRIPE_PRICE_GUIDES_SUPPORT`, **`STRIPE_PRICE_SUPPORT_UPGRADE`** (new: a €30 one-time price), and the live Stripe keys and webhook secret. The follow-up job is scheduled by `netlify/functions/nurture.mts` and needs `CRON_SECRET` to authenticate.
2. **Sending domain:** the default sender is `hello@placeholderllc.name.ng`. Check it is verified in Resend, has SPF and DKIM, and is a domain you want ads traffic to see.
3. **Stripe:** create the three prices (€49, €79, €30 upgrade), point the webhook at `/api/webhooks/stripe`, and run a purchase for each tier plus the upgrade. The key in `.env.local` is a **live** key, so use Stripe test mode with test keys (or a 100% promotion code on a live purchase) rather than real charges. Confirm the user ends as `billingStatus: paid` with the right `plan`, and that after the upgrade `plan` is `guides_support` and progress is unchanged.
4. **Existing stall check** (`/api/cron/check-stalls`) is not scheduled anywhere. That is fine for now, since there are no active learners. Schedule it when there are.
5. **OpenAI key** in `.env.local` returns 401. Nothing in production depends on it except regenerating kit content, which I did by hand.
6. **Preview the job without sending:** `POST /api/cron/nurture?dry=1` with the bearer secret returns who would be emailed and changes nothing.

## 5. What to measure

| Metric | Where |
|---|---|
| Ad click to landing page visit | Meta, GA |
| Landing visit to free-kit signup | `lp_view`, `lead` events |
| Signup to kit email opened and kit pages viewed | Resend, kit page views |
| Example tool used (PM) | `example_tool_used` event |
| Signup to checkout started, to paid | user `learningStatus`, `plan` |
| €49 vs €79 split | `plan` |
| Support upgrade rate after upsell A | when built |
| Unsubscribe rate per email | `marketing.unsubscribed` |

Decide the test budget after you see the first two ratios: landing visit to signup, and signup to paid.
