"use client";

import { useEffect, useState } from "react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { SetupChecklist } from "@/components/mission/SetupChecklist";
import { ArchetypeSelector, ArchetypeConfirmed } from "@/components/mission/ArchetypeSelector";
import { getGuides, type Guide } from "@/lib/api/client";
import { trackEvent } from "@/lib/analytics";
import Link from "next/link";


export function MissionClient({ bonus }: { bonus: { url: string } | null }) {
  const { user, status, reload } = useCurrentUser();
  const [week0Guide, setWeek0Guide] = useState<Guide | null>(null);

  const displayName = user?.fullName ?? "there";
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
  const archetypeId =
    user?.archetypeId && typeof user.archetypeId === "object" && "_id" in user.archetypeId
      ? (user.archetypeId as { _id: string })._id
      : typeof user?.archetypeId === "string"
      ? user.archetypeId
      : undefined;
  const archetypeName =
    user?.archetypeId && typeof user.archetypeId === "object" && "name" in user.archetypeId
      ? (user.archetypeId as { name: string }).name
      : null;

  useEffect(() => {
    if (!trackId) return;
    getGuides({ weekId: 0, trackId, archetypeId }).then((guides) => setWeek0Guide(guides[0] ?? null)).catch(() => {});
  }, [trackId, archetypeId]);

  useEffect(() => {
    if (status === "authenticated" && user) {
      trackEvent("purchase_complete", { track: trackLabel ?? undefined });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-[#78716C]">
        Loading…
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-10 py-12 space-y-8">

      {/* Header */}
      <div>
        <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.06em] bg-[#F0FDF4] text-[#15803D] px-2 py-0.5 rounded-sm mb-4">
          Enrolled
        </span>
        <h1 className="text-[2.25rem] font-semibold text-[#1C1917] tracking-[-0.03em] leading-[1.15] mb-3">
          {user?.fullName ? `You are in, ${user.fullName.trim().split(/\s+/)[0]}.` : "You are in."}
        </h1>
        <p className="text-[#78716C] leading-[1.75]">
          {trackLabel ? (
            <>You are on the <strong className="text-[#1C1917]">{trackLabel}</strong> track.</>
          ) : (
            "Your role is not set yet."
          )}{" "}
          Access starts immediately. Complete the setup below and begin Step 1.
        </p>
      </div>

      {/* Early-buyer bonus: only passed in for purchases made before the deadline (see lib/bonus.ts) */}
      {bonus && (
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-lg p-6">
          <p className="text-[11px] font-semibold text-[#92400E] uppercase tracking-[0.1em] mb-2">EARLY-BUYER BONUS</p>
          <p className="font-semibold text-[#1C1917] mb-1">Live group Q&amp;A</p>
          <p className="text-sm text-[#1C1917] mb-2">Thursday 4 February 2027 · 18:00 Lisbon time · 60 minutes, online</p>
          <p className="text-sm text-[#57534E] leading-[1.7] mb-4">
            Bring the problem you&apos;re stuck on with your build and we&apos;ll work through it together. The recording is sent to everyone who registers.
          </p>
          {bonus.url ? (
            <a
              href={bonus.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center h-10 px-5 text-sm font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors"
            >
              Save your seat
            </a>
          ) : (
            <p className="text-sm font-medium text-[#92400E]">We&apos;ll email you the link</p>
          )}
        </div>
      )}

      {/* Archetype selection — tailors every guide from here on */}
      {user && trackId && (
        archetypeName ? (
          <ArchetypeConfirmed archetypeName={archetypeName} />
        ) : (
          <ArchetypeSelector userId={user._id} trackId={trackId} onSelected={reload} />
        )
      )}

      {/* Two columns: status + first task */}
      <div className="grid sm:grid-cols-2 gap-6">
        {/* Left: run state */}
        <div className="bg-white rounded-lg border border-[#E7E5E4] p-6">
          <p className="text-[11px] font-semibold text-[#78716C] uppercase tracking-[0.1em] mb-4">STATUS</p>
          <div className="text-[3rem] font-semibold text-[#1C1917] tracking-[-0.04em] leading-none mb-1">
            Step 1
          </div>
          <p className="text-sm text-[#78716C] mb-4">Define your problem and write your tool brief</p>
          <hr className="border-[#E7E5E4] mb-4" />
          <p className="text-xs text-[#78716C]">Access is live. Start now.</p>
        </div>

        {/* Right: first action */}
        <div className="bg-white rounded-lg border border-[#E7E5E4] p-6" style={{ borderLeft: "3px solid #1D4ED8" }}>
          <p className="text-[11px] font-semibold text-[#1D4ED8] uppercase tracking-[0.1em] mb-3">STEP 1 · FIRST TASK</p>
          <p className="font-semibold text-[#1C1917] mb-2">
            {week0Guide?.title ?? "Write your one-page tool brief"}
          </p>
          <p className="text-sm text-[#78716C] leading-[1.75]">
            {week0Guide?.purpose ?? "Define your problem, scope, and first build step."} You will have a clear build plan by the end of Step 1.
          </p>
          <p className="text-xs text-[#78716C] mt-3">
            Deliverable: {week0Guide?.expectedOutput ?? "One-page tool brief"}
          </p>
        </div>
      </div>

      {/* Setup checklist */}
      <SetupChecklist />

      {/* Help */}
      <div className="bg-white rounded-lg border border-[#E7E5E4] p-6">
        <p className="text-[11px] font-semibold text-[#78716C] uppercase tracking-[0.1em] mb-4">STUCK?</p>
        <p className="text-sm text-[#78716C] mb-4">Ask the AI coach in your hub any time. If you need a person, send us a note.</p>
        <Link
          href="/contact"
          className="text-sm font-medium text-[#1D4ED8] hover:text-[#1e40af] transition-colors"
        >
          Contact us &#8594;
        </Link>
      </div>

      {/* Go to hub */}
      <div className="flex flex-col gap-3">
        <Link
          href="/hub"
          className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors tracking-[-0.01em] min-h-[44px]"
        >
          Go to your hub
        </Link>
        <p className="text-xs text-[#78716C]">
          Step 1 is unlocked now. Step 2 unlocks when you submit your tool brief.
        </p>
      </div>
    </div>
  );
}
