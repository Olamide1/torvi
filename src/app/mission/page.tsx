import { redirect } from "next/navigation";
import { getPaidAccess } from "@/lib/auth/access";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { MissionClient } from "./MissionClient";

export const metadata = { title: "You are in — Torvi" };

export default async function MissionPage() {
  const access = await getPaidAccess();
  if (!access.ok) redirect(access.reason === "signed_out" ? "/login?next=/mission" : "/enroll");

  return (
    <>
      <AppNavbar />
      <main className="bg-[#F7F6F3] min-h-screen">
        <MissionClient />
      </main>
    </>
  );
}
