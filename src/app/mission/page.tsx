import { redirect } from "next/navigation";
import { getPaidAccess } from "@/lib/auth/access";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { MissionClient } from "./MissionClient";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/db/models/User";
import { bonusSessionUrl, isBonusOpen, isBonusSessionUpcoming } from "@/lib/bonus";

export const metadata = { title: "You are in — Torvi" };

export default async function MissionPage() {
  const access = await getPaidAccess();
  if (!access.ok) redirect(access.reason === "signed_out" ? "/login?next=/mission" : "/enroll");

  // Early-buyer bonus: shown only to people who bought before the deadline (purchase time, not today).
  // paidAt is set by the Stripe webhook; if this page loads first, the purchase is happening now.
  await connectDB();
  const buyer = await User.findById(access.userId).select("marketing.paidAt").lean();
  const paidAt = buyer?.marketing?.paidAt ?? new Date();
  const bonus = isBonusOpen(paidAt) && isBonusSessionUpcoming() ? { url: bonusSessionUrl() } : null;

  return (
    <>
      <AppNavbar />
      <main className="bg-[#F7F6F3] min-h-screen">
        <MissionClient bonus={bonus} />
      </main>
    </>
  );
}
