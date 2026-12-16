import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getRolePage, getAngleCopy, ROLE_LANDING_PAGES } from "@/lib/lp/roles";
import { RoleCapture } from "@/components/lp/RoleCapture";
import { LpViewTracker } from "@/components/lp/LpViewTracker";
import { LpCta } from "@/components/lp/LpCta";
import { StickyCta } from "@/components/lp/StickyCta";
import { HeroToolCard } from "@/components/lp/HeroToolCard";
import { FounderNote } from "@/components/landing/FounderNote";
import { TierCheckout } from "@/components/TierCheckout";

interface Props {
  params: Promise<{ role: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateStaticParams() {
  return ROLE_LANDING_PAGES.map((r) => ({ role: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { role } = await params;
  const page = getRolePage(role);
  if (!page) return {};
  return {
    title: page.meta.title,
    description: page.meta.description,
    openGraph: {
      title: page.meta.title,
      description: page.meta.description,
      type: "website",
    },
    robots: { index: false }, // LP pages are for paid traffic — keep out of organic index
  };
}

const STEPS = [
  { label: "Step 1", title: "Define your tool", desc: "Pick one real problem from your own week and write a one-page brief for it. Scope it so it can be shipped in a few weeks." },
  { label: "Step 2", title: "Build the first version", desc: "Get the core logic working with Claude, using the step-by-step guide and example prompts for your kind of tool." },
  { label: "Step 3", title: "Make it usable", desc: "Turn the working core into something other people can open and use without you explaining it." },
  { label: "Step 4", title: "Get feedback and improve", desc: "Put it in front of a real colleague, watch where they get stuck, and fix what matters." },
  { label: "Step 5", title: "Ship it", desc: "Final review, deploy, and hand it over. You finish with a working tool and a certificate." },
];

const INCLUDED = [
  "A step-by-step guide for every step, written for your role, with the exact prompts, checklists, and the mistakes people usually make",
  "An AI coach inside the app for when you get stuck",
  "A certificate when you ship",
  "Invoice by email",
  "Support plan (€79): direct email support with a reply within 2 working days, plus peer matching on request",
];

const FAQS = [
  { q: "Do I need to know how to code?", a: "No. You build with Claude using prompts, and each guide tells you what to type, what you should see, and what to do if it doesn't. You do need to be comfortable learning by doing." },
  { q: "How does it work?", a: "You buy once and get access straight away. Open the first guide for your role and follow it at your own pace. There are no live sessions to attend and nothing to schedule." },
  { q: "How much time does it take?", a: "Plan on four to six hours a week. It's designed for people with full-time jobs, and you can go faster or slower." },
  { q: "Why not just buy a cheaper course?", a: "Courses teach you about AI. Torvi is built around one outcome: a working tool you shipped, with a defined path for your role and an AI coach when you stall. If you want to watch lessons, a course is cheaper. If you want to finish a build, that's what this is for." },
  { q: "What does the support plan add?", a: "Direct email support with a reply within 2 working days, plus peer matching if you want someone to build alongside. Both plans include the guides, the AI coach and the certificate." },
  { q: "Can I use it with confidential work data?", a: "You decide what goes into any AI tool. The guides cover anonymising data, and you can build and test your tool with sample data instead of real records." },
  { q: "What if it's not right for me?", a: "Ask within 7 days of buying and we'll refund you in full. The details are on the refund page." },
];

/** Phrases worth a highlighter stroke, matched against whichever headline variant is showing. */
const HIGHLIGHTS = [
  "waiting on engineering",
  "by hand every week",
  "clients actually want",
  "Without touching your engineering team",
  "Without adding it to the backlog",
  "A shipped tool says you can build",
  "Build the tool that does it",
  "Get your Monday back",
  "needs a demo",
  "a working tool",
  "same deliverable",
  "You need to know the problem",
];

function Headline({ text }: { text: string }) {
  const phrase = HIGHLIGHTS.find((h) => text.includes(h));
  if (!phrase) return <>{text}</>;
  const [before, after] = text.split(phrase);
  return (
    <>
      {before}
      <span className="bg-[linear-gradient(transparent_62%,#FCD34D_62%)]">{phrase}</span>
      {after}
    </>
  );
}

export default async function RoleLandingPage({ params, searchParams }: Props) {
  const { role } = await params;
  const { angle } = await searchParams;
  const page = getRolePage(role);
  if (!page) notFound();

  const copy = getAngleCopy(page, typeof angle === "string" ? angle : undefined);
  const enrolHref = "#pricing";

  return (
    <div className="min-h-screen bg-[#FBF8F1] pb-20 sm:pb-0">

      {/* Minimal header — logo + enrol only */}
      <header className="bg-white border-b border-[#E7E5E4]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 h-14 flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold text-[#1C1917] tracking-[-0.02em]">
            Torvi
          </Link>
          <LpCta
            href={enrolHref}
            location="header"
            role={page.quizRole}
            className="inline-flex items-center h-8 px-4 text-xs font-semibold rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors"
          >
            Get the guides · from €49
          </LpCta>
        </div>
      </header>

      <LpViewTracker role={page.quizRole} />

      <main className="max-w-5xl mx-auto px-6 sm:px-10">

        {/* Hero */}
        <section className="pt-14 sm:pt-16 pb-12 border-b border-[#E7E5E4] lg:grid lg:grid-cols-[1fr_380px] lg:gap-14 lg:items-center">
          <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B45309] mb-5">
            TORVI · SELF-PACED BUILD GUIDES FOR {page.roleLabel.toUpperCase()}S
          </p>
          <h1 className="text-[2rem] sm:text-[3rem] font-semibold text-[#1C1917] tracking-[-0.035em] leading-[1.1] mb-5 max-w-2xl">
            <Headline text={copy.headline} />
          </h1>
          <p className="text-[1.0625rem] text-[#57534E] leading-[1.75] max-w-xl mb-8">
            {copy.subheadline}
          </p>

          {/* Primary action: email capture, right here */}
          <div id="hero-form" className="max-w-xl">
            <p className="text-sm font-semibold text-[#1C1917] mb-2">
              Start with the free {page.roleLabel} kit
            </p>
            <RoleCapture roleLabel={page.roleLabel} quizRole={page.quizRole} variant="hero" location="hero" />
          </div>

          <ul className="mt-5 flex flex-wrap gap-2 max-w-xl" aria-label="What to expect">
            {["No coding background needed", "4 to 6 hours a week", "Self-paced, start today"].map((c) => (
              <li key={c} className="text-xs font-medium text-[#1C1917] bg-white border border-[#E7E5E4] rounded-full px-3 py-1.5">
                {c}
              </li>
            ))}
          </ul>

          <ul className="mt-6 space-y-2 max-w-xl">
            {[
              `${page.roleLabel} prompt pack: 5 Claude prompts for the work you do every week`,
              "Tool brief template: define what you're building before you start",
              "First-build worksheet: the questions to answer first so you don't build the wrong thing",
            ].map((item, i) => (
              <li key={i} className="flex gap-3 text-sm text-[#1C1917]">
                <span className="mt-0.5 w-4 h-4 shrink-0 rounded-sm bg-[#EFF6FF] flex items-center justify-center text-[10px] font-bold text-[#1D4ED8]">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm text-[#78716C]">
            Ready now?{" "}
            <LpCta
              href={enrolHref}
              location="hero_secondary"
              role={page.quizRole}
              className="font-medium text-[#1D4ED8] underline underline-offset-2 hover:text-[#1e40af]"
            >
              See the guides — from €49, one-time
            </LpCta>
            <span className="text-[#A8A29E]"> · 7-day refund</span>
          </p>
          </div>
          <div className="hidden lg:block">
            <HeroToolCard role={page.quizRole} />
          </div>
        </section>

        {/* Problem */}
        <section className="py-14 border-b border-[#E7E5E4]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-6">
            THE PROBLEM
          </p>
          <p className="text-lg font-semibold text-[#1C1917] mb-6">
            If any of these sound familiar:
          </p>
          <ul className="space-y-4">
            {page.painPoints.map((point, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-1 w-5 h-5 shrink-0 rounded-full bg-[#FEF2F2] flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M5 2v3l2 1" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="5" cy="5" r="4" stroke="#DC2626" strokeWidth="1.2"/>
                  </svg>
                </span>
                <p className="text-[#1C1917] leading-[1.75]">{point}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[#1C1917] leading-[1.75] max-w-xl">
            Torvi is a set of step-by-step build guides. You define one problem, scope one tool, and ship it,
            with a written path for every step and an AI coach when you get stuck.
          </p>
        </section>

        {/* What you'll build */}
        <section className="py-14 border-b border-[#E7E5E4]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-6">
            WHAT YOU&apos;LL BUILD
          </p>
          <p className="text-lg font-semibold text-[#1C1917] mb-2">
            Pick one of these, or bring your own:
          </p>
          <p className="text-sm text-[#78716C] mb-8">
            You choose the one that solves your most pressing problem.
          </p>
          <div className="grid sm:grid-cols-3 gap-px bg-[#E7E5E4] border border-[#E7E5E4] rounded-lg overflow-hidden">
            {page.toolExamples.map((tool) => (
              <div key={tool.title} className="bg-white p-5">
                <p className="font-semibold text-[#1C1917] text-sm mb-2">{tool.title}</p>
                <p className="text-xs text-[#78716C] leading-[1.65]">{tool.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg px-5 py-4">
            <p className="text-sm text-[#1C1917]">
              <span className="font-semibold">You leave with: </span>
              {page.outcome}
            </p>
          </div>
        </section>

        {/* The build path */}
        <section className="py-14 border-b border-[#E7E5E4]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-6">
            THE BUILD PATH
          </p>
          <p className="text-lg font-semibold text-[#1C1917] mb-2">
            What you do, step by step
          </p>
          <p className="text-sm text-[#78716C] mb-8">
            Designed to fit around a full-time job: about four to six hours a week. Every step has a clear target and a checklist so you always know what &quot;done&quot; means.
          </p>
          <ol className="space-y-3">
            {STEPS.map((w) => (
              <li key={w.label} className="bg-white border border-[#E7E5E4] rounded-lg p-5 grid sm:grid-cols-[88px_1fr] gap-1 sm:gap-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1D4ED8] sm:pt-1">{w.label}</p>
                <div>
                  <p className="font-semibold text-[#1C1917] text-sm mb-1">{w.title}</p>
                  <p className="text-xs text-[#78716C] leading-[1.65]">{w.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* What's included + who it's for */}
        <section className="py-14 border-b border-[#E7E5E4] grid sm:grid-cols-2 gap-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-6">
              WHAT&apos;S INCLUDED · FROM €49
            </p>
            <ul className="space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-[#1C1917] leading-[1.65]">
                  <span className="mt-1 w-4 h-4 shrink-0 rounded-full bg-[#F0FDF4] flex items-center justify-center text-[10px] text-[#15803D]" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#A8A29E] mt-5">
              One-time payment. Lifetime access to the guides.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-6">
              IS THIS FOR YOU?
            </p>
            <p className="text-sm font-semibold text-[#1C1917] mb-2">It&apos;s a fit if you:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#1C1917] leading-[1.65] list-disc pl-5">
              <li>have a real recurring problem at work that a small tool would fix</li>
              <li>can set aside a few hours a week to build</li>
              <li>learn best by building, not watching</li>
            </ul>
            <p className="text-sm font-semibold text-[#1C1917] mb-2">It&apos;s not for you if you:</p>
            <ul className="space-y-2 text-sm text-[#57534E] leading-[1.65] list-disc pl-5">
              <li>want a career change into software engineering</li>
              <li>want live classes or a scheduled cohort</li>
              <li>want pre-recorded lessons to watch</li>
              <li>don&apos;t have a specific problem in mind yet (the free kit will help you find one)</li>
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 border-b border-[#E7E5E4]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-6">
            QUESTIONS
          </p>
          <dl className="space-y-6 max-w-2xl">
            {FAQS.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-sm text-[#1C1917] mb-1">{f.q}</dt>
                <dd className="text-sm text-[#57534E] leading-[1.75]">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Pricing */}
        <FounderNote className="py-14 border-b border-[#E7E5E4]" />

        <section id="pricing" className="py-14 border-b border-[#E7E5E4] scroll-mt-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-4">
            GET STARTED
          </p>
          <p className="text-xl sm:text-2xl font-semibold text-[#1C1917] tracking-[-0.02em] leading-[1.2] mb-2 max-w-lg">
            {page.ctaNote}
          </p>
          <p className="text-sm text-[#78716C] mb-8">One-time payment. Instant access. 7-day refund.</p>
          <TierCheckout role={page.quizRole} location="lp" />
        </section>

        {/* Free kit capture (second chance) */}
        <section id="kit" className="py-14 border-b border-[#E7E5E4]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#78716C] mb-6">
            NOT READY TO BUY YET?
          </p>
          <RoleCapture roleLabel={page.roleLabel} quizRole={page.quizRole} location="bottom" />
        </section>

      </main>

      <StickyCta role={page.quizRole} label={`Get the free ${page.roleLabel} kit`} />

      {/* Minimal footer */}
      <footer className="border-t border-[#E7E5E4] bg-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between text-xs text-[#A8A29E]">
          <span>Torvi</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-[#78716C] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#78716C] transition-colors">Terms</Link>
            <Link href="/refund" className="hover:text-[#78716C] transition-colors">Refunds</Link>
            <Link href="/contact" className="hover:text-[#78716C] transition-colors">Contact</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
