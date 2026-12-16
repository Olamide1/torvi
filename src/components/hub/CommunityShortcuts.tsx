import Link from "next/link";

/** Help panel for self-serve learners: AI coach in the app, or a person via the contact page. */
export function CommunityShortcuts() {
  return (
    <div className="bg-white rounded-xl border border-[#DDE1E7] p-5 space-y-4">
      <div className="text-sm font-semibold text-[#16181D]">Need a hand?</div>
      <p className="text-xs text-[#7B8391] leading-[1.6]">
        The AI coach can unblock most build questions. If you want a person, or a peer to build alongside, get in touch.
      </p>
      <Link
        href="/contact"
        className="flex items-center justify-between w-full px-3 py-3 rounded-lg border border-[#DDE1E7] hover:border-[#2F5BFF] hover:bg-[#E6EDFF] transition-all group"
      >
        <div>
          <div className="text-sm font-medium text-[#16181D] group-hover:text-[#2F5BFF] transition-colors">Contact us</div>
          <div className="text-xs text-[#7B8391] mt-0.5">Email support and peer matching</div>
        </div>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#7B8391] group-hover:text-[#2F5BFF] transition-colors" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  );
}
