import { verifySession } from "@/lib/auth/session";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/db/models/User";

/** Billing states that include access to the paid guides. Refunded, free and
 *  payment_issue accounts do not. */
const PAID_STATES = new Set(["paid", "membership_active"]);

export type AccessResult =
  | { ok: true; userId: string; isAdmin: boolean }
  | { ok: false; reason: "signed_out" | "not_paid" };

/** Is the current visitor signed in AND entitled to the paid guides?
 *  Admins always pass. Free-kit leads can sign in but are not entitled. */
export async function getPaidAccess(): Promise<AccessResult> {
  const session = await verifySession();
  if (!session) return { ok: false, reason: "signed_out" };
  if (session.isAdmin) return { ok: true, userId: session.userId, isAdmin: true };

  await connectDB();
  const user = await User.findById(session.userId).select("billingStatus").lean();
  if (!user || !PAID_STATES.has(String(user.billingStatus))) {
    return { ok: false, reason: "not_paid" };
  }
  return { ok: true, userId: session.userId, isAdmin: false };
}

/** For write routes that only the site owner should reach. */
export async function isAdminSession(): Promise<boolean> {
  const session = await verifySession();
  return !!session?.isAdmin;
}
