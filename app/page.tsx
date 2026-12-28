import React from "react";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustLogoStrip } from "@/components/sections/TrustLogoStrip";
import { KineticStatementBand } from "@/components/sections/KineticStatementBand";
import { FormalWorkSection } from "@/components/sections/FormalWorkSection";
import { FreelanceSection } from "@/components/sections/FreelanceSection";
import { PersonalWorksSection } from "@/components/sections/PersonalWorksSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { EducationSection } from "@/components/sections/EducationSection";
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
        <FormalWorkSection />
        <FreelanceSection />
        <PersonalWorksSection />
        <ArchiveSection />
        <CapabilitiesSection />
        <EducationSection />
      </main>
      <SiteFooter />
    </div>
  );
}
