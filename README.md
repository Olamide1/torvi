This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Meta Pixel and Conversions API

Browser pixel (consent-gated) plus server-side events for Lead and Purchase, deduplicated by event id.

Env vars: `NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN` (server only), `META_TEST_EVENT_CODE` (optional).

- Pixel loads only after the visitor clicks **Accept** on the cookie banner (cookie `torvi_consent`). Declining loads nothing in the browser; server-side Lead and Purchase are still sent, without `fbp`/`fbc`.
- Browser events: `PageView` (first load and every route change), `ViewContent` (pricing scrolled into view, once per session), `Lead` (kit form saved), `InitiateCheckout` (plan button), custom `SampleGuideOpened`.
- Server events: `Lead` (`/api/users`, same event id as the browser) and `Purchase` (Stripe webhook `checkout.session.completed` only, once per session id via the `metaevents` collection). Purchase is never sent from the browser.
- Code: `src/lib/meta-pixel.ts` (browser), `src/lib/meta-capi.ts` (server), `src/lib/consent.ts`, `src/components/MetaPixel.tsx`, `CookieBanner.tsx`.

### How to test

1. Set `META_TEST_EVENT_CODE` (Events Manager > Torvi Pixel > Test events shows the code) and `META_CAPI_ACCESS_TOKEN`, then restart the server. Remove the test code before real traffic.
2. Open the site in a fresh window and click **Accept** on the banner.
3. Scroll to Pricing, submit the role kit form with an email, click a plan button, then finish a Stripe **test-mode** purchase (use test keys and a test webhook secret, never live keys).
4. In Events Manager > Torvi Pixel > Test events check for `PageView`, `ViewContent`, `Lead`, `InitiateCheckout` and `Purchase`.
5. `Lead` should show as "Browser and Server" (deduplicated, counted once). `Purchase` shows as "Server". Repeating the webhook for the same session sends nothing.
6. Click **Decline** instead (clear the `torvi_consent` cookie first): no browser events, and server events arrive without `fbp`/`fbc`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Early-buyer bonus

Buyers before **31 January 2027, 23:59 Lisbon time** get a seat at a live group Q&A on **4 February 2027, 18:00 Lisbon time**.
The dates and copy live in `src/lib/bonus.ts`. The session link is **not** in the code: set `BONUS_SESSION_URL` in the
environment (Netlify, production). While it is empty, the success page and the welcome email say "We'll email you the link".
After the deadline the bonus disappears by itself from the pricing section, new welcome emails and the follow-up emails,
and the success page only shows it to people whose purchase was before the deadline.
