"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

interface Props {
  href: string;
  location: string;
  role: string;
  className?: string;
  children: React.ReactNode;
}

/** Link that records which landing-page CTA was clicked (GA4). */
export function LpCta({ href, location, role, className, children }: Props) {
  const isHash = href.startsWith("#");
  const onClick = () => trackEvent("lp_cta_click", { location, role });
  return isHash ? (
    <a href={href} onClick={onClick} className={className}>{children}</a>
  ) : (
    <Link href={href} onClick={onClick} className={className}>{children}</Link>
  );
}
