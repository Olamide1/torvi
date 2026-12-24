# Keyword research for Torvi SEO (December 2026)

Built from free sources only. Read the limits before relying on any number.

## What this is, and is not

- **Not monthly search volume.** No free tool gives that. Google Keyword Planner does, but it needs a Google Ads account.
- **What we have:**
  1. Google Autocomplete: 3,283 real phrases people type, from 32 seed topics. Position 1 means steady demand.
  2. Google Trends: relative interest for 443 shortlisted phrases, all scored against the same anchor, "ai coding course" = 100. Trends is crude for rare phrases, so treat the numbers as tiers.
  3. Live results check (6 searches) to see who ranks, as a competition proxy.
- Full scored list: `marketing/keywords-scored.csv` (441 phrases, demand tiers A to E).

Demand tiers, relative to "ai coding course" = 100:
- A: 50 or more. B: 10 to 50. C: 1 to 10. D: under 1. E: no measurable interest in Trends.
- Tier E does not mean zero searches. It means too small for Trends to see. Those phrases can still convert, but they cannot carry a strategy.

## The three findings that change the plan

1. **"Vibe coding" demand is small and falling.** "vibe coding course" went from about 5 to 7 in spring 2026 to about 1 by December, on a 0 to 100 scale. Nearly every "ai / vibe coding course" phrase is at 4% to 33% of its 12-month average (some of that is holiday weeks). Building the whole acquisition plan on that phrase is risky.
2. **Operations demand is larger and steadier.** "ai tools for operations" runs several times above the coding-course phrases, with weekly values mostly between 12 and 27 (range 5 to 34) on the same scale. It had a one-week spike in the final week, so ignore the "rising 2 to 6 times" figures in the CSV. The baseline is the real signal.
3. **Most long phrases I targeted have no measurable demand.** Examples: "ai coding training for operations managers", "build an internal tool without engineers", "cursor vs claude code for beginners". They are fine as supporting pages, because they are specific and uncrowded. They are not traffic drivers.

## Best targets, by measured demand and fit

Commercial or purchase intent, with real demand:

- "ai tools for operations" (tier A), "best ai tools for operations" (B), "best ai for operations management" (B), "best ai tools for business operations" (B), "ai tools for operations management" (B).
  - Intent: comparing tools. Angle for Torvi: tools you buy versus a tool you build yourself.
  - Competition: vendor roundups. Medium.
- "ai coding courses", "ai coding programs", "best ai coding training", "ai coding classes" (B). "ai coding course price", "vibe coding cost" (B).
  - Intent: buying a course. The price phrases are the most purchase-ready.
  - Competition: Hostinger affiliate lists, Udemy, Coursera, university pages. High for "best" phrases. Medium for price phrases.
  - Caution: demand is falling.
- "ai tools for consultants" (B), "best ai tools for consultants" (C).
  - Competition: listicles. Medium.
- "ai app builder for business" (B), "best ai app builder for business" (B).
  - Intent: choosing a way to get a tool built. Strong fit for an honest "builder versus learning to build" page.
- "best ai for product managers" (B), "best ai tools for product managers" (C).
  - Smaller than operations. Competition: high (Udemy, Coursera, Pendo, Product School, vendor blogs).
- "best ai for chief of staff" (B).
  - Niche, but it matches the operations audience.

Skip or deprioritise:

- "ai meeting notes" (very large, but falling and dominated by note-taker products), "ai tools for business" (too broad).
- "is vibe coding safe for business": informational, and the top results are strong publishers (ITPro, The New Stack, Splunk, Adobe). Keep the page for trust, not for traffic.
- "retool alternative" phrases: small (tier C or D). Vendor-dominated.

## Competition read (6 live searches)

- "best vibe coding course for beginners": mostly Hostinger listicles that look like affiliate content (many country copies), Udemy, Coursera, Website Builder Expert. Hard.
- "best ai courses for operations managers": mostly one small site (Complete AI Training) with many near-duplicate posts, plus Emeritus, Udemy, Coursera. Beatable with one genuinely good page.
- "best internal tool builder": Zapier and Hostinger. Hard.
- "ai for product managers course": Udemy, Coursera, Pendo, Mind the Product, Pluralsight, UCLA. Hard.
- "vibe coding course price": Hostinger, Website Builder Expert and several university pages, with prices from free to about $2,300. Moderate, and a clear price comparison is missing.
- "is vibe coding safe for business": security publishers. Hard.

## Recommended changes (not yet made)

1. Retarget existing pages to measured phrases. Examples: the operations page to "ai tools for operations" and "best ai tools for operations management"; the consultant page to "ai tools for consultants"; `ai-coding-course-online` to "ai coding courses / programs / training".
2. New pages with measured demand:
   - "Best AI tools for operations managers: buy or build" (operations cluster).
   - "Vibe coding course cost: free to $2,300 compared" (price phrases, with Torvi at €49).
   - "Best AI app builders for business, and when to build your own" (app-builder phrases).
   - "Best AI tools for consultants, and the ones you can build".
3. Keep the current long-tail pages. They are cheap to hold and convert well for people who find them.
4. Do not expect the vibe-coding course pages to bring volume. Treat them as conversion pages for ad and email traffic.

## To get real numbers

- Google Keyword Planner (free with a Google Ads account, no spend needed) gives monthly volume ranges and competition. Tell me if you have an account and are signed in on Chrome, and I can read it with you watching.
- Google Search Console, once the site has some traffic, shows real impressions per page. That beats any estimate.

## How this was made (so it can be repeated)

- Autocomplete: `suggestqueries.google.com`, 992 requests across 32 seeds (letters a to z, plus "best", "how to", "course", "for").
- Trends: unofficial endpoints, 5 phrases per request, with "ai coding course" in every batch as the anchor. Relative values are quantised and noisy below about 1% of the anchor.
- The scripts were run from a scratchpad and are not in the repo.
