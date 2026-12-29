import React from "react";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustLogoStrip } from "@/components/sections/TrustLogoStrip";
import { StringsShowcaseSection } from "@/components/sections/StringsShowcaseSection";
import { FormalWorkSection } from "@/components/sections/FormalWorkSection";
import { FreelanceSection } from "@/components/sections/FreelanceSection";
import { PersonalWorksSection } from "@/components/sections/PersonalWorksSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getHomeJsonLd, serializeJsonLd } from "@/lib/seo";

export default function Page() {
  const homeJsonLd = getHomeJsonLd();

  return (
    <div className="flex flex-col min-h-screen bg-[var(--surface-primary)] text-[var(--ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-3 focus:py-2 focus:rounded-[6px] focus:bg-[var(--cta-bg)] focus:text-[var(--cta-ink)] focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>
      <SiteNavbar />
      <main id="main-content">
        {/* Viewport 1 (100svh): Hero + Trust Logo Marquee anchored flush at fold bottom */}
        <div
          data-testid="hero-viewport-fold"
          className="flex flex-col lg:min-h-[calc(100svh-3rem)]"
        >
          <HeroSection />
          <TrustLogoStrip />
        </div>
        <StringsShowcaseSection />
        <FormalWorkSection />
        <FreelanceSection />
        <PersonalWorksSection />
        <ArchiveSection />
        <TechStackSection />
        <EducationSection />
      </main>
      <SiteFooter />
    </div>
  );
}
