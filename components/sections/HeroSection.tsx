"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HERO_DATA, RESUME_URL } from "@/data/portfolio";
import { MistralSwapArrow } from "@/components/layout/PixelMotifs";
import { PixelInlinePhoneSprite } from "@/components/layout/PixelSprites";
import { HeroGraphicArt } from "@/components/layout/HeroGraphicArt";
import { SunsetBand } from "@/components/layout/SunsetBand";
import {
  MISTRAL_EASE,
  MISTRAL_POP_EASE,
  MistralHeroPhrase,
  isEnvironmentWithoutIO,
} from "@/components/motion/MistralMotion";

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const grabTimerRef = useRef<number | null>(null);
  const [craneX, setCraneX] = useState<number | null>(null);
  const [craneInteractive, setCraneInteractive] = useState<boolean>(false);
  const [craneGrabbing, setCraneGrabbing] = useState<boolean>(false);
  const [titleCycle, setTitleCycle] = useState<number>(0);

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
    return () => {
      window.removeEventListener("resize", syncInitialCrane);
      if (grabTimerRef.current !== null) {
        window.clearTimeout(grabTimerRef.current);
      }
    };
  }, []);

  // Zero-re-render pointer parallax for subtle Mistral background tiles & drafting arc
  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const stageEl = stageRef.current;
    if (!stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    stageEl.style.setProperty("--hx", `${(nx * 24).toFixed(1)}px`);
    stageEl.style.setProperty("--hy", `${(ny * 18).toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    const stageEl = stageRef.current;
    if (!stageEl) return;
    stageEl.style.setProperty("--hx", "0px");
    stageEl.style.setProperty("--hy", "0px");
  };

  // Mistral-style interactive click-to-move & drop-grab top crane claw
  const handleStageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button, [data-hero-interactive='true']")) return;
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

    // Trigger drop-and-grab claw cycle once crane arrives
    if (grabTimerRef.current !== null) {
      window.clearTimeout(grabTimerRef.current);
    }
    setCraneGrabbing(false);
    grabTimerRef.current = window.setTimeout(() => {
      setCraneGrabbing(true);
      grabTimerRef.current = window.setTimeout(() => {
        setCraneGrabbing(false);
      }, 950);
    }, 320);
  };

  return (
    <section
      id="home"
      className="relative flex-1 overflow-x-clip bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] min-h-[560px] sm:min-h-[600px] flex flex-col"
    >
      {/* Full-height architectural hairline framing container (xl+) */}
      <div
        ref={stageRef}
        onClick={handleStageClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex-1 flex flex-col justify-center w-full max-w-7xl mx-auto xl:border-x xl:border-[var(--border-hairline)]"
      >
        {/* Interactive Mistral-inspired pixel ceiling cluster, click-to-move crane claw, draggable stickers & scroll trail */}
        <HeroGraphicArt
          stageRef={stageRef}
          craneX={craneX}
          craneAnimate={craneInteractive}
          craneGrabbing={craneGrabbing}
        />

        {/* Clean, airy editorial stage with Mistral split-character vertical slot-roll headline */}
        <div className="relative z-10 pointer-events-none flex-1 flex flex-col justify-center px-6 sm:px-10 pt-20 sm:pt-24 lg:pt-28 pb-40 sm:pb-52 lg:pb-56">
          <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
            {/* Editorial Mistral-framed Studio Portrait Identity Badge */}
            <motion.div
              data-testid="hero-portrait-badge"
              data-hero-interactive="true"
              initial={
                isEnvironmentWithoutIO()
                  ? false
                  : { opacity: 0, y: 14, scale: 0.94 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.04, ease: MISTRAL_POP_EASE }}
              className="pointer-events-auto mb-5 sm:mb-6 inline-flex items-center gap-3.5 pl-1.5 pr-4 py-1.5 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)]"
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

            {/* Monumental Display Headline with Split-Character Kinetic Reveal & Clickable Device Emblem */}
            <h1
              key={titleCycle}
              className="pointer-events-auto font-display font-medium tracking-[-0.025em] text-[38px] sm:text-[58px] lg:text-[78px] leading-[1.05] text-[var(--ink-primary)] max-w-4xl"
              style={{ fontKerning: "none" }}
            >
              <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5">
                <MistralHeroPhrase text="Software Engineer" baseDelayMs={110} charStepMs={24} />
              </span>{" "}
              <span className="mt-1 sm:mt-1.5 inline-flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3">
                <MistralHeroPhrase
                  text="building mobile & web"
                  baseDelayMs={420}
                  charStepMs={20}
                />
                <button
                  type="button"
                  data-hero-interactive="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    setTitleCycle((c) => c + 1);
                  }}
                  aria-label="Replay headline kinetic animation"
                  title="Click to replay headline animation"
                  className="inline-flex items-center cursor-pointer mistral-flag-pop hover:scale-110 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[6px]"
                  style={{ animationDelay: "520ms" }}
                >
                  <PixelInlinePhoneSprite
                    size={44}
                    className="align-middle w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12"
                  />
                </button>
                <MistralHeroPhrase
                  text="products."
                  baseDelayMs={660}
                  charStepMs={22}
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
              className="pointer-events-auto mt-9 sm:mt-11 w-full flex flex-wrap items-center justify-center gap-3"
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

        {/* Original Fangga workbench plinth & multi-platform stack docked flush inside vertical rails */}
        <SunsetBand variant="hero-blocks" />
      </div>
    </section>
  );
}

export default HeroSection;
