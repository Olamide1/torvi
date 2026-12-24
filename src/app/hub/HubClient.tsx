"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { trackEvent } from "@/lib/analytics";
import { getGuides, getResources, type Guide, type DBResource } from "@/lib/api/client";
import { ResourceSearch } from "@/components/hub/ResourceSearch";
import { CommunityShortcuts } from "@/components/hub/CommunityShortcuts";
import { ArchetypeSelector } from "@/components/mission/ArchetypeSelector";
import type { Resource } from "@/lib/types/curriculum";

// Map a seeded track name to the roleSlug stored on Resource documents
function trackNameToRoleSlug(trackName: string | null): string | undefined {
  if (!trackName) return undefined;
  const map: Record<string, string> = {
    "Product / PM": "product-manager",
    "Ops / Workflow": "ops-leader",
    "Consultant / Client Tooling": "consultant",
  };
  return map[trackName] ?? undefined;
}

export function HubClient() {
  const { user, status, reload } = useCurrentUser();
  const router = useRouter();
  const [guides, setGuides] = useState<Guide[] | null>(null);
  const [guidesError, setGuidesError] = useState(false);
  const [dbResources, setDbResources] = useState<DBResource[]>([]);
  const [upgradeLoading, setUpgradeLoading] = useState(false);
  const [upgradeError, setUpgradeError] = useState<string | null>(null);
  const [justUpgraded, setJustUpgraded] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("upgraded") === "support") setJustUpgraded(true);
  }, []);

  async function handleSupportUpgrade() {
    setUpgradeLoading(true);
    setUpgradeError(null);
    trackEvent("support_upgrade_clicked", { location: "hub" });
    try {
      const res = await fetch("/api/checkout/upgrade", { method: "POST" });
      const data = await res.json();
      if (data.url) router.push(data.url);
      else setUpgradeError(data.error ?? "Something went wrong. Try again.");
    } catch {
      setUpgradeError("Something went wrong. Try again.");
    } finally {
      setUpgradeLoading(false);
    }
  }

  const trackId =
    user?.trackId && typeof user.trackId === "object" && "_id" in user.trackId
      ? (user.trackId as { _id: string })._id
      : typeof user?.trackId === "string"
      ? user.trackId
      : undefined;

  const trackLabel =
    user?.trackId && typeof user.trackId === "object" && "name" in user.trackId
      ? (user.trackId as { name: string }).name
      : null;

  const roleSlug = trackNameToRoleSlug(trackLabel);

  const archetypeId =
    user?.archetypeId && typeof user.archetypeId === "object" && "_id" in user.archetypeId
      ? (user.archetypeId as { _id: string })._id
      : typeof user?.archetypeId === "string"
      ? user.archetypeId
      : undefined;

  useEffect(() => {
    if (!user) return;
    getResources(roleSlug).then(setDbResources).catch(() => {});
    if (!trackId) {
      setGuides([]);
      return;
    }
    setGuidesError(false);
    getGuides({ trackId, archetypeId })
      .then((g) => setGuides([...g].sort((a, b) => a.weekId - b.weekId)))
      .catch(() => {
        setGuides([]);
        setGuidesError(true);
      });
  }, [user, trackId, archetypeId, roleSlug]);

  const resources: Resource[] = dbResources.map((r) => ({
    id: r.slug,
    title: r.title,
    type: r.type === "prompt_pack" ? "template" : (r.type as Resource["type"]),
    tags: [r.type, r.roleSlug ?? "universal"].filter(Boolean),
    url: `/kit/${r.slug}`,
  }));

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-[#78716C]">
        Loading your guides…
      </div>
    );
  }

  const firstName = user?.fullName?.trim().split(/\s+/)[0] ?? "";

  return (
    <>
      {justUpgraded && (
        <div className="bg-[#F0FDF4] border-b border-[#BBF7D0]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-3">
            <p className="text-sm text-[#15803D]">
              <span className="font-semibold">Support added.</span> Email us through the contact page any time and we&apos;ll reply within 2 working days.
            </p>
          </div>
        </div>
      )}
      {!justUpgraded && user?.billingStatus === "paid" && user?.plan === "guides" && (
        <div className="bg-[#FFFBEB] border-b border-[#FDE68A]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-3 flex items-center justify-between gap-4">
            <p className="text-sm text-[#92400E]">
              <span className="font-semibold">Want a person to ask?</span> Add email support (reply within 2 working days) and peer matching for €30. 7-day refund.
              {upgradeError && <span className="block text-xs text-red-600 mt-1">{upgradeError}</span>}
            </p>
            <button
              onClick={handleSupportUpgrade}
              disabled={upgradeLoading}
              className="shrink-0 inline-flex items-center h-8 px-4 text-xs font-semibold rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors disabled:opacity-60"
            >
              {upgradeLoading ? "Loading…" : "Add support · €30"}
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8">
        <div className="mb-6">
          <h1 className="font-display text-3xl text-[#1C1917] tracking-[-0.01em]">
            {firstName ? `${firstName}, here are your guides` : "Your guides"}
          </h1>
          <p className="mt-1.5 text-sm text-[#78716C] max-w-2xl">
            {trackLabel ? `${trackLabel}. ` : ""}Five steps, from a one-page brief to a tool you have shipped. Work through them in order, at your own pace.
          </p>
        </div>

        {user && trackId && !archetypeId && (
          <div className="mb-6">
            <ArchetypeSelector userId={user._id} trackId={trackId} onSelected={reload} />
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          <div>
            {guides === null ? (
              <p className="text-sm text-[#78716C] py-8">Loading your guides…</p>
            ) : guides.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E7E5E4] p-6">
                {guidesError ? (
                  <p className="text-sm text-[#1C1917]">
                    We couldn&apos;t load your guides. Refresh the page, and if it keeps happening,{" "}
                    <Link href="/contact" className="text-[#1D4ED8] underline">contact us</Link>.
                  </p>
                ) : !trackId ? (
                  <p className="text-sm text-[#1C1917]">
                    We don&apos;t have your role yet.{" "}
                    <Link href="/mission" className="text-[#1D4ED8] underline">Choose it here</Link> to see your guides.
                  </p>
                ) : (
                  <p className="text-sm text-[#1C1917]">
                    Your guides aren&apos;t showing yet. Please{" "}
                    <Link href="/contact" className="text-[#1D4ED8] underline">contact us</Link> and we&apos;ll sort it out.
                  </p>
                )}
              </div>
            ) : (
              <ol className="space-y-3">
                {guides.map((g, i) => (
                  <li key={g._id}>
                    <Link
                      href={`/hub/guide/${g.slug}`}
                      onClick={() => trackEvent("guide_opened", { label: g.title, href: `/hub/guide/${g.slug}`, step: g.weekId + 1 })}
                      className="group flex gap-4 bg-white rounded-xl border border-[#E7E5E4] p-5 hover:border-[#1D4ED8] transition-colors"
                    >
                      <span className="shrink-0 w-8 h-8 rounded-full bg-[#EFF6FF] text-[#1D4ED8] text-sm font-semibold flex items-center justify-center">
                        {g.weekId + 1}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-[#1C1917] group-hover:text-[#1D4ED8] transition-colors">{g.title}</span>
                          {i === 0 && (
                            <span className="text-[10px] font-semibold uppercase tracking-[0.06em] bg-[#EFF6FF] text-[#1D4ED8] px-2 py-0.5 rounded-sm">Start here</span>
                          )}
                        </span>
                        <span className="block text-sm text-[#57534E] mt-1 leading-relaxed">{g.purpose}</span>
                        <span className="block text-xs text-[#78716C] mt-2">
                          <span className="font-semibold text-[#1C1917]">You finish with:</span> {g.expectedOutput}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-[#78716C] mt-2">
                          <Clock size={12} /> About {g.estimatedTimeMinutes} min
                        </span>
                      </span>
                      <ArrowRight size={16} className="shrink-0 self-center text-[#D6D3D1] group-hover:text-[#1D4ED8] transition-colors" />
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="space-y-5">
            {resources.length > 0 && <ResourceSearch resources={resources} />}
            <CommunityShortcuts />
          </div>
        </div>
      </div>
    </>
  );
}
