# Getting real reviews (friends and early users)

Rule: only publish words people actually wrote, with their OK. Never write a
quote for someone, even a friend. Real, specific, slightly imperfect quotes
convert better than polished ones, and fake ones risk refunds and ad-account
trouble.

## What to ask them to do (10 minutes, free)
1. Open the free role kit: torvilearning.online/quiz (90 seconds).
2. Try one prompt from the kit on a REAL task from their own work.
3. Optional: play with the example tool at torvilearning.online/examples/project-intake

## Message to send (edit to sound like you)

> Hey, I'm launching Torvi: step-by-step guides that help non-technical people
> (product, ops, consulting) build a working internal tool with Claude, no
> coding. Would you try the free kit for 10 minutes and tell me honestly what
> you think? Pick one prompt, run it on something real from your work, then
> answer these three:
>
> 1. What did you try it on, and what happened?
> 2. What was the most useful or surprising part?
> 3. What was confusing, or what would stop you buying the guides (€49)?
>
> Blunt is better than nice. If you're happy for me to quote you on the site,
> tell me how to show your name and role (e.g. "Sam K., ops lead"), or say
> "anonymous" and I'll use only your role. If you'd rather I didn't quote you,
> that's fine, I still want the feedback.

## Which answers become reviews
- Q1 + Q2 answers are the usable quotes (specific beats glowing).
- Q3 answers are the most valuable of all: they tell you what to fix on the page.
- A friend who says "great!" with no detail is not a useful review. Ask "great at what?"

## Adding one to the site
Edit src/lib/testimonials.ts, add an entry with their exact words, name, role,
what they tried, and `permission: true`. The section appears automatically once
there is at least one. Aim for 3 before sending paid traffic.

## Better than friends
Once someone has paid and finished a guide, ask the same three questions. A
quote from a stranger who paid is worth several from friends.

---
# Founder section: what I need from you
Edit `src/lib/founder.ts` (or send me the answers and I'll add them). Real facts only.
1. Name as you want it shown, and your role (e.g. "Founder, Torvi").
2. A square photo, at least 400x400, saved in /public (e.g. /public/founder.jpg). A real, friendly photo beats a logo.
3. Two to four short paragraphs, in your own voice:
   - What is one thing you built with AI, and what did it replace or save?
   - Why did you make these guides?
   - Who are they for, and who are they not for?
4. Optional: two or three short proof facts, e.g. "Built a lead-routing tool in an afternoon".
Until this is filled in, the page shows only the team line from the About page.
