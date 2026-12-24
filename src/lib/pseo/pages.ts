export type PSEOPageType =
  | "template_page"
  | "starter_pack"
  | "role_page"
  | "guide_page"
  | "resource_page"
  | "solution_page"
  | "comparison_page";

export type PSEOCluster =
  | "prompt_templates"
  | "meetings_and_action_items"
  | "prd_and_requirements"
  | "reporting_automation"
  | "intake_and_routing"
  | "vibe_coding_training"
  | "pm_ai_tools"
  | "ops_ai_tools"
  | "consult_ai_tools"
  | "internal_tools";

export interface PSEOPage {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  keyword: string;
  cluster: PSEOCluster;
  pageType: PSEOPageType;
  priorityScore: number;
  /** What the template/guide/resource covers — 2-4 short paragraphs */
  body: {
    intro: string;
    whatYouGet: string[];
    whoItsFor: string;
    ctaNote: string;
  };
  /** Optional long-form body. When present, the role page shows these instead of the short bullet list. */
  sections?: { heading: string; body: string[] }[];
  /** Optional per-page questions. Rendered on the page and as FAQPage structured data. */
  faq?: { q: string; a: string }[];
  /** Role slug used to prefill the checkout page (pm, ops, consultant). */
  role?: "product_manager" | "ops_leader" | "consultant";
}

// ─── Template pages ──────────────────────────────────────────────────────────

