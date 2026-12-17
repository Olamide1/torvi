"use client";

import { useState } from "react";
import { createUser, storeUserId } from "@/lib/api/client";
import { trackConversion, trackEvent } from "@/lib/analytics";
import { newEventId, trackMetaEvent } from "@/lib/meta-pixel";

interface Props {
  roleLabel: string;
  quizRole: string;
  /** "hero": bare form for above the fold. "card": the boxed version used lower on the page. */
  variant?: "hero" | "card";
  location?: string;
}

export function RoleCapture({ roleLabel, quizRole, variant = "card", location = "lp" }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    const eventId = newEventId();
    try {
      const user = await createUser({
        email,
        learningStatus: "lead",
        roleLabel,
        quizRole,
        eventId,
      });
      storeUserId(user._id);
      trackMetaEvent("Lead", { content_name: "Role kit", role: quizRole }, eventId);
      trackConversion("lead", { role: quizRole });
      trackEvent("lp_lead_submitted", { role: quizRole, location });
      trackConversion("complete_registration", { role: quizRole });
      setStatus("done");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      // Duplicate email — treat as success, they'll get the email
      if (msg.includes("11000") || msg.toLowerCase().includes("duplicate")) {
        setStatus("done");
      } else {
        setStatus("error");
      }
    }
  }

  if (status === "done") {
    return (
      <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg p-6">
        <p className="font-semibold text-[#15803D] mb-1">Kit sent. Check your inbox.</p>
        <p className="text-sm text-[#166534] leading-[1.7]">
          Your {roleLabel} prompt pack, tool brief template and first-build worksheet are on their way
          (check spam or promotions if you don&apos;t see them in a few minutes).
        </p>
        <p className="text-sm text-[#166534] leading-[1.7] mt-3">
          Next step: fill in the tool brief for one real problem from your week. If it feels doable, the Torvi guides walk you through building it, step by step.
        </p>
        <a
          href="#pricing"
          onClick={() => trackEvent("lp_cta_click", { location: `${location}_after_kit`, role: quizRole })}
          className="mt-4 inline-flex items-center justify-center h-11 px-5 text-sm font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors"
        >
          See the guides — from €49 →
        </a>
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <div>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email"
          required
          className="sm:flex-1 h-11 px-3 text-sm rounded border border-[#E7E5E4] bg-white text-[#1C1917] placeholder-[#A8A29E] outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-11 px-5 text-sm font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors disabled:opacity-60 whitespace-nowrap"
        >
          {status === "loading" ? "Sending…" : "Send me the free kit"}
        </button>
        </form>
        {status === "error" && (
          <p className="text-xs text-red-600 mt-2">Something went wrong. Try again.</p>
        )}
        <p className="text-xs text-[#78716C] mt-2">Free. No card required. We&apos;ll also send a few short emails about building with Claude. Unsubscribe any time.</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E7E5E4] rounded-lg p-6 sm:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-3">
        FREE · NO CARD REQUIRED
      </p>
      <p className="font-semibold text-[#1C1917] text-lg mb-1">
        Get the free {roleLabel} starter kit
      </p>
      <p className="text-sm text-[#78716C] leading-[1.7] mb-5">
        Role-specific prompt pack, tool brief template, and a first-build worksheet. Sent to your inbox immediately.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email"
          required
          className="sm:flex-1 h-11 px-3 text-sm rounded border border-[#E7E5E4] bg-white text-[#1C1917] placeholder-[#A8A29E] outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-11 px-5 text-sm font-medium rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors disabled:opacity-60 whitespace-nowrap"
        >
          {status === "loading" ? "Sending…" : "Send me the free kit"}
        </button>
      </form>
      {status === "error" && (
        <p className="text-xs text-red-600 mt-2">Something went wrong. Try again.</p>
      )}
      <p className="text-xs text-[#78716C] mt-3">We&apos;ll also send a few short emails about building with Claude. Unsubscribe any time.</p>
    </div>
  );
}
