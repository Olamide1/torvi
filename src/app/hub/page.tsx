import { redirect } from "next/navigation";
import { getPaidAccess } from "@/lib/auth/access";
import { AppNavbar } from "@/components/layout/AppNavbar";
import { HubClient } from "./HubClient";

export const metadata = { title: "Hub — Torvi" };

export default async function HubPage() {
  const access = await getPaidAccess();
  if (!access.ok) redirect(access.reason === "signed_out" ? "/login?next=/hub" : "/enroll");

  return (
    <>
      <AppNavbar />
      <main className="bg-[#F7F6F3] min-h-screen">
        <HubClient />
      </main>
    </>
  );
}