export const templatePages: PSEOPage[] = [
  {
    slug: "prompt-template-for-meeting-notes",
    title: "Prompt Template for Meeting Notes — Free Download | Torvi",
    h1: "Prompt template for meeting notes",
    metaDescription:
      "Copy-paste prompt templates that turn raw meeting transcripts into structured notes, action items, and decisions. Free download.",
    keyword: "prompt template for meeting notes",
    cluster: "meetings_and_action_items",
    pageType: "template_page",
    priorityScore: 72.4,
    body: {
      intro:
        "Stop rewriting the same meeting summary prompt from scratch. This template pack gives you five battle-tested prompts that extract the signal from any meeting recording or transcript — decisions made, blockers raised, owners assigned, and next steps due.",
      whatYouGet: [
        "5 prompt variants for different meeting types: 1:1s, standups, project reviews, stakeholder updates, retrospectives",
        "Structured output schema (JSON + plain-text versions) so notes drop directly into Notion, Linear, or email",
        "Tone controls: executive summary vs. detail-heavy vs. action-only",
        "Worked examples with before/after transcripts",
      ],
      whoItsFor:
        "Operations managers, project leads, and PMs who run more than three recurring meetings a week and are tired of spending 30 minutes writing notes that nobody reads.",
      ctaNote:
        "Free template. Want to build a tool that turns meetings into notes and action items on its own? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "prompt-templates-for-consultants",
    title: "Prompt Templates for Consultants — Free Pack | Torvi",
    h1: "Prompt templates for consultants",
    metaDescription:
      "Free prompt templates for client deliverables: status reports, intake briefs, proposal outlines, and exec summaries. Built for independent consultants.",
    keyword: "prompt templates for consultants",
    cluster: "consult_ai_tools",
    pageType: "template_page",
    priorityScore: 69.8,
    body: {
      intro:
        "Consulting deliverables follow patterns. So do good prompts. This pack covers the eight formats you produce most often — from project kickoff briefs to final exec summaries — with prompts tuned for professional tone, client-facing clarity, and fast iteration.",
      whatYouGet: [
        "8 prompt templates: project status update, intake brief, findings summary, recommendation deck outline, exec summary, risk log, scope creep escalation, retro report",
        "Instruction layers for adapting tone to different client types (C-suite, ops team, technical SME)",
        "Worked examples with sample outputs you can copy and adapt",
        "A short guide on chaining prompts for longer deliverables",
      ],
      whoItsFor:
        "Independent consultants and fractional executives who want to spend less time formatting and more time thinking. Also useful for in-house strategy and transformation teams.",
      ctaNote:
        "Free template. Want to build a client-ready tool you can reuse across engagements? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "ai-prompt-templates",
    title: "AI Prompt Templates for Work — Free Library | Torvi",
    h1: "AI prompt templates",
    metaDescription:
      "A curated library of AI prompt templates for real work tasks: reports, planning, analysis, comms, and more. Copy, paste, adapt.",
    keyword: "ai prompt templates",
    cluster: "prompt_templates",
    pageType: "template_page",
    priorityScore: 63.3,
    body: {
      intro:
        "Most prompt libraries are either too basic (\"write me a summary\") or too elaborate to use in practice. This library takes the middle path: prompts that are specific enough to produce useful output, and flexible enough to adapt to your actual work.",
      whatYouGet: [
        "40+ prompts organised by work category: planning, reporting, analysis, communications, documentation",
        "Each prompt includes: the template, the intended output format, and one worked example",
        "Role-specific sections for PMs, ops leads, and consultants",
        "A short guide on how to modify prompts for your context without breaking them",
      ],
      whoItsFor:
        "Senior professionals who use AI tools daily but want to move beyond improvised prompts to consistent, repeatable outputs.",
      ctaNote:
        "Free template. Want to build a tool that runs these prompts for your whole team? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "chatgpt-prompt-templates",
    title: "ChatGPT Prompt Templates for Work — Free Pack | Torvi",
    h1: "ChatGPT prompt templates",
    metaDescription:
      "Ready-to-use ChatGPT prompt templates for planning, reporting, writing, and analysis. Free download, no sign-up.",
    keyword: "chatgpt prompt templates",
    cluster: "prompt_templates",
    pageType: "template_page",
    priorityScore: 61.3,
    body: {
      intro:
        "ChatGPT is powerful, but most people use it like a search engine — one-shot questions, inconsistent results. Prompt templates change that. They give you a repeatable starting point that produces consistent, usable output every time.",
      whatYouGet: [
        "30 ChatGPT prompt templates for work: meeting notes, project updates, analysis frameworks, email drafts, decision summaries",
        "System prompt setup guide for persistent context across sessions",
        "Prompt chaining guide for multi-step tasks like report generation",
        "Before/after examples showing the difference between an improvised and a structured prompt",
      ],
      whoItsFor:
        "Professionals who already use ChatGPT but want better, more consistent results without spending time prompt-engineering from scratch.",
      ctaNote:
        "Free template. Want to build a tool that runs these prompts for your whole team? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "mvp-template",
    title: "MVP Template for Work Tools — Free | Torvi",
    h1: "MVP template",
    metaDescription:
      "A lean MVP template for internal work tools. Define scope, pick your stack, and ship in weeks not months. Free one-page format.",
    keyword: "mvp template",
    cluster: "internal_tools",
    pageType: "template_page",
    priorityScore: 61.4,
    body: {
      intro:
        "Most internal tools fail because they try to do too much before they ship. This MVP template forces the right constraints: one problem, one user type, one workflow, one deliverable. It is what we use at Torvi to help professionals scope and ship a real tool in four weeks.",
      whatYouGet: [
        "One-page MVP definition canvas: problem, user, workflow, success metric, out-of-scope list",
        "Stack decision guide for internal tools (no-code vs. low-code vs. AI-native)",
        "Week-by-week build schedule template from brief to shipped",
        "Worked example: ops manager builds an intake routing tool",
      ],
      whoItsFor:
        "PMs, ops leads, and consultants who have a tool idea but keep deferring it because it feels too big. This template makes the scope small enough to actually start.",
      ctaNote:
        "Free template. Want to build an internal tool your team actually uses? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "release-notes-template-for-product-managers",
    title: "Release Notes Template for Product Managers — Free | Torvi",
    h1: "Release notes template for product managers",
    metaDescription:
      "A structured release notes template for PMs. Covers internal and external audiences, with AI prompt to generate first drafts fast.",
    keyword: "release notes template for product managers",
    cluster: "prd_and_requirements",
    pageType: "template_page",
    priorityScore: 64.9,
    body: {
      intro:
        "Release notes are the one document every PM writes but nobody teaches. Done well, they keep stakeholders aligned, surface the right context, and build trust with users. This template gives you a format that works for both internal engineering updates and external customer-facing comms.",
      whatYouGet: [
        "Two-format template: internal (what changed, why, known issues, rollout plan) and external (what's new, how to use it, what's fixed)",
        "AI prompt to generate a first draft from your PR list or Jira changelog",
        "Tone guide for different audiences: engineering, sales, end users, exec team",
        "Worked example for a typical SaaS product release",
      ],
      whoItsFor:
        "Product managers at startups and scale-ups who ship frequently and want a consistent, low-effort format for communicating changes without writing from scratch each time.",
      ctaNote:
        "Free template. Want to build a requirements and PRD helper your team can reuse? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "consultant-project-status-report-template",
    title: "Consultant Project Status Report Template — Free | Torvi",
    h1: "Consultant project status report template",
    metaDescription:
      "A professional project status report template for consultants. RAG status, milestones, risks, decisions. Free download with AI prompt.",
    keyword: "consultant project status report template",
    cluster: "reporting_automation",
    pageType: "template_page",
    priorityScore: 55.9,
    body: {
      intro:
        "Status reports are the connective tissue of consulting engagements. Clients who feel informed stay calm. This template gives you a clean, professional format that covers the essentials without turning into a 10-page document nobody reads.",
      whatYouGet: [
        "One-page status report template: overall RAG, milestone table, decisions required, risks, next steps",
        "AI prompt to populate the template from your notes or meeting transcript",
        "Variants for weekly check-in, monthly steering committee, and end-of-phase summary",
        "Worked example from a process transformation engagement",
      ],
      whoItsFor:
        "Independent consultants and small consulting teams who want to send professional, consistent status reports without spending two hours writing them.",
      ctaNote:
        "Free template. Want to build a reporting tool that assembles itself? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "insight-report-template",
    title: "Insight Report Template — Free Download | Torvi",
    h1: "Insight report template",
    metaDescription:
      "A structured insight report template for analysts and consultants. Covers findings, evidence, so-what, and recommendation. Free download.",
    keyword: "insight report template",
    cluster: "reporting_automation",
    pageType: "template_page",
    priorityScore: 55.3,
    body: {
      intro:
        "An insight is not a data point. It is a finding with a so-what attached. This template forces that discipline: for every insight you report, you document the evidence, the implication, and the recommended action. It is the structure that separates a good analyst from a data dumper.",
      whatYouGet: [
        "Insight report structure: executive summary, key findings (insight + evidence + implication), recommendations, appendix",
        "AI prompt to extract insights from raw data, survey results, or interview notes",
        "Worked example: customer research findings presented to a product team",
        "Slide outline version for presentations",
      ],
      whoItsFor:
        "Analysts, consultants, and PMs who need to present findings to senior stakeholders and want a format that communicates clearly without burying the lead.",
      ctaNote:
        "Free template. Want to build a reporting tool that assembles itself? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "chatgpt-prompts-for-action-items",
    title: "ChatGPT Prompts for Action Items — Free Templates | Torvi",
    h1: "ChatGPT prompts for action items",
    metaDescription:
      "Copy-paste ChatGPT prompts for extracting, formatting, and routing action items from meetings, emails, and project notes.",
    keyword: "chatgpt prompts for action items",
    cluster: "meetings_and_action_items",
    pageType: "template_page",
    priorityScore: 52.8,
    body: {
      intro:
        "Action items are where meetings go to die. Someone says \"I will look into that\" and nothing happens. These prompts extract explicit owners, verbs, and due dates from any meeting transcript or email thread — so the follow-through actually happens.",
      whatYouGet: [
        "5 ChatGPT prompts: extract action items from transcript, assign owners from context, format for Notion/Asana/Linear, generate follow-up email, summarise outstanding items across multiple meetings",
        "Prompt variants for different transcript quality levels (clean recording vs. rough notes)",
        "Output schemas for structured and plain-text formats",
        "A guide on building a recurring meeting review workflow with these prompts",
      ],
      whoItsFor:
        "Team leads, ops managers, and PMs who run recurring meetings and want to eliminate the \"did we agree on that?\" problem without manually tracking every discussion.",
      ctaNote:
        "Free template. Want to build a tool that turns meetings into notes and action items on its own? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
];

// ─── Role pages ───────────────────────────────────────────────────────────────

export const rolePages: PSEOPage[] = [
  {
    slug: "operations-manager",
    title: "Build Internal Tools as an Operations Manager | Torvi",
    h1: "Build your first internal tool as an operations manager",
    metaDescription:
      "Intake routers, trackers and report builders, made by the person who runs the process. Step-by-step guides for ops managers, self-paced, from €49.",
    keyword: "internal tools for operations managers",
    cluster: "vibe_coding_training",
    pageType: "role_page",
    role: "ops_leader",
    priorityScore: 51.7,
    body: {
      intro:
        "Operations managers sit on the most automatable work in any company: intake, routing, reporting, handoffs, status updates. You know exactly what is broken. You just do not have the engineering capacity to fix it. These guides are the step-by-step path to building that fix yourself, at your own pace.",
      whatYouGet: [
        "A guide for the ops path, such as a request intake router or a weekly report builder",
        "Five steps each: define it, build it, make it usable, get feedback, ship it",
        "A working example tool you can open before you buy",
        "An AI coach for questions about your own build",
        "A certificate for a shipped tool",
      ],
      whoItsFor:
        "Operations managers, chiefs of staff and BizOps leads who understand their process better than anyone, and want to fix it themselves instead of waiting in the engineering queue.",
      ctaNote: "From €49, one-time. Start today. If it is not for you, ask within 7 days for a full refund.",
    },
    faq: [
      { q: "Do I need to know how to code?", a: "No. You build by describing what you want to Claude and Cursor, then testing and refining. The guides tell you what to ask for at each step." },
      { q: "What if it is not right for me?", a: "Ask within 7 days of buying and you get a full refund. You can also read one full guide free on the sample guide page first." },
    ],
  },
  {
    slug: "product-manager",
    title: "Build Your Own Work Tools as a Product Manager | Torvi",
    h1: "Build your first work tool as a product manager",
    metaDescription:
      "Research helpers, roadmap reviews and PRD checkers, built by the PM who needs them. Step-by-step guides with Claude and Cursor. Self-paced, from €49.",
    keyword: "ai tools product managers can build",
    cluster: "pm_ai_tools",
    pageType: "role_page",
    role: "product_manager",
    priorityScore: 48.2,
    body: {
      intro:
        "PMs write the specs. They rarely build the tools. These guides change that: pick one repeat task from your week, such as turning interview notes into themes or reviewing a roadmap against your criteria, and build a tool that does it. Five steps, self-paced, with an AI coach for the sticking points.",
      whatYouGet: [
        "A PM path with guides like the research helper and the roadmap review tool",
        "Five steps each: define it, build it, make it usable, get feedback, ship it",
        "A free full sample guide so you can see the style before paying",
        "An AI coach for questions about your own build",
        "A certificate for a shipped tool",
      ],
      whoItsFor:
        "Product managers who use AI tools every day and want to go one level deeper: building something that saves their whole team time, not just their own.",
      ctaNote: "From €49, one-time. Start today. If it is not for you, ask within 7 days for a full refund.",
    },
    faq: [
      { q: "How is this different from learning to code?", a: "You are not learning a programming language. You learn to scope a small tool, direct an AI to build it, and judge whether it works." },
      { q: "What if it is not right for me?", a: "Ask within 7 days of buying and you get a full refund. You can also read one full guide free on the sample guide page first." },
    ],
  },
  {
    slug: "consultant",
    title: "Build Client-Ready Tools as a Consultant | Torvi",
    h1: "Build your first client-ready tool as a consultant",
    metaDescription:
      "Turn a repeatable part of your method into a tool clients use: intake forms, trackers, report builders. Step-by-step guides, self-paced, from €49.",
    keyword: "ai tools consultants can build for clients",
    cluster: "consult_ai_tools",
    pageType: "role_page",
    role: "consultant",
    priorityScore: 46.1,
    body: {
      intro:
        "Consultants who ship tools give clients something to keep using after the engagement ends. These guides help you turn a repeatable part of your method into a small working tool, using Claude and Cursor, one step at a time and at your own pace.",
      whatYouGet: [
        "A consultant path with guides for client-facing tools such as intake and status reporting",
        "Five steps each: define it, build it, make it usable, get feedback, ship it",
        "Reminders to anonymise client material before it goes into an AI tool",
        "An AI coach for questions about your own build",
        "A certificate for a shipped tool you can show clients",
      ],
      whoItsFor:
        "Independent consultants, fractional executives and small advisory teams who want a proprietary tool to set them apart, without hiring a developer.",
      ctaNote: "From €49, one-time. Start today. If it is not for you, ask within 7 days for a full refund.",
    },
    faq: [
      { q: "Can I use what I build with clients?", a: "Yes, the tool is yours. Anonymise client material while building, and follow your client agreements before connecting any real client information." },
      { q: "What if it is not right for me?", a: "Ask within 7 days of buying and you get a full refund. You can also read one full guide free on the sample guide page first." },
    ],
  },
];

// ─── Resource / guide pages ───────────────────────────────────────────────────

export const resourcePages: PSEOPage[] = [
  {
    slug: "how-to-automate-meeting-notes-with-ai",
    title: "How to Automate Meeting Notes with AI | Torvi",
    h1: "How to automate meeting notes with AI",
    metaDescription:
      "A practical guide to automating meeting notes using AI tools: transcription, prompt templates, and routing to your PM or ops stack.",
    keyword: "ai meeting notes",
    cluster: "meetings_and_action_items",
    pageType: "guide_page",
    priorityScore: 44.0,
    body: {
      intro:
        "Automating meeting notes has three steps: capture, structure, route. Most people only think about the first one. This guide covers the full chain — from choosing a transcription tool to getting structured notes into the right place without manual effort.",
      whatYouGet: [
        "Transcription tool comparison: Otter, Fireflies, Notion AI, and direct ChatGPT upload",
        "The two-stage prompt approach: first pass for extraction, second pass for formatting",
        "Routing logic: how to get action items into Linear, Asana, or a Notion database automatically",
        "A worked end-to-end example with a 45-minute project meeting",
      ],
      whoItsFor:
        "Team leads and ops managers who spend 30+ minutes after every meeting writing notes that could be automated.",
      ctaNote:
        "Free guide. Want to build a tool that turns meetings into notes and action items on its own? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "ai-tools-for-operations-managers",
    title: "AI Tools for Operations Managers — A Practical Guide | Torvi",
    h1: "AI tools for operations managers",
    metaDescription:
      "The practical ops manager's guide to AI tools: what to use, what to build, and how to decide between them.",
    keyword: "ai tools for operations managers",
    cluster: "ops_ai_tools",
    pageType: "resource_page",
    priorityScore: 42.5,
    body: {
      intro:
        "Operations teams have more to gain from AI than almost any function — and more noise to cut through. This guide covers the tools actually worth using, the use cases where AI reliably saves time, and the decision framework for when to configure an off-the-shelf tool vs. build something custom.",
      whatYouGet: [
        "Use case map: intake, routing, reporting, handoffs, status updates — AI tool options for each",
        "Buy vs. build decision guide for ops tooling",
        "The five ops workflows most improved by AI in 2024–2025",
        "A short list of tools worth evaluating: n8n, Make, Notion AI, ChatGPT, Claude, and lightweight app builders",
      ],
      whoItsFor:
        "Operations managers and Chiefs of Staff who want a clear view of the AI tools landscape for their function, without vendor noise.",
      ctaNote:
        "Free to read. Want to build an ops tool that removes a repeat task? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
  {
    slug: "how-to-write-a-prd-with-ai",
    title: "How to Write a PRD with AI — Guide and Prompt Templates | Torvi",
    h1: "How to write a PRD with AI",
    metaDescription:
      "A practical guide to writing product requirements documents with AI assistance. Includes prompt templates and worked examples.",
    keyword: "ai prd template",
    cluster: "prd_and_requirements",
    pageType: "guide_page",
    priorityScore: 41.8,
    body: {
      intro:
        "AI is useful for PRDs in a specific way: it is good at structure, consistent formatting, and surfacing missing sections. It is not good at product judgment. This guide shows you how to use AI to handle the scaffolding so you can focus on the hard parts.",
      whatYouGet: [
        "A PRD structure that works with AI generation: context block, problem statement, requirements, non-requirements, open questions",
        "Three prompt templates: first draft from discovery notes, gap analysis of an existing PRD, stakeholder-ready summary",
        "A guide on feeding context to the AI effectively (personas, constraints, metrics)",
        "Worked example: PRD for an internal intake tool generated from interview notes",
      ],
      whoItsFor:
        "Product managers and senior ICs who write PRDs regularly and want a faster, more consistent process without sacrificing quality.",
      ctaNote:
        "Free guide. Want to build a requirements and PRD helper your team can reuse? The Torvi guides take you through it step by step, at your own pace. From €49, one-time, with a 7-day refund.",
    },
  },
];

// ─── All pages combined ───────────────────────────────────────────────────────

// Cluster imports — each file adds pages for one keyword cluster
export { promptTemplatePages } from "./clusters/prompt-templates";
export { prdRequirementsPages } from "./clusters/prd-requirements";
export { meetingsActionItemsPages } from "./clusters/meetings-action-items";
export { consultantToolPages } from "./clusters/consultant-tools";
export { vibeCodingPages } from "./clusters/vibe-coding";
export { opsToolPages, pmToolPages } from "./clusters/ops-pm-tools";
export { reportingPages, intakeRoutingPages } from "./clusters/reporting-intake";
export { extendedOpsPages } from "./clusters/extended-ops";
export { extendedPmPages } from "./clusters/extended-pm";
export { extendedMeetingsPages } from "./clusters/extended-meetings";
export { extendedConsultPages } from "./clusters/extended-consult";
export { internalToolsPages } from "./clusters/internal-tools";
export { extendedReportingPages } from "./clusters/extended-reporting";
export { extendedIntakePages } from "./clusters/extended-intake";
export { extendedVibeCodingPages } from "./clusters/extended-vibe-coding";
export { combinationPages } from "./generators/combinations";
export { decisionPages } from "./clusters/decision";

import { howToGuidePages } from "./clusters/how-to-guides";
import { decisionPages } from "./clusters/decision";
import { promptTemplatePages } from "./clusters/prompt-templates";
import { prdRequirementsPages } from "./clusters/prd-requirements";
import { meetingsActionItemsPages } from "./clusters/meetings-action-items";
import { consultantToolPages } from "./clusters/consultant-tools";
import { vibeCodingPages } from "./clusters/vibe-coding";
import { opsToolPages, pmToolPages } from "./clusters/ops-pm-tools";
import { reportingPages, intakeRoutingPages } from "./clusters/reporting-intake";
import { extendedOpsPages } from "./clusters/extended-ops";
import { extendedPmPages } from "./clusters/extended-pm";
import { extendedMeetingsPages } from "./clusters/extended-meetings";
import { extendedConsultPages } from "./clusters/extended-consult";
import { internalToolsPages } from "./clusters/internal-tools";
import { extendedReportingPages } from "./clusters/extended-reporting";
import { extendedIntakePages } from "./clusters/extended-intake";
import { extendedVibeCodingPages } from "./clusters/extended-vibe-coding";
import { combinationPages } from "./generators/combinations";

export const allPSEOPages: PSEOPage[] = [
  ...templatePages,
  ...rolePages,
  ...resourcePages,
  ...promptTemplatePages,
  ...prdRequirementsPages,
  ...meetingsActionItemsPages,
  ...consultantToolPages,
  ...vibeCodingPages,
  ...decisionPages,
  ...opsToolPages,
  ...pmToolPages,
  ...reportingPages,
  ...intakeRoutingPages,
  ...extendedOpsPages,
  ...extendedPmPages,
  ...extendedMeetingsPages,
  ...extendedConsultPages,
  ...internalToolsPages,
  ...extendedReportingPages,
  ...extendedIntakePages,
  ...extendedVibeCodingPages,
  ...combinationPages,
];

export function getPageBySlug(slug: string, pageType?: PSEOPage["pageType"]): PSEOPage | undefined {
  return allPSEOPages.find(
    (p) => p.slug === slug && (pageType ? p.pageType === pageType : true)
  );
}


// Programmatic role × topic variants share one body per topic, so they are thin.
// Keep them reachable for visitors but out of the sitemap and out of search indexes.
const generatedPages = new Set<PSEOPage>(combinationPages);

export function isGeneratedPage(page: PSEOPage): boolean {
  return generatedPages.has(page);
}


const howToSet = new Set<PSEOPage>(howToGuidePages);

/** Public URL path of a page (shared by the sitemap, links and structured data). */
export function pseoPath(page: PSEOPage): string {
  if (howToSet.has(page)) return `/how-to/${page.slug}`;
  if (page.pageType === "role_page") return `/for/${page.slug}`;
  if (page.pageType === "guide_page" || page.pageType === "resource_page") return `/resources/${page.slug}`;
  return `/templates/${page.slug}`;
}

const CLUSTER_ROLE: Partial<Record<PSEOCluster, NonNullable<PSEOPage["role"]>>> = {
  pm_ai_tools: "product_manager",
  prd_and_requirements: "product_manager",
  ops_ai_tools: "ops_leader",
  intake_and_routing: "ops_leader",
  reporting_automation: "ops_leader",
  consult_ai_tools: "consultant",
};

/** Role used to prefill checkout: explicit on the page, otherwise inferred from its cluster. */
export function roleForPage(page: PSEOPage): PSEOPage["role"] {
  return page.role ?? CLUSTER_ROLE[page.cluster];
}

/** Other indexable pages worth linking to: same cluster first, highest priority first. */
export function relatedPages(page: PSEOPage, count = 4): PSEOPage[] {
  const pool = [...allPSEOPages, ...howToGuidePages].filter((p) => p.slug !== page.slug && !isGeneratedPage(p));
  const same = pool.filter((p) => p.cluster === page.cluster).sort((a, b) => b.priorityScore - a.priorityScore);
  const rest = pool.filter((p) => p.cluster !== page.cluster && p.pageType === page.pageType).sort((a, b) => b.priorityScore - a.priorityScore);
  return [...same, ...rest].slice(0, count);
}
