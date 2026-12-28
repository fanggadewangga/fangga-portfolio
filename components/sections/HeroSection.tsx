import React from "react";
import { HERO_DATA, RESUME_URL } from "@/data/portfolio";
import {
  DraftingArc,
  PixelBadgeIcon,
  PixelChevron,
} from "@/components/layout/PixelMotifs";
import { SunsetBand } from "@/components/layout/SunsetBand";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Architectural drafting arcs flanking top corners */}
      <DraftingArc
        corner="top-left"
        size={180}
        className="hidden sm:block pointer-events-none select-none absolute top-0 left-0"
      />
      <DraftingArc
        corner="top-right"
        size={180}
        className="hidden sm:block pointer-events-none select-none absolute top-0 right-0"
      />

      {/* Stepped warm sunset corner blocks + 45deg diamond */}
      <SunsetBand variant="hero-blocks" />

      {/* Centered editorial composition */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10 py-20 sm:py-28 lg:py-36 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)] mb-6">
          {HERO_DATA.eyebrow}
        </p>

        {/* Display Headline */}
        <h1 className="font-display font-medium tracking-[-0.02em] text-[40px] sm:text-[56px] lg:text-[72px] leading-[1.03] text-[var(--ink-primary)] max-w-4xl">
          {HERO_DATA.headline}
          <PixelBadgeIcon
            name="spark"
            size={18}
            className="inline-block align-baseline ml-2.5 text-[var(--accent-orange)]"
          />
        </h1>

        {/* Concise Subtitle */}
        <p className="mt-6 text-base sm:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
          {HERO_DATA.subheadline}
        </p>

        {/* Compact elevated announcement pill */}
        <a
          href="#work"
          className="mt-8 inline-flex items-center gap-2.5 px-3.5 py-2 rounded-[6px] bg-[var(--surface-secondary)] border border-[var(--border-hairline)] hover:border-[var(--border-secondary)] text-xs sm:text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
        >
          <span className="inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[#18181b] font-mono text-[10px] font-medium uppercase tracking-wider">
            LIVE
          </span>
          <span>
            <strong className="font-medium text-[var(--ink-primary)]">
              MuslimPath
            </strong>{" "}
            — Daily Muslim companion now live on Google Play
          </span>
          <PixelChevron
            direction="right"
            size={9}
            className="text-[var(--accent-orange)] shrink-0"
          />
        </a>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
          >
            <span>View shipped work</span>
            <PixelChevron direction="right" size={10} />
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
          >
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
