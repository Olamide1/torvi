import { HomeCta } from "@/components/landing/HomeCta";
import { roleForPage, type PSEOPage } from "@/lib/pseo/pages";

const ROLE_LINE: Record<string, string> = {
  product_manager: "Guides for product managers, such as the research helper and the roadmap review tool.",
  ops_leader: "Guides for operations leaders, such as the request intake router and the weekly report builder.",
  consultant: "Guides for consultants, such as client intake and status reporting tools.",
};

/** Self-serve offer card for SEO pages. Links straight to checkout with the role prefilled. */
export function PseoOffer({ page, location }: { page: PSEOPage; location: string }) {
  const role = roleForPage(page);
  const buy = role ? `/enroll?role=${role}` : "/enroll";
  const where = `pseo_${location}:${page.slug}`;
  return (
    <div className="bg-white border-2 border-[#1C1917] rounded-lg p-6 shadow-[5px_5px_0_#F59E0B]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B45309] mb-2">Build it yourself, step by step</p>
      <p className="text-lg font-semibold text-[#1C1917] leading-snug mb-3">
        {(role && ROLE_LINE[role]) || "Role-based guides that take you from a real work problem to a finished tool."}
      </p>
      <ul className="text-sm text-[#44403C] leading-[1.7] space-y-1.5 mb-5">
        <li>✓ Five steps per guide: define it, build it, make it usable, get feedback, ship it</li>
        <li>✓ Self-paced. Start the moment you pay, with nothing to schedule</li>
        <li>✓ The prompts to give Claude and Cursor, and what to check in the result</li>
        <li>✓ An AI coach for questions about your own build, and a certificate when you ship</li>
      </ul>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <HomeCta
          href={buy}
          location={`${where}:buy`}
          className="inline-flex items-center justify-center h-12 px-6 text-sm font-semibold rounded bg-[#1D4ED8] text-white hover:bg-[#1e40af] transition-colors"
        >
          Get the guides, €49
        </HomeCta>
        <HomeCta
          href="/sample-guide"
          location={`${where}:sample`}
          className="inline-flex items-center justify-center h-12 px-6 text-sm font-medium rounded border border-[#D6D3D1] text-[#1C1917] hover:border-[#1C1917] transition-colors"
        >
          Read a full guide free first
        </HomeCta>
      </div>
      <p className="text-xs text-[#57534E] mt-3 leading-relaxed">
        €49 one-time, or €79 with email support. <strong>7-day full refund</strong>, no questions asked.
      </p>
    </div>
  );
}
