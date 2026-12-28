import React from "react";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustLogoStrip } from "@/components/sections/TrustLogoStrip";
import { KineticStatementBand } from "@/components/sections/KineticStatementBand";
import { ShippedWorkSection } from "@/components/sections/ShippedWorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { GoDeeperSection } from "@/components/sections/GoDeeperSection";
import { AboutEditorialSection } from "@/components/sections/AboutEditorialSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--surface-primary)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-3 focus:py-2 focus:rounded-[6px] focus:bg-[var(--cta-bg)] focus:text-[var(--cta-ink)] focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>
      <SiteNavbar />
      <main id="main-content">
        <HeroSection />
        <TrustLogoStrip />
        <KineticStatementBand />
        <ShippedWorkSection />
        <ExperienceSection />
        <CapabilitiesSection />
        <GoDeeperSection />
        <AboutEditorialSection />
        <ArchiveSection />
      </main>
      <SiteFooter />
    </div>
  );
}
