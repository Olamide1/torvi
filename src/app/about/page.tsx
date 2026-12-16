import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, Section } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "About Torvi",
  description: "Torvi is a set of self-paced build guides that helps senior professionals ship a real work tool with AI.",
};

export default function AboutPage() {
  return (
    <LegalPage eyebrow="ABOUT" title="About Torvi">
      <Section title="What Torvi is">
        <p>
          Torvi is a set of self-paced build guides for senior professionals: product managers, ops leaders, consultants, founders and team leads. You don&rsquo;t watch lectures. You build one real tool for your own job, such as a meeting-notes pipeline, an intake router or a reporting automation, and finish with something you actually use.
        </p>
      </Section>

      <Section title="How it works">
        <ul className="list-disc pl-5 space-y-1">
          <li>Take the short <Link href="/quiz" className="text-[#1D4ED8] hover:underline">role quiz</Link> to get a path matched to your role and working style.</li>
          <li>Work through the guides in the app at your own pace, with an AI coach to unblock you.</li>
          <li>Choose the support plan if you want email support or a peer to build alongside.</li>
          <li>Ship your tool and earn a verifiable certificate.</li>
        </ul>
      </Section>

      <Section title="Why we built it">
        <p>
          Most AI training for professionals ends with a certificate and nothing in daily use. Torvi is built around the opposite outcome: a working tool, shipped, without needing to become an engineer.
        </p>
      </Section>

      <Section title="Who is behind it">
        <p>
          Torvi was started by Ola, who has spent nine years building software, first as an engineer and then as a product manager. He led product at a digital bank, co-founded Nadia (an AI-assisted primary care assistant that reached 5,000 users), and today leads a team building AI agents for accountants at a global accounting and advisory firm. He builds his own products with Claude and Cursor.
        </p>
        <p className="mt-3">
          Torvi is built and operated by a small team at{" "}
          <a href="https://placeholderllc.name.ng" rel="noopener noreferrer" target="_blank" className="text-[#1D4ED8] hover:underline">
            Placeholder LLC
          </a>
          , a four-person studio that experiments with AI and builds practical products fast. We focus on helping professionals build working solutions faster, and we use Torvi the way we teach it: ship something small, learn, improve.
        </p>
      </Section>

      <Section title="Pricing and payments">
        <p>
          Pricing is shown openly on the <Link href="/enroll" className="text-[#1D4ED8] hover:underline">enrol page</Link>. Payments are handled by Stripe, and we offer a 7-day <Link href="/refund" className="text-[#1D4ED8] hover:underline">refund policy</Link> within 7 days of purchase.
        </p>
      </Section>

      <Section title="Get in touch">
        <p>
          Questions before you enrol, or need help with your account? <Link href="/contact" className="text-[#1D4ED8] hover:underline">Contact us</Link>. Your data is handled as described in our <Link href="/privacy" className="text-[#1D4ED8] hover:underline">Privacy policy</Link>.
        </p>
      </Section>
    </LegalPage>
  );
}
