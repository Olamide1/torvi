/**
 * Routing rules for the "project intake" example tool (/examples/project-intake).
 * Pure functions, sample data only. Nothing here touches a database or the network.
 */

export type RequestType = "analytics" | "design" | "engineering" | "it_access" | "legal_privacy";
export type Urgency = "blocking" | "this_week" | "whenever";

export interface IntakeInput {
  title: string;
  details: string;
  type: RequestType;
  urgency: Urgency;
}

export interface Routed {
  owner: string;
  target: string; // response target
  tone: "green" | "blue" | "amber";
  flags: string[];
  needsInfo: string[];
}

export const TYPE_LABEL: Record<RequestType, string> = {
  analytics: "Data or analytics",
  design: "Design",
  engineering: "Engineering",
  it_access: "IT or access",
  legal_privacy: "Legal or privacy",
};

export const URGENCY_LABEL: Record<Urgency, string> = {
  blocking: "Blocking a release or deadline",
  this_week: "Needed this week",
  whenever: "No fixed date",
};

const OWNER: Record<RequestType, string> = {
  analytics: "Data team",
  design: "Design team",
  engineering: "Engineering triage",
  it_access: "IT",
  legal_privacy: "Legal and privacy",
};

const TARGET: Record<Urgency, string> = {
  blocking: "Reply today",
  this_week: "Reply within 2 working days",
  whenever: "Reviewed in the weekly planning pass",
};

const SENSITIVE = /(password|credential|contract|gdpr|personal data|customer data|security|breach|nda|privacy)/i;

export function routeRequest(input: IntakeInput): Routed {
  const flags: string[] = [];
  const needsInfo: string[] = [];
  let owner = OWNER[input.type];

  if (SENSITIVE.test(`${input.title} ${input.details}`) && input.type !== "legal_privacy") {
    flags.push("Mentions sensitive data. Copy in Legal and privacy.");
    if (input.type === "it_access" || input.type === "engineering") owner = `${owner} + Legal and privacy`;
  }
  if (input.title.trim().length < 12) needsInfo.push("Title is too short to understand. Ask for one clear sentence.");
  if (input.details.trim().length < 30) needsInfo.push("No detail. Ask what the request is for and who needs it.");
  if (input.urgency === "blocking" && !/\d|today|tomorrow|monday|tuesday|wednesday|thursday|friday|release|launch|deadline/i.test(`${input.title} ${input.details}`)) {
    needsInfo.push("Marked blocking but no date or release named. Ask what it is blocking.");
  }

  const tone: Routed["tone"] = needsInfo.length ? "amber" : input.urgency === "blocking" ? "blue" : "green";
  return { owner, target: needsInfo.length ? "Hold until clarified" : TARGET[input.urgency], tone, flags, needsInfo };
}

/** Sample requests shown on first load so the tool is never empty. */
export const SAMPLES: IntakeInput[] = [
  { title: "Q1 analytics request for the pricing test", details: "Need conversion by plan for the last six weeks, for the Thursday review.", type: "analytics", urgency: "this_week" },
  { title: "Pricing page copy refresh", details: "New plan names go live with the next release and the page still shows the old ones.", type: "design", urgency: "blocking" },
  { title: "Onboarding bug", details: "", type: "engineering", urgency: "blocking" },
  { title: "Vendor access request for the research agency", details: "They need read access to the survey tool for three weeks, including customer data exports.", type: "it_access", urgency: "whenever" },
];
