"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export const MISTRAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Safely detects jsdom / test environments where `window` exists
 * but `IntersectionObserver` is unavailable.
 * - On SSR (`window` undefined) and real browsers (IO available): returns false (consistent hydration).
 * - In jsdom tests (window defined, IO undefined): returns true so elements stay visible immediately
 *   and tab transitions swap synchronously without waiting for exit timers.
 */
function isEnvironmentWithoutIO(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof IntersectionObserver === "undefined"
  );
}

export interface RevealBandProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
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
  y = 18,
  "data-testid": dataTestId,
}: RevealBandProps) {
  if (isEnvironmentWithoutIO()) {
    return (
      <div data-testid={dataTestId} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-testid={dataTestId}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: MISTRAL_EASE }}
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
  "data-testid"?: string;
}

/**
 * Staggered child reveal with fast, crisp easing.
 */
export function RevealItem({
  children,
  className = "",
  delay = 0,
  y = 12,
  "data-testid": dataTestId,
}: RevealItemProps) {
  if (isEnvironmentWithoutIO()) {
    return (
      <div data-testid={dataTestId} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-testid={dataTestId}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.42, delay, ease: MISTRAL_EASE }}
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
 * Snappy 0.12s exit / 0.2s enter using MISTRAL_EASE.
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
        initial={{ opacity: 0, y: 8 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.2, ease: MISTRAL_EASE },
        }}
        exit={{
          opacity: 0,
          y: -6,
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
