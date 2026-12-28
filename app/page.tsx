import React from "react";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustLogoStrip } from "@/components/sections/TrustLogoStrip";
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
      <SiteNavbar />
      <HeroSection />
      <TrustLogoStrip />
      <ShippedWorkSection />
      <ExperienceSection />
      <CapabilitiesSection />
      <GoDeeperSection />
      <AboutEditorialSection />
      <ArchiveSection />
      <SiteFooter />
    </div>
  );
}
