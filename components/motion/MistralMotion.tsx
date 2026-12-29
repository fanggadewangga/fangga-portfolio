"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Snappy Mistral Expo-Out curve (matches GSAP power4.out / architectural crispness) */
export const MISTRAL_EASE = [0.16, 1, 0.3, 1] as const;

/** Signature Mistral back-out overshoot curve for card/node pop-ins */
export const MISTRAL_POP_EASE = [0.34, 1.32, 0.64, 1] as const;

/**
 * Safely detects jsdom / test environments where `window` exists
 * but `IntersectionObserver` is unavailable.
 * - On SSR (`window` undefined) and real browsers (IO available): returns false (consistent hydration).
 * - In jsdom tests (window defined, IO undefined): returns true so elements stay visible immediately
 *   and tab transitions swap synchronously without waiting for exit timers.
 */
export function isEnvironmentWithoutIO(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof IntersectionObserver === "undefined"
  );
}

export interface MistralHeroPhraseProps {
  text: string;
  baseDelayMs?: number;
  charStepMs?: number;
  className?: string;
}

/**
 * Signature Mistral Hero H1 Split-Character Kinetic Slot-Roll Reveal
 * (inspired by mistral.ai's <mistral-atom-text-hero-title> rolling character drum).
 * - Preserves exact semantic textContent (no doubled DOM letters; rolling copy uses CSS ::before).
 * - Keeps words intact via whitespace-nowrap wrappers so line breaks never split a word.
 * - Pure GPU-composited CSS keyframes for immediate first-frame playback.
 */
export function MistralHeroPhrase({
  text,
  baseDelayMs = 120,
  charStepMs = 24,
  className = "",
}: MistralHeroPhraseProps) {
  const words = text.split(" ");
  let globalCharIndex = 0;

  return (
    <span className={className} data-mistral-hero-phrase="">
      {words.map((word, wordIdx) => {
        const chars = Array.from(word);
        return (
          <React.Fragment key={`${word}-${wordIdx}`}>
            <span className="inline-flex whitespace-nowrap">
              {chars.map((ch, charIdx) => {
                const idx = globalCharIndex;
                globalCharIndex += 1;
                // Deterministic Mistral-style rolling cadence (~every 2nd/3rd glyph rolls through warm orange)
                const shouldRoll = idx % 3 === 0 || (idx % 5 === 2 && ch !== ".");
                const delayMs = baseDelayMs + idx * charStepMs;

                return (
                  <span
                    key={`${ch}-${charIdx}`}
                    className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
                  >
                    <span
                      data-char={shouldRoll ? ch : undefined}
                      className={
                        shouldRoll
                          ? "inline-block mistral-char-roll"
                          : "inline-block mistral-char-rise"
                      }
                      style={{ animationDelay: `${delayMs}ms` }}
                    >
                      {ch}
                    </span>
                  </span>
                );
              })}
            </span>
            {wordIdx < words.length - 1 ? " " : null}
          </React.Fragment>
        );
      })}
    </span>
  );
}

export interface MistralHeadlineRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Trigger immediately on mount (Hero) vs on scroll into viewport (Sections) */
  immediate?: boolean;
}

/**
 * Signature Mistral masked split-word upward slide reveal:
 * Each word sits inside an overflow-hidden baseline clip mask and snaps crisply
 * from translateY(112%) -> translateY(0%) with staggered architectural pacing.
 */
