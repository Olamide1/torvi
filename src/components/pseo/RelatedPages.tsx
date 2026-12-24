import Link from "next/link";
import { pseoPath, relatedPages, type PSEOPage } from "@/lib/pseo/pages";

/** Internal links to sibling pages, so authority and readers keep moving through the cluster. */
export function RelatedPages({ page }: { page: PSEOPage }) {
  const items = relatedPages(page, 4);
  if (!items.length) return null;
  return (
    <div>
      <h2 className="text-sm font-semibold text-[#1C1917] uppercase tracking-[0.08em] mb-4">Keep reading</h2>
      <ul className="grid sm:grid-cols-2 gap-3">
        {items.map((p) => (
          <li key={p.slug}>
            <Link href={pseoPath(p)} className="block h-full bg-white border border-[#E7E5E4] rounded-lg px-4 py-3 text-sm font-medium text-[#1C1917] hover:border-[#1C1917] transition-colors">
              {p.h1}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
