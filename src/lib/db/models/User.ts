import mongoose, { Schema, Document, Model } from "mongoose";

export type BillingStatus = "free" | "paid" | "payment_issue" | "refunded" | "membership_active";
export type LearningStatus =
  | "lead" | "checkout_started" | "paid" | "enrolled"
  | "onboarding_started" | "onboarding_completed"
  | "week_0_started" | "week_0_completed"
  | "active_week_1" | "active_week_2" | "active_week_3" | "active_week_4"
  | "stalled" | "ai_support_active" | "needs_review" | "assessment_submitted"
  | "passed" | "certified" | "upsell_eligible" | "member_active" | "churned";
export type SlackStatus = "not_invited" | "invite_sent" | "joined" | "error";
export type CertificateStatus = "not_issued" | "issued" | "revoked";
export type UpsellStatus = "not_eligible" | "eligible" | "offered" | "converted" | "declined";
export type AiSupportStatus = "none" | "active" | "escalated" | "resolved";

export interface IAttributionTouch {
  utm_source?: string; utm_medium?: string; utm_campaign?: string;
  utm_content?: string; utm_term?: string;
  fbclid?: string; gclid?: string; ttclid?: string;
  fbp?: string; fbc?: string;
  landingPath?: string; referrer?: string; at?: string;
}

const TouchSchema = new Schema(
  {
    utm_source: String, utm_medium: String, utm_campaign: String,
    utm_content: String, utm_term: String,
    fbclid: String, gclid: String, ttclid: String,
    fbp: String, fbc: String,
    landingPath: String, referrer: String, at: String,
  },
  { _id: false }
);

export interface IUser extends Document {
  email: string;
  fullName: string;
  timezone: string;
  trackId: mongoose.Types.ObjectId | null;
  archetypeId: mongoose.Types.ObjectId | null;
  runId: mongoose.Types.ObjectId | null;
  currentWeek: number;
  currentGuideId: mongoose.Types.ObjectId | null;
  currentGuideStep: number;
  billingStatus: BillingStatus;
  plan?: "guides" | "guides_support" | null;
  learningStatus: LearningStatus;
  slackStatus: SlackStatus;
  certificateStatus: CertificateStatus;
  upsellStatus: UpsellStatus;
  aiSupportStatus: AiSupportStatus;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  quizRole: string | null;
  quizGoal: string | null;
  onboardingCompletedAt: Date | null;
  attribution?: { first?: IAttributionTouch; last?: IAttributionTouch };
  /** Email follow-up state for people who got the free kit but have not bought. */
  marketing?: {
    unsubscribed?: boolean;
    unsubscribedAt?: Date;
    nurtureStartAt?: Date; // set when a new lead is created; leads without it are never emailed
    nurtureStep?: number;  // 0 = none sent yet, 1..4 = follow-up emails sent
    nurtureSentAt?: Date;
    abandonSentAt?: Date;
    abandonSecondSentAt?: Date;   // second checkout reminder, about a day after the first
    paidAt?: Date;                // set when the guides purchase completes
    upgradeOfferSentAt?: Date;    // support upgrade offer email, sent once
    supportUpgradedAt?: Date;     // set when the +support upgrade is paid
  };
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    fullName: { type: String, default: "" },
    timezone: { type: String, default: "UTC" },
    trackId: { type: Schema.Types.ObjectId, ref: "Track", default: null },
    archetypeId: { type: Schema.Types.ObjectId, ref: "Archetype", default: null },
    runId: { type: Schema.Types.ObjectId, ref: "Run", default: null },
    currentWeek: { type: Number, default: 0 },
    currentGuideId: { type: Schema.Types.ObjectId, ref: "Guide", default: null },
    currentGuideStep: { type: Number, default: 0 },
    plan: { type: String, enum: ["guides", "guides_support", null], default: null },
    billingStatus: {
      type: String,
      enum: ["free", "paid", "payment_issue", "refunded", "membership_active"],
      default: "free",
    },
    learningStatus: {
      type: String,
      enum: [
        "lead", "checkout_started", "paid", "enrolled",
        "onboarding_started", "onboarding_completed",
        "week_0_started", "week_0_completed",
        "active_week_1", "active_week_2", "active_week_3", "active_week_4",
        "stalled", "ai_support_active", "needs_review", "assessment_submitted",
        "passed", "certified", "upsell_eligible", "member_active", "churned",
      ],
      default: "lead",
    },
    slackStatus: {
      type: String,
      enum: ["not_invited", "invite_sent", "joined", "error"],
      default: "not_invited",
    },
    certificateStatus: {
      type: String,
      enum: ["not_issued", "issued", "revoked"],
      default: "not_issued",
    },
    upsellStatus: {
      type: String,
      enum: ["not_eligible", "eligible", "offered", "converted", "declined"],
      default: "not_eligible",
    },
    aiSupportStatus: {
      type: String,
      enum: ["none", "active", "escalated", "resolved"],
      default: "none",
    },
    stripeCustomerId: { type: String, default: null },
    stripeSubscriptionId: { type: String, default: null },
    quizRole: { type: String, default: null },
    quizGoal: { type: String, default: null },
    onboardingCompletedAt: { type: Date, default: null },
    attribution: {
      type: new Schema({ first: TouchSchema, last: TouchSchema }, { _id: false }),
      default: undefined,
    },
    marketing: {
      type: new Schema(
        {
          unsubscribed: { type: Boolean, default: false },
          unsubscribedAt: Date,
          nurtureStartAt: Date,
          nurtureStep: { type: Number, default: 0 },
          nurtureSentAt: Date,
          abandonSentAt: Date,
          abandonSecondSentAt: Date,
          paidAt: Date,
          upgradeOfferSentAt: Date,
          supportUpgradedAt: Date,
        },
        { _id: false }
      ),
      default: undefined,
    },
  },
  { timestamps: true }
);

export const User: Model<IUser> =
  mongoose.models.User ?? mongoose.model<IUser>("User", UserSchema);
