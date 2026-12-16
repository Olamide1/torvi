"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

export function HomeCta({
  href,
  location,
  className,
  children,
}: {
  href: string;
  location: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={className} onClick={() => trackEvent("home_cta_click", { location, href })}>
      {children}
    </Link>
  );
}
