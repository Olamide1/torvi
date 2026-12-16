/** Self-serve purchase tiers. Prices live in Stripe; amounts here are display and analytics values only. */
export type Tier = "guides" | "guides_support";

export const TIERS: Record<Tier, { label: string; price: number; envKey: string }> = {
  guides: { label: "Guides", price: 49, envKey: "STRIPE_PRICE_GUIDES" },
  guides_support: { label: "Guides + support", price: 79, envKey: "STRIPE_PRICE_GUIDES_SUPPORT" },
};

export function parseTier(value: unknown): Tier {
  return value === "guides_support" ? "guides_support" : "guides";
}

/** Add-on for existing Guides buyers: moves them to Guides + support for the price difference. */
export const SUPPORT_UPGRADE = {
  price: TIERS.guides_support.price - TIERS.guides.price,
  envKey: "STRIPE_PRICE_SUPPORT_UPGRADE",
} as const;
