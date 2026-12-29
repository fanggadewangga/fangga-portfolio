"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HERO_DATA, RESUME_URL } from "@/data/portfolio";
import { MistralSwapArrow } from "@/components/layout/PixelMotifs";
import { PixelInlineFlagSprite } from "@/components/layout/PixelSprites";
import { HeroGraphicArt } from "@/components/layout/HeroGraphicArt";
import { SunsetBand } from "@/components/layout/SunsetBand";
import {
  MISTRAL_EASE,
  MISTRAL_POP_EASE,
  MistralHeadlineReveal,
  isEnvironmentWithoutIO,
} from "@/components/motion/MistralMotion";

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [craneX, setCraneX] = useState<number | null>(null);
  const [craneInteractive, setCraneInteractive] = useState<boolean>(false);

  // Initialize pixel-accurate resting right position without triggering a mount glide
  useEffect(() => {
    const syncInitialCrane = () => {
      const stageEl = stageRef.current;
      if (!stageEl) return;
      const clawWidth =
        window.innerWidth >= 1024 ? 112 : window.innerWidth >= 640 ? 84 : 70;
      const rightPad = window.innerWidth >= 640 ? 40 : 16;
      setCraneX((prev) =>
        prev === null
          ? Math.max(16, Math.round(stageEl.clientWidth - clawWidth - rightPad))
          : Math.min(prev, Math.max(16, Math.round(stageEl.clientWidth - clawWidth - 16)))
      );
    };
    syncInitialCrane();
    window.addEventListener("resize", syncInitialCrane);
    return () => window.removeEventListener("resize", syncInitialCrane);
  }, []);

  // Mistral-style interactive click-to-move top crane claw (ignores clicks on links/buttons)
  const handleStageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) return;
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const rect = stageEl.getBoundingClientRect();
    const clawHalf = window.innerWidth >= 1024 ? 56 : window.innerWidth >= 640 ? 42 : 35;
    const clampedX = Math.max(
      16,
      Math.min(rect.width - clawHalf * 2 - 16, event.clientX - rect.left - clawHalf)
    );
    setCraneInteractive(true);
    setCraneX(Math.round(clampedX));
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] flex flex-col"
    >
      {/* Full-height architectural hairline framing container (xl+) */}
      <div
        ref={stageRef}
        onClick={handleStageClick}
        className="relative flex-1 flex flex-col justify-center w-full max-w-7xl mx-auto xl:border-x xl:border-[var(--border-hairline)]"
      >
        {/* Clean restrained Mistral-inspired pixel ceiling cluster, click-to-move crane claw & scroll cue */}
        <HeroGraphicArt craneX={craneX} craneAnimate={craneInteractive} />

        {/* Clean, airy editorial stage with Mistral split-word masked headline choreography */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 pt-20 sm:pt-24 lg:pt-28 pb-40 sm:pb-52 lg:pb-56">
          <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
            {/* Editorial Mistral-framed Studio Portrait Identity Badge */}
            <motion.div
              data-testid="hero-portrait-badge"
              initial={
                isEnvironmentWithoutIO()
                  ? false
                  : { opacity: 0, y: 14, scale: 0.94 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.04, ease: MISTRAL_POP_EASE }}
              className="mb-5 sm:mb-6 inline-flex items-center gap-3.5 pl-1.5 pr-4 py-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)]"
            >
              <span className="relative block w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-[6px] overflow-hidden border border-[var(--border-secondary)] bg-[var(--surface-invert)]">
                <img
                  src="/assets/images/user-avatar.jpg"
                  alt="Fa'iq Arya Dewangga portrait"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-2 h-2 bg-[var(--accent-orange)]"
                />
              </span>
              <div className="text-left leading-tight">
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">
                  Hi, I&apos;m{" "}
                  <span className="font-display font-medium text-[var(--ink-primary)]">
                    {HERO_DATA.name}
                  </span>
                </p>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  INDONESIA &middot; 5 SHIPPED APPS
                </p>
              </div>
            </motion.div>

            {/* Monumental Display Headline + inline animated waving pixel flag sprite */}
            <h1 className="font-display font-medium tracking-[-0.025em] text-[38px] sm:text-[58px] lg:text-[78px] leading-[1.03] text-[var(--ink-primary)] max-w-4xl">
              <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5">
                <MistralHeadlineReveal text="Software" delay={0.08} immediate />
                <motion.span
                  className="inline-flex items-center"
                  initial={
                    isEnvironmentWithoutIO()
                      ? false
                      : { opacity: 0, scale: 0, rotate: -14 }
                  }
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    duration: 0.52,
                    delay: 0.16,
                    ease: MISTRAL_POP_EASE,
                  }}
                >
                  <PixelInlineFlagSprite
                    size={48}
                    className="align-middle -mt-1 sm:-mt-1.5 w-8 h-8 sm:w-11 sm:h-11 lg:w-12 lg:h-12"
                  />
                </motion.span>
                <MistralHeadlineReveal text="Engineer" delay={0.2} immediate />
              </span>
              <span className="block mt-1 sm:mt-1.5">
                <MistralHeadlineReveal
                  text="building mobile & web products."
                  delay={0.26}
                  stagger={0.05}
                  immediate
                />
              </span>
            </h1>

            {/* Centered action row: availability pill + above-the-fold Resume PDF CTA */}
            <motion.div
              initial={
                isEnvironmentWithoutIO() ? false : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.42, ease: MISTRAL_EASE }}
              className="mt-9 sm:mt-11 w-full flex flex-wrap items-center justify-center gap-3"
            >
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
                <MistralSwapArrow
                  direction="right"
                  size={9}
                  className="text-[var(--accent-orange)]"
                />
              </a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-resume-cta"
                className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] hover:bg-[var(--surface-secondary)] text-xs sm:text-[13px] font-medium text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
              >
                <span>Resume PDF</span>
                <MistralSwapArrow
                  direction="up-right"
                  size={11}
                  className="text-[var(--ink-secondary)]"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Large sculptural stepped sunset monoliths + Mistral 6-beat grid choreography */}
      <SunsetBand variant="hero-blocks" />
    </section>
  );
}

export default HeroSection;
