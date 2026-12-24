/**
 * Follow-up emails for people who took the free kit and have not bought.
 *
 *   step 1: day 1  use the kit on a real task
 *   step 2: day 3  what a finished tool looks like (with a soft link to the guides)
 *   step 3: day 5  the guides offer
 *   step 4: day 8  last note: the usual hesitations, then the offer again
 *   plus two reminders for abandoned checkouts (first at 2h to 72h, second about a day later)
 *   plus one "add support, €30" offer to Guides buyers 3 to 30 days after they paid
 *
 * Safe by design: only leads created after launch (marketing.nurtureStartAt), never unsubscribed
 * users, never buyers, one email per person per run, and nothing is sent late (>5 days overdue).
 * Run with dry = true to see who would be emailed without sending or changing anything.
 */
import { User } from "@/lib/db/models/User";
import { sendNurtureEmail, sendAbandonEmail, sendSupportOfferEmail } from "@/lib/email/nurture";

const DAY = 24 * 60 * 60 * 1000;
const DUE_DAYS = [1, 3, 5, 8]; // index = steps already sent
const MAX_LATE_DAYS = 5;
const MAX_PER_RUN = 100;

export interface NurtureResult {
  dry: boolean;
  nurture: { email: string; step: number }[];
  abandoned: string[];
  abandonedSecond: string[];
  upgradeOffers: string[];
  errors: number;
}

export async function runNurture(dry = false): Promise<NurtureResult> {
  const now = Date.now();
  const result: NurtureResult = { dry, nurture: [], abandoned: [], abandonedSecond: [], upgradeOffers: [], errors: 0 };

  // 1) kit follow-ups
  const leads = await User.find({
    learningStatus: "lead",
    billingStatus: "free",
    "marketing.unsubscribed": { $ne: true },
    "marketing.nurtureStartAt": { $exists: true },
    "marketing.nurtureStep": { $lt: 4 },
    email: { $not: /@example\.com$/i },
  })
    .select("email quizRole marketing")
    .limit(500)
    .lean();

  for (const u of leads) {
    if (result.nurture.length >= MAX_PER_RUN) break;
    const step = u.marketing?.nurtureStep ?? 0;
    const start = u.marketing?.nurtureStartAt?.getTime();
    if (!start || step > 3) continue;
    const age = (now - start) / DAY;
    if (age < DUE_DAYS[step] || age > DUE_DAYS[step] + MAX_LATE_DAYS) continue;
    const last = u.marketing?.nurtureSentAt?.getTime();
    if (last && now - last < DAY) continue;

    result.nurture.push({ email: u.email, step: step + 1 });
    if (dry) continue;

    // Claim the step first so overlapping runs cannot double-send.
    const claimed = await User.findOneAndUpdate(
      { _id: u._id, "marketing.nurtureStep": step, "marketing.unsubscribed": { $ne: true } },
      { $set: { "marketing.nurtureStep": step + 1, "marketing.nurtureSentAt": new Date() } }
    );
    if (!claimed) continue;
    try {
      await sendNurtureEmail((step + 1) as 1 | 2 | 3 | 4, { email: u.email, quizRole: u.quizRole });
    } catch (e) {
      result.errors++;
      console.error("nurture: send failed", step + 1, e);
      await User.updateOne({ _id: u._id }, { $set: { "marketing.nurtureStep": step }, $unset: { "marketing.nurtureSentAt": "" } });
    }
  }

  // 2) abandoned checkout, once per person
  const abandoned = await User.find({
    learningStatus: "checkout_started",
    billingStatus: "free",
    "marketing.unsubscribed": { $ne: true },
    "marketing.abandonSentAt": { $exists: false },
    updatedAt: { $lt: new Date(now - 2 * 60 * 60 * 1000), $gt: new Date(now - 3 * DAY) },
    email: { $not: /@example\.com$/i },
  })
    .select("email quizRole")
    .limit(MAX_PER_RUN)
    .lean();

  for (const u of abandoned) {
    result.abandoned.push(u.email);
    if (dry) continue;
    const claimed = await User.findOneAndUpdate(
      { _id: u._id, "marketing.abandonSentAt": { $exists: false } },
      { $set: { "marketing.abandonSentAt": new Date() } }
    );
    if (!claimed) continue;
    try {
      await sendAbandonEmail({ email: u.email, quizRole: u.quizRole });
    } catch (e) {
      result.errors++;
      console.error("nurture: abandon send failed", e);
      await User.updateOne({ _id: u._id }, { $unset: { "marketing.abandonSentAt": "" } });
    }
  }

  // 2b) second checkout reminder, about a day after the first, for people still not bought
  const abandonedAgain = await User.find({
    learningStatus: "checkout_started",
    billingStatus: "free",
    "marketing.unsubscribed": { $ne: true },
    "marketing.abandonSecondSentAt": { $exists: false },
    "marketing.abandonSentAt": { $lt: new Date(now - 22 * 60 * 60 * 1000), $gt: new Date(now - 3 * DAY) },
    email: { $not: /@example\.com$/i },
  })
    .select("email quizRole")
    .limit(MAX_PER_RUN)
    .lean();

  for (const u of abandonedAgain) {
    result.abandonedSecond.push(u.email);
    if (dry) continue;
    const claimed = await User.findOneAndUpdate(
      { _id: u._id, "marketing.abandonSecondSentAt": { $exists: false }, billingStatus: "free" },
      { $set: { "marketing.abandonSecondSentAt": new Date() } }
    );
    if (!claimed) continue;
    try {
      await sendAbandonEmail({ email: u.email, quizRole: u.quizRole }, 2);
    } catch (e) {
      result.errors++;
      console.error("nurture: second abandon send failed", e);
      await User.updateOne({ _id: u._id }, { $unset: { "marketing.abandonSecondSentAt": "" } });
    }
  }

  // 3) support upgrade offer to Guides buyers, once, 3 to 30 days after payment
  const buyers = await User.find({
    billingStatus: "paid",
    plan: "guides",
    "marketing.unsubscribed": { $ne: true },
    "marketing.upgradeOfferSentAt": { $exists: false },
    "marketing.paidAt": { $lte: new Date(now - 3 * DAY), $gte: new Date(now - 30 * DAY) },
    email: { $not: /@example\.com$/i },
  })
    .select("email fullName")
    .limit(MAX_PER_RUN)
    .lean();

  for (const u of buyers) {
    result.upgradeOffers.push(u.email);
    if (dry) continue;
    const claimed = await User.findOneAndUpdate(
      { _id: u._id, plan: "guides", "marketing.upgradeOfferSentAt": { $exists: false } },
      { $set: { "marketing.upgradeOfferSentAt": new Date() } }
    );
    if (!claimed) continue;
    try {
      await sendSupportOfferEmail({ email: u.email, name: u.fullName ?? "" });
    } catch (e) {
      result.errors++;
      console.error("nurture: upgrade offer send failed", e);
      await User.updateOne({ _id: u._id }, { $unset: { "marketing.upgradeOfferSentAt": "" } });
    }
  }

  return result;
}
