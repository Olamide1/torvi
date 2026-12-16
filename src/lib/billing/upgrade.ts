import { User } from "@/lib/db/models/User";
import { sendSupportUpgradeEmail } from "@/lib/email";

/**
 * Applies a paid "add support" upgrade to an existing Guides buyer.
 * Idempotent: Stripe can deliver the same event twice, and the second time nothing changes.
 * Only touches `plan`; it never resets learning progress or billing status.
 */
export async function applySupportUpgrade(email: string): Promise<{ updated: boolean }> {
  const user = await User.findOneAndUpdate(
    { email, billingStatus: "paid", plan: { $ne: "guides_support" } },
    { $set: { plan: "guides_support", "marketing.supportUpgradedAt": new Date() } },
    { new: true }
  );

  if (!user) {
    // Either already upgraded (a retry) or the payer is not a paid Guides user. The second case
    // means money was taken without an upgrade, so make it loud for a manual fix.
    const existing = await User.findOne({ email }).select("billingStatus plan").lean();
    if (existing?.plan !== "guides_support") {
      console.error("support upgrade paid but not applied, needs manual review:", email, existing?.billingStatus, existing?.plan);
    }
    return { updated: false };
  }

  if (!email.endsWith("@example.com")) {
    try {
      await sendSupportUpgradeEmail(email, user.fullName ?? "");
    } catch (e) {
      console.error("support upgrade email failed:", email, e); // never undo the upgrade over an email
    }
  }
  return { updated: true };
}
