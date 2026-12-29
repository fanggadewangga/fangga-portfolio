"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PixelDeviceOrbitScene,
  PixelLaunchpadScene,
} from "@/components/layout/PixelSprites";
import { isEnvironmentWithoutIO } from "@/components/motion/MistralMotion";

export interface SunsetBandProps {
  variant: "hero-blocks" | "footer-stripes";
  className?: string;
}

/**
 * Segmented architectural mosaic cells for the footer bottom bar
 * (original horizontal segmented blueprint strip — distinct from stacked rainbow bands).
 */
const FOOTER_MOSAIC_SEGMENTS = [
  { id: "obsidian-1", color: "#151524", flex: 3 },
  { id: "amber", color: "#ffaf01", flex: 2 },
  { id: "orange", color: "#fa500f", flex: 2 },
  { id: "cobalt", color: "#2a9afb", flex: 1.5 },
  { id: "emerald", color: "#10b981", flex: 1 },
  { id: "obsidian-2", color: "#151524", flex: 4 },
] as const;

const PLATFORM_BARS = [
  { id: "android", label: "ANDROID", color: "#10b981", widthClass: "w-28 sm:w-36 lg:w-44" },
  { id: "kmp", label: "KMP · iOS", color: "#fa500f", widthClass: "w-24 sm:w-32 lg:w-40" },
  { id: "web", label: "WEB · AI", color: "#2a9afb", widthClass: "w-20 sm:w-28 lg:w-36" },
] as const;

function shouldReduceMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Original "Fangga Engineering Workbench" interactive architectural graphic band:
 * - "hero-blocks": Draggable architectural blueprint plinth + clickable rocket launchpad (left)
 *   and interactive multi-platform telemetry bar stack + rotatable build node + device orbit (right).
 * - "footer-stripes": Single crisp horizontal segmented architectural mosaic bar.
 */
