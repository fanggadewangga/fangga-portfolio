import React from "react";
import { ArrowUpRight } from "lucide-react";
import { HERO_DATA, RESUME_URL } from "@/data/portfolio";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import { PixelInlineFlagSprite } from "@/components/layout/PixelSprites";
import { HeroGraphicArt } from "@/components/layout/HeroGraphicArt";
import { SunsetBand } from "@/components/layout/SunsetBand";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex flex-col"
    >
      {/* Full-height architectural hairline framing container (xl+) */}
      <div className="relative flex-1 flex flex-col justify-center w-full max-w-7xl mx-auto xl:border-x xl:border-[var(--border-hairline)]">
        {/* Clean restrained Mistral-inspired pixel ceiling cluster, crane claw & scroll cue */}
        <HeroGraphicArt />

        {/* Clean, airy editorial stage with immediate LCP visibility (zero opacity-0 delay) */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 pt-24 sm:pt-28 lg:pt-32 pb-36 sm:pb-48 lg:pb-56">
          <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
            {/* Personal greeting */}
            <p className="mb-4 sm:mb-5 text-sm sm:text-base text-[var(--ink-secondary)]">
              Hi, I&apos;m{" "}
              <span className="font-display font-medium text-[var(--ink-primary)]">
                {HERO_DATA.name}
              </span>
            </p>

            {/* Monumental Display Headline + inline animated waving pixel flag sprite */}
            <h1 className="font-display font-medium tracking-[-0.025em] text-[38px] sm:text-[58px] lg:text-[78px] leading-[1.03] text-[var(--ink-primary)] max-w-4xl">
              <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5">
                <span>Software</span>
                <PixelInlineFlagSprite
                  size={48}
                  className="align-middle -mt-1 sm:-mt-1.5 w-8 h-8 sm:w-11 sm:h-11 lg:w-12 lg:h-12"
                />
                <span>Engineer</span>
              </span>
              <span className="block mt-1 sm:mt-1.5">
                building mobile &amp; web products.
              </span>
            </h1>

            {/* Centered action row: availability pill + above-the-fold Resume PDF CTA */}
            <div className="mt-10 sm:mt-12 w-full flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                data-testid="hero-announcement-card"
                className="group inline-flex items-center gap-3 min-h-[44px] px-4 py-2 rounded-[6px] bg-[var(--surface-primary)] border border-[var(--border-hairline)] shadow-none hover:border-[var(--border-secondary)] text-xs sm:text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
              >
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider shrink-0">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-[var(--ink-on-accent)] pixel-blink-step"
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
                  className="text-[var(--accent-orange)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                />
              </a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-resume-cta"
                className="group inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] hover:bg-[var(--surface-secondary)] text-xs sm:text-[13px] font-medium text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
              >
                <span>Resume PDF</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--ink-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Large sculptural stepped sunset monoliths + animated 8-bit rooftop scenes */}
      <SunsetBand variant="hero-blocks" />
    </section>
  );
}

export default HeroSection;
