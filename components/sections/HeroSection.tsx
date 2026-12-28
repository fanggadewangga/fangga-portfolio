import React from "react";
import { HERO_DATA, RESUME_URL } from "@/data/portfolio";
import { DraftingArc, PixelChevron } from "@/components/layout/PixelMotifs";
import { PixelInlinePhoneSprite } from "@/components/layout/PixelSprites";
import { SunsetBand } from "@/components/layout/SunsetBand";
import {
  AnimatedDownloadArrow,
  RevealItem,
} from "@/components/motion/MistralMotion";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex flex-col"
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

      {/* Full-height architectural hairline framing container (xl+) */}
      <div className="relative flex-1 flex flex-col justify-between w-full max-w-7xl mx-auto xl:border-x xl:border-[var(--border-hairline)]">
        {/* Top architectural coordinate bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-6 sm:px-10 py-3 border-b border-[var(--border-hairline)]">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            {HERO_DATA.eyebrow}
          </p>
          <span className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 bg-[var(--accent-orange)] pixel-blink-step"
            />
            <span>05 SHIPPED · ID &amp; JP</span>
          </span>
        </div>

        {/* Sculptural editorial stage with generous breathing room above stepped monoliths */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 pt-12 sm:pt-16 lg:pt-20 pb-36 sm:pb-48 lg:pb-52">
          <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center">
            {/* Personal greeting from original hero, refined in Mistral editorial cadence */}
            <RevealItem delay={0.01}>
              <p className="mb-4 sm:mb-5 text-sm sm:text-base text-[var(--ink-secondary)]">
                Hi, I&apos;m{" "}
                <span className="font-display font-medium text-[var(--ink-primary)]">
                  {HERO_DATA.name}
                </span>
              </p>
            </RevealItem>

            {/* Monumental Display Headline blending original Mobile Developer identity + Mistral inline pixel sprite */}
            <RevealItem delay={0.04}>
              <h1 className="font-display font-medium tracking-[-0.025em] text-[38px] sm:text-[56px] lg:text-[76px] leading-[1.03] text-[var(--ink-primary)] max-w-4xl">
                <span className="inline-flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3">
                  <span>Mobile</span>
                  <PixelInlinePhoneSprite
                    size={44}
                    className="align-middle -mt-1 sm:-mt-1.5 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12"
                  />
                  <span>Developer</span>
                </span>
                <span className="block mt-1 sm:mt-1.5">
                  building scalable apps.
                </span>
              </h1>
            </RevealItem>

            {/* Clean personal positioning line inspired by original hero */}
            <RevealItem delay={0.09}>
              <p className="mt-5 sm:mt-6 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-xl">
                {HERO_DATA.subheadline}
              </p>
            </RevealItem>

            {/* Minimal Action Row */}
            <RevealItem delay={0.14}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                >
                  <span>View shipped work</span>
                  <PixelChevron
                    direction="right"
                    size={10}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                >
                  <span>Resume PDF</span>
                  <AnimatedDownloadArrow size={14} />
                </a>
              </div>
            </RevealItem>

            {/* Mistral-style Offset / Floating Announcement Card */}
            <RevealItem delay={0.2} className="mt-8 sm:mt-10 w-full flex justify-center lg:justify-end lg:pr-12">
              <a
                href="#work"
                data-testid="hero-announcement-card"
                className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-[6px] bg-[var(--surface-primary)] border border-[var(--border-hairline)] shadow-none hover:border-[var(--border-secondary)] text-xs sm:text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
              >
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[#18181b] font-mono text-[10px] font-medium uppercase tracking-wider shrink-0">
                  LIVE
                </span>
                <span className="text-left">
                  <strong className="font-medium text-[var(--ink-primary)]">
                    MuslimPath
                  </strong>{" "}
                  &middot; Google Play
                </span>
                <PixelChevron
                  direction="right"
                  size={9}
                  className="text-[var(--accent-orange)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </RevealItem>
          </div>
        </div>
      </div>

      {/* Large sculptural stepped sunset monoliths + animated 8-bit rooftop scenes */}
      <SunsetBand variant="hero-blocks" />
    </section>
  );
}

export default HeroSection;
