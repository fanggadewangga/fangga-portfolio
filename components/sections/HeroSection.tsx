import React from "react";
import { HERO_DATA } from "@/data/portfolio";
import { DraftingArc, PixelChevron } from "@/components/layout/PixelMotifs";
import { PixelInlinePhoneSprite } from "@/components/layout/PixelSprites";
import { HeroGraphicArt } from "@/components/layout/HeroGraphicArt";
import { SunsetBand } from "@/components/layout/SunsetBand";
import { RevealItem } from "@/components/motion/MistralMotion";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex flex-col"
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

      {/* Clean animated Mistral-inspired architectural graphics + top crane claw ("capit") */}
      <HeroGraphicArt />

      {/* Full-height architectural hairline framing container (xl+) */}
      <div className="relative flex-1 flex flex-col justify-center w-full max-w-7xl mx-auto xl:border-x xl:border-[var(--border-hairline)]">
        {/* Clean, airy editorial stage with breathing room for top crane & bottom stepped monoliths */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 pt-24 sm:pt-28 lg:pt-32 pb-36 sm:pb-48 lg:pb-56">
          <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
            {/* Personal greeting from original hero */}
            <RevealItem delay={0.01}>
              <p className="mb-4 sm:mb-5 text-sm sm:text-base text-[var(--ink-secondary)]">
                Hi, I&apos;m{" "}
                <span className="font-display font-medium text-[var(--ink-primary)]">
                  {HERO_DATA.name}
                </span>
              </p>
            </RevealItem>

            {/* Monumental Display Headline: broader Software & Mobile Engineer identity + inline animated pixel sprite */}
            <RevealItem delay={0.05}>
              <h1 className="font-display font-medium tracking-[-0.025em] text-[38px] sm:text-[58px] lg:text-[78px] leading-[1.03] text-[var(--ink-primary)] max-w-4xl">
                <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5">
                  <span>Software</span>
                  <PixelInlinePhoneSprite
                    size={48}
                    className="align-middle -mt-1 sm:-mt-1.5 w-8 h-8 sm:w-11 sm:h-11 lg:w-12 lg:h-12"
                  />
                  <span>Engineer</span>
                </span>
                <span className="block mt-1 sm:mt-1.5">
                  building mobile &amp; web products.
                </span>
              </h1>
            </RevealItem>

            {/* Single clean availability & collaboration status pill (instead of a single app chip) */}
            <RevealItem
              delay={0.12}
              className="mt-10 sm:mt-12 w-full flex justify-center lg:justify-end lg:pr-10"
            >
              <a
                href="#contact"
                data-testid="hero-announcement-card"
                className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-[6px] bg-[var(--surface-primary)] border border-[var(--border-hairline)] shadow-none hover:border-[var(--border-secondary)] text-xs sm:text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
              >
                <span className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[#18181b] font-mono text-[10px] font-medium uppercase tracking-wider shrink-0">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-[#18181b] pixel-blink-step"
                  />
                  <span>AVAILABLE</span>
                </span>
                <span className="text-left">
                  <strong className="font-medium text-[var(--ink-primary)]">
                    Open to collaborate
                  </strong>{" "}
                  &middot; Mobile, KMP &amp; Web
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
