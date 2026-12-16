import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { WhyTorvi } from "@/components/landing/WhyTorvi";
import { RolePaths } from "@/components/landing/RolePaths";
import { FourWeekPath } from "@/components/landing/FourWeekPath";
import { WhatYouLeaveWith } from "@/components/landing/WhatYouLeaveWith";
import { Testimonials } from "@/components/landing/Testimonials";
import { StickyBuyBar } from "@/components/landing/StickyBuyBar";
import { FounderNote } from "@/components/landing/FounderNote";
import { Pricing } from "@/components/landing/Pricing";
import { ToolTicker } from "@/components/landing/ToolTicker";
import { ExampleBand } from "@/components/landing/ExampleBand";
import { FAQ } from "@/components/landing/FAQ";
import { LandingCTA } from "@/components/landing/LandingCTA";

export default function LandingPage() {
  return (
    <>
      <Navbar variant="public" />
      <main>
        <Hero />
        <ToolTicker />
        <ExampleBand />
        <WhyTorvi />
        <RolePaths />
        <FourWeekPath />
        <WhatYouLeaveWith />
        <Testimonials />
        <div className="border-t border-[#E7E5E4] bg-white">
          <div className="max-w-page mx-auto px-6 sm:px-10 py-16 md:py-20">
            <FounderNote />
          </div>
        </div>
        <Pricing />
        <FAQ />
        <LandingCTA />
      </main>
      <StickyBuyBar />
      <Footer />
    </>
  );
}
