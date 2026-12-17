"use client";

import { Suspense, useEffect, useState } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useConsent } from "@/lib/consent";
import { ensureFbcCookie, trackMetaEvent } from "@/lib/meta-pixel";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/**
 * Loads the Meta Pixel once, and only after the visitor accepted marketing cookies.
 * PageView fires on the first load and on every client-side route change.
 * There is deliberately no <noscript> image: it would track visitors who never got to answer the banner.
 */
function MetaPixelInner() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const consent = useConsent();
  const [ready, setReady] = useState(false);
  const enabled = !!PIXEL_ID && consent === "granted" && !pathname.startsWith("/admin");

  useEffect(() => {
    if (enabled) ensureFbcCookie();
  }, [enabled]);

  useEffect(() => {
    if (enabled && ready) trackMetaEvent("PageView");
  }, [enabled, ready, pathname, search]);

  if (!enabled) return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive" onReady={() => setReady(true)}>
      {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${PIXEL_ID}');
      `}
    </Script>
  );
}

export function MetaPixel() {
  return (
    <Suspense fallback={null}>
      <MetaPixelInner />
    </Suspense>
  );
}
