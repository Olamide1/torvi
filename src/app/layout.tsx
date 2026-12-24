import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { MetaPixel } from "@/components/MetaPixel";
import { CookieBanner } from "@/components/CookieBanner";
import { PricingViewTracker, PurchaseTracker } from "@/components/MetaPageTrackers";
import { TikTokPixel } from "@/components/TikTokPixel";
import { AttributionCapture } from "@/components/AttributionCapture";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://torvilearning.online";

export const metadata: Metadata = {
  title: "Torvi — Build the work tool you keep waiting on",
  description: "Step-by-step build guides for senior professionals. Self-paced, with an AI coach to unblock you. One shipped tool at the end.",
  metadataBase: new URL(APP_URL),
  openGraph: {
    title: "Torvi — Build the work tool you keep waiting on",
    description: "Step-by-step build guides for senior professionals. Self-paced, with an AI coach to unblock you. One shipped tool at the end.",
    url: APP_URL,
    siteName: "Torvi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Torvi — Build the work tool you keep waiting on",
    description: "Step-by-step build guides for senior professionals. Self-paced, with an AI coach to unblock you. One shipped tool at the end.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F7F6F3] text-[#1C1917]">
        <GoogleAnalytics />
        <MetaPixel />
        <PricingViewTracker />
        <PurchaseTracker />
        <CookieBanner />
        <TikTokPixel />
        <AttributionCapture />
        {children}
      </body>
    </html>
  );
}