export function SunsetBand({ variant, className = "" }: SunsetBandProps) {
  const [entered, setEntered] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      (typeof IntersectionObserver === "undefined" || shouldReduceMotion())
  );
  const [beat, setBeat] = useState<number>(0);
  const [rocketHopCount, setRocketHopCount] = useState<number>(0);
  const [activePlatformIdx, setActivePlatformIdx] = useState<number>(0);

  const noIO = isEnvironmentWithoutIO();

  useEffect(() => {
    if (variant !== "hero-blocks") return;
    if (typeof window === "undefined") return;
    if (shouldReduceMotion() || typeof IntersectionObserver === "undefined") {
      setEntered(true);
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      setEntered(true);
    });

    const initialTimer = window.setTimeout(() => {
      setBeat(1);
    }, 1500);

    const interval = window.setInterval(() => {
      setBeat((prev) => (prev + 1) % 6);
    }, 2400);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [variant]);

  if (variant === "footer-stripes") {
    return (
      <div
        data-testid="sunset-footer-stripes"
        aria-hidden="true"
        className={`w-full h-2.5 flex flex-row divide-x divide-[var(--border-invert)] rounded-none overflow-hidden ${className}`}
      >
        {FOOTER_MOSAIC_SEGMENTS.map((seg) => (
          <div
            key={seg.id}
            style={{ backgroundColor: seg.color, flexGrow: seg.flex }}
            className="h-full"
          />
        ))}
      </div>
    );
  }

  const smoothTransition =
    "transition-[transform,opacity] duration-[720ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

  const magneticDragProps = noIO
    ? {}
    : {
        drag: true,
        dragSnapToOrigin: true,
        dragElastic: 0.42,
        dragTransition: { bounceStiffness: 340, bounceDamping: 16 },
        whileHover: { scale: 1.05 },
        whileDrag: { scale: 1.1, zIndex: 40 },
      };

  const highlightedBar = (activePlatformIdx + beat) % PLATFORM_BARS.length;

  return (
    <div
      data-testid="sunset-hero-blocks"
      data-choreography-beat={beat}
      data-entered={entered ? "true" : "false"}
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Bottom-left: Architectural Blueprint Plinth + Draggable Coordinate Dock + Click-to-Launch Rocket */}
      <div className="absolute left-0 bottom-0 w-60 h-36 sm:w-80 sm:h-44 lg:w-96 lg:h-52 overflow-visible">
        {/* Stepped Obsidian Blueprint Base Module */}
        <motion.div
          data-hero-interactive="true"
          data-testid="hero-blueprint-plinth"
          {...magneticDragProps}
          title="Drag blueprint module"
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-0 left-0 z-10"
        >
          <div
            className={`w-32 sm:w-40 lg:w-48 h-14 sm:h-16 lg:h-20 bg-[var(--surface-invert)] border-t border-r border-[var(--border-invert)] p-2.5 sm:p-3 flex flex-col justify-between origin-bottom-left ${smoothTransition}`}
            style={{
              transform: !entered ? "translate3d(-16px, 24px, 0) scale(0.9)" : "translate3d(0, 0, 0) scale(1)",
              opacity: entered ? 1 : 0,
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-invert-muted)]">
                SYS · 0{beat + 1}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-[#10b981] pixel-blink-step" />
                <span className="w-1.5 h-1.5 bg-[#ffaf01]" />
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[var(--ink-invert)]">
                ID · JP SHIP
              </span>
              <span className="h-1.5 w-8 bg-[var(--accent-orange)]" />
            </div>
          </div>
        </motion.div>

        {/* Upper-left Warm Amber Drafting Accent Tab */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          title="Drag accent block"
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-14 sm:bottom-16 lg:bottom-20 left-0 z-10"
        >
          <div
            className={`w-14 sm:w-16 lg:w-20 h-6 sm:h-7 bg-[var(--accent-orange)] border-t border-r border-[var(--surface-brand-border)] flex items-center justify-center origin-bottom-left ${smoothTransition}`}
            style={{
              transitionDelay: "90ms",
              transform: !entered
                ? "scaleY(0)"
                : beat % 2 === 1
                  ? "translate3d(6px, 0, 0) scaleY(1)"
                  : "translate3d(0, 0, 0) scaleY(1)",
            }}
          >
            <span className="font-mono text-[11px] font-bold text-white tracking-wider">
              v26
            </span>
          </div>
        </motion.div>

        {/* Draggable & Click-to-Boost 8-bit Launchpad Rocket perched cleanly beside plinth */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          onClick={(e) => {
            e.stopPropagation();
            setRocketHopCount((prev) => prev + 1);
          }}
          animate={
            rocketHopCount > 0 && !noIO ? { y: [0, -28, 0] } : undefined
          }
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          title="Drag or click to boost rocket"
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-0 left-32 sm:left-40 lg:left-48 z-20"
        >
          <div
            className={`origin-bottom ${smoothTransition}`}
            style={{
              transitionDelay: "180ms",
              opacity: entered ? 1 : 0,
              transform: !entered
                ? "translate3d(0, 18px, 0) scale(0.85)"
                : beat === 2
                  ? "translate3d(0, -5px, 0) scale(1)"
                  : "translate3d(0, 0, 0) scale(1)",
            }}
          >
            <PixelLaunchpadScene className="w-16 h-12 sm:w-20 sm:h-[60px] lg:w-24 lg:h-[72px]" />
          </div>
        </motion.div>
      </div>

      {/* Bottom-right: Original Interactive Multi-Platform Stack Bars + Device Orbit Workbench */}
      <div className="absolute right-0 bottom-0 w-64 h-40 sm:w-80 sm:h-48 lg:w-[400px] lg:h-56 overflow-visible flex items-end justify-end">
        {/* Draggable 8-bit Device Orbit Sprite positioned left of the platform stack */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          title="Drag pixel workspace"
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-0 right-32 sm:right-40 lg:right-48 z-20"
        >
          <div
            className={`origin-bottom ${smoothTransition}`}
            style={{
              transitionDelay: "200ms",
              opacity: entered ? 1 : 0,
              transform: !entered
                ? "translate3d(0, 18px, 0) scale(0.85)"
                : "translate3d(0, 0, 0) scale(1)",
            }}
          >
            <PixelDeviceOrbitScene className="w-16 h-12 sm:w-20 sm:h-[60px] lg:w-24 lg:h-[72px]" />
          </div>
        </motion.div>

        {/* 3-Layer Stepped Engineering Platform Telemetry Stack (Click to cycle active layer, drag any bar!) */}
        <div
          data-testid="hero-platform-stack"
          className="relative z-10 flex flex-col items-end gap-1.5 pb-0 pr-0"
        >
          {PLATFORM_BARS.map((bar, idx) => {
            const isHighlighted = idx === highlightedBar;
            return (
              <motion.div
                key={bar.id}
                data-hero-interactive="true"
                {...magneticDragProps}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePlatformIdx(idx);
                }}
                title={`Click or drag ${bar.label} layer`}
                className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none"
              >
                <div
                  className={`${bar.widthClass} h-8 sm:h-9 px-2.5 sm:px-3 border-t border-l border-[var(--border-secondary)] flex items-center justify-between gap-2 origin-right ${smoothTransition} ${
                    isHighlighted
                      ? "bg-[var(--surface-invert)] text-[var(--ink-invert)]"
                      : "bg-[var(--surface-secondary)] text-[var(--ink-primary)]"
                  }`}
                  style={{
                    transitionDelay: `${idx * 70}ms`,
                    opacity: entered ? 1 : 0,
                    transform: !entered
                      ? "translate3d(24px, 0, 0)"
                      : isHighlighted
                        ? "translate3d(-10px, 0, 0)"
                        : "translate3d(0, 0, 0)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: bar.color }}
                    className="w-2 h-2 shrink-0"
                  />
                  <span className="font-mono text-[11px] uppercase tracking-wider truncate">
                    {bar.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default SunsetBand;
