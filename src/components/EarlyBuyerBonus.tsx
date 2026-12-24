"use client";

import { useSyncExternalStore } from "react";
import { BONUS_COPY, isBonusOpen } from "@/lib/bonus";

const subscribe = () => () => {};

/**
 * Pricing-section note. Checks the visitor's clock after the page loads, so the block disappears by
 * itself after the deadline even on a statically generated page. Renders nothing during server render.
 */
export function EarlyBuyerBonus() {
  const open = useSyncExternalStore(subscribe, () => isBonusOpen(), () => false);
  if (!open) return null;
  return (
    <p className="text-xs text-[#44403C] leading-[1.55] bg-[#FFFBEB] border border-[#FDE68A] rounded px-3 py-2 mb-5">
      <span className="font-semibold text-[#1C1917]">Early-buyer bonus:</span> {BONUS_COPY.pricing}
    </p>
  );
}
