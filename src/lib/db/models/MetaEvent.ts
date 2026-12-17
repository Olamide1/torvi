import mongoose, { Schema } from "mongoose";

/**
 * One row per server-side Meta event we have sent, keyed (e.g. "Purchase:cs_live_…").
 * The unique key makes sending idempotent when Stripe retries a webhook.
 */
const MetaEventSchema = new Schema(
  { key: { type: String, required: true, unique: true }, createdAt: { type: Date, default: Date.now } },
  { versionKey: false }
);

export const MetaEvent = mongoose.models.MetaEvent || mongoose.model("MetaEvent", MetaEventSchema);