export function MistralHeadlineReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.045,
  immediate = false,
}: MistralHeadlineRevealProps) {
  if (isEnvironmentWithoutIO()) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(" ");

  return (
    <span className={className} data-mistral-headline="">
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: "112%", opacity: 0.001 }}
              {...(immediate
                ? { animate: { y: "0%", opacity: 1 } }
                : {
                    whileInView: { y: "0%", opacity: 1 },
                    viewport: { once: true, amount: 0.25 },
                  })}
              transition={{
                duration: 0.62,
                delay: delay + idx * stagger,
                ease: MISTRAL_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

export interface RevealBandProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /**
   * "curtain": architectural clip-wipe + crisp vertical settle (default for headers & banners)
   * "lift": transform-only lift without clip-path (safe for overflow-visible / sticky descendants)
   * "pop": Mistral back-out scale pop
   */
  mode?: "curtain" | "lift" | "pop";
  "data-testid"?: string;
}

/**
 * Crisp Mistral-style scroll-reveal container.
 * Relies on the single top-level <MotionConfig reducedMotion="user"> hoisted in ThemeProvider.
 */
export function RevealBand({
  children,
  className = "",
  delay = 0,
  y = 24,
  mode = "curtain",
  "data-testid": dataTestId,
}: RevealBandProps) {
  if (isEnvironmentWithoutIO()) {
    return (
      <div data-testid={dataTestId} className={className}>
        {children}
      </div>
    );
  }

  const initial =
    mode === "pop"
      ? { opacity: 0, y, scale: 0.95 }
      : mode === "lift"
        ? { opacity: 0, y }
        : { opacity: 0, y, clipPath: "inset(-6px -6px 16% -6px)" };

  const target =
    mode === "pop"
      ? { opacity: 1, y: 0, scale: 1 }
      : mode === "lift"
        ? { opacity: 1, y: 0 }
        : { opacity: 1, y: 0, clipPath: "inset(-6px -6px -6px -6px)" };

  return (
    <motion.div
      data-testid={dataTestId}
      className={className}
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: mode === "pop" ? 0.56 : 0.62,
        delay,
        ease: mode === "pop" ? MISTRAL_POP_EASE : MISTRAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

export interface RevealItemProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  mode?: "curtain" | "lift" | "pop";
  "data-testid"?: string;
}

/**
 * Staggered child reveal with Mistral architectural wipe or back-out scale pop.
 */
export function RevealItem({
  children,
  className = "",
  delay = 0,
  y = 20,
  mode = "pop",
  "data-testid": dataTestId,
}: RevealItemProps) {
  if (isEnvironmentWithoutIO()) {
    return (
      <div data-testid={dataTestId} className={className}>
        {children}
      </div>
    );
  }

  const initial =
    mode === "pop"
      ? { opacity: 0, y, scale: 0.94 }
      : mode === "curtain"
        ? { opacity: 0, y, clipPath: "inset(-4px -4px 16% -4px)" }
        : { opacity: 0, y };

  const target =
    mode === "pop"
      ? { opacity: 1, y: 0, scale: 1 }
      : mode === "curtain"
        ? { opacity: 1, y: 0, clipPath: "inset(-4px -4px -4px -4px)" }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      data-testid={dataTestId}
      className={className}
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: mode === "pop" ? 0.52 : 0.56,
        delay,
        ease: mode === "pop" ? MISTRAL_POP_EASE : MISTRAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

export interface PanelTransitionProps {
  panelKey?: string;
  transitionKey?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * AnimatePresence mode="wait" wrapper for crisp tab-panel cross-slide transitions.
 * Snappy 0.12s exit / 0.24s enter using MISTRAL_EASE.
 * Falls back to immediate render in jsdom tests so synchronous tab-click assertions pass cleanly.
 */
export function PanelTransition({
  panelKey,
  transitionKey,
  children,
  className = "",
}: PanelTransitionProps) {
  const activeKey = transitionKey ?? panelKey ?? "panel";

  if (isEnvironmentWithoutIO()) {
    return (
      <div key={activeKey} className={className}>
        {children}
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeKey}
        className={className}
        initial={{ opacity: 0, y: 12, scale: 0.99 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.26, ease: MISTRAL_EASE },
        }}
        exit={{
          opacity: 0,
          y: -8,
          transition: { duration: 0.12, ease: MISTRAL_EASE },
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export interface AnimatedDownloadArrowProps {
  size?: number;
  className?: string;
}

/**
 * Subtle Mistral-style downward bounce arrow triggered on parent `.group` hover/focus.
 */
export function AnimatedDownloadArrow({
  size = 14,
  className = "",
}: AnimatedDownloadArrowProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <g className="download-arrow-bounce">
        <path
          d="M7 1.75V9.25M7 9.25L3.75 6M7 9.25L10.25 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </g>
      <path
        d="M2.25 12H11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
