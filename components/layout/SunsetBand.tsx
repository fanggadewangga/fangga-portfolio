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

const FOOTER_BANDS = [
  { color: "#ffaf01", heightClass: "h-2.5 sm:h-3" },
  { color: "#ff8204", heightClass: "h-3 sm:h-4" },
  { color: "#fa500f", heightClass: "h-4 sm:h-5" },
  { color: "#e51300", heightClass: "h-5 sm:h-6" },
  { color: "#c4001d", heightClass: "h-6 sm:h-7" },
] as const;

function shouldReduceMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Signature Mistral-inspired warm geometric sunset motif:
 * - "hero-blocks": Autonomous 6-beat modular grid choreography + playful magnetic drag &
 *   click-to-morph interactions on the blocks, diamonds, and 8-bit pixel scenes.
 * - "footer-stripes": 5 stacked horizontal solid bands (#ffaf01 -> #c4001d) for the footer.
 */
export function SunsetBand({ variant, className = "" }: SunsetBandProps) {
  const [entered, setEntered] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      (typeof IntersectionObserver === "undefined" || shouldReduceMotion())
  );
  const [beat, setBeat] = useState<number>(0);
  const [rocketHopCount, setRocketHopCount] = useState<number>(0);
  const [manualDiamondFlip, setManualDiamondFlip] = useState<boolean>(false);

  const noIO = isEnvironmentWithoutIO();

  useEffect(() => {
    if (variant !== "hero-blocks") return;
    if (typeof window === "undefined") return;
    if (shouldReduceMotion() || typeof IntersectionObserver === "undefined") {
      setEntered(true);
      return;
    }

    // Trigger Mistral t=0..500ms corner-anchored scale(0 -> 1) entrance on first paint
    const rafId = window.requestAnimationFrame(() => {
      setEntered(true);
    });

    // Kick off beat 1 after entrance completes, then cycle smoothly across the 6-beat grid choreography
    const initialTimer = window.setTimeout(() => {
      setBeat(1);
    }, 1500);

    const interval = window.setInterval(() => {
      setBeat((prev) => (prev + 1) % 6);
    }, 2300);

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
        className={`w-full flex flex-col rounded-none overflow-hidden ${className}`}
      >
        {FOOTER_BANDS.map((band) => (
          <div
            key={band.color}
            className={`w-full rounded-none ${band.heightClass}`}
            style={{ backgroundColor: band.color }}
          />
        ))}
      </div>
    );
  }

  // Modular grid states across the 6-beat Mistral choreography
  const lowerDiamondSquared =
    manualDiamondFlip ? !(beat === 1 || beat === 2 || beat === 3) : beat === 1 || beat === 2 || beat === 3;
  const rightSupportCollapsed = beat === 2 || beat === 3;
  const topDiamondSquared = manualDiamondFlip ? beat !== 4 : beat === 4;
  const leftBaseSlidOut = beat === 3 || beat === 4;
  const leftStepPopped = beat === 1;

  const smoothTransition =
    "transition-[transform,opacity] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

  const magneticDragProps = noIO
    ? {}
    : {
        drag: true,
        dragSnapToOrigin: true,
        dragElastic: 0.42,
        dragTransition: { bounceStiffness: 340, bounceDamping: 16 },
        whileHover: { scale: 1.06 },
        whileDrag: { scale: 1.12, zIndex: 40 },
      };

  return (
    <div
      data-testid="sunset-hero-blocks"
      data-choreography-beat={beat}
      data-entered={entered ? "true" : "false"}
      className={`pointer-events-none select-none [--hero-cell:56px] sm:[--hero-cell:80px] lg:[--hero-cell:96px] ${className}`}
    >
      {/* Bottom-left Mistral modular column + sliding floor step + playable PixelLaunchpadScene */}
      <div className="absolute left-0 bottom-0 w-48 h-40 sm:w-64 sm:h-52 lg:w-80 lg:h-64 overflow-visible">
        {/* Bottom-left coral-orange base square (draggable with magnetic snap-back) */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-0 left-0 w-[var(--hero-cell)] h-[var(--hero-cell)] z-10"
        >
          <div
            className={`w-full h-full rounded-none origin-bottom-left ${smoothTransition}`}
            style={{
              backgroundColor: "#ff5229",
              transitionDelay: entered && beat === 0 ? "40ms" : "0ms",
              transform: !entered
                ? "translate3d(0, 0, 0) scale(0)"
                : leftBaseSlidOut
                  ? "translate3d(calc(-1 * var(--hero-cell)), 0, 0) scale(1)"
                  : "translate3d(0, 0, 0) scale(1)",
            }}
          />
        </motion.div>

        {/* Upper-left golden-yellow square (draggable with magnetic snap-back) */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-[var(--hero-cell)] left-0 w-[var(--hero-cell)] h-[var(--hero-cell)] z-10"
        >
          <div
            className={`${entered && beat === 0 ? "hero-block-breathe" : ""} w-full h-full rounded-none origin-bottom-left ${smoothTransition}`}
            style={{
              backgroundColor: "#ffaf01",
              transitionDelay: entered && beat === 0 ? "120ms" : "0ms",
              transform: !entered
                ? "translate3d(0, 12px, 0) scale(0)"
                : leftBaseSlidOut
                  ? "translate3d(0, var(--hero-cell), 0) scale(1)"
                  : "translate3d(0, 0, 0) scale(1)",
            }}
          />
        </motion.div>

        {/* Adjacent stepped warm yellow floor block */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-0 left-[var(--hero-cell)] w-[calc(var(--hero-cell)*0.5)] h-[calc(var(--hero-cell)*0.5)] z-10"
        >
          <div
            className={`w-full h-full rounded-none origin-bottom ${smoothTransition}`}
            style={{
              backgroundColor: "#ffaf01",
              transitionDelay: entered && beat === 0 ? "190ms" : "0ms",
              transform: !entered
                ? "translate3d(0, 0, 0) scale(0)"
                : leftBaseSlidOut
                  ? "translate3d(calc(-0.18 * var(--hero-cell)), 0, 0) scaleY(1.2)"
                  : leftStepPopped
                    ? "translate3d(0, 0, 0) scaleY(1.35)"
                    : "translate3d(0, 0, 0) scaleY(1)",
            }}
          />
        </motion.div>

        {/* Original 8-bit launchpad sprite — draggable & click-to-hop rocket launch! */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          onClick={(e) => {
            e.stopPropagation();
            setRocketHopCount((prev) => prev + 1);
          }}
          animate={
            rocketHopCount > 0 && !noIO
              ? { y: [0, -26, 0] }
              : undefined
          }
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          title="Drag or click to boost rocket"
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-0 left-[calc(var(--hero-cell)*1.55)] z-20"
        >
          <div
            className={`origin-bottom ${smoothTransition}`}
            style={{
              transitionDelay: entered && beat === 0 ? "260ms" : "0ms",
              opacity: entered ? 1 : 0,
              transform: !entered
                ? "translate3d(0, 18px, 0) scale(0.85)"
                : leftBaseSlidOut
                  ? "translate3d(calc(-0.22 * var(--hero-cell)), 0, 0) scale(1)"
                  : leftStepPopped
                    ? "translate3d(0, -6px, 0) scale(1)"
                    : "translate3d(0, 0, 0) scale(1)",
            }}
          >
            <PixelLaunchpadScene className="w-16 h-12 sm:w-20 sm:h-[60px] lg:w-28 lg:h-[84px]" />
          </div>
        </motion.div>
      </div>

      {/* Bottom-right Mistral modular column + collapsible support + playable morphing coral diamonds + PixelDeviceOrbitScene */}
      <div className="absolute right-0 bottom-0 w-52 h-48 sm:w-72 sm:h-64 lg:w-96 lg:h-80 overflow-visible">
        {/* Bottom-right amber anchor square */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-0 right-0 w-[var(--hero-cell)] h-[var(--hero-cell)] z-10"
        >
          <div
            className={`w-full h-full rounded-none origin-bottom-right ${smoothTransition}`}
            style={{
              backgroundColor: "#ff8204",
              transitionDelay: entered && beat === 0 ? "60ms" : "0ms",
              transform: !entered ? "scale(0)" : "scale(1)",
            }}
          />
        </motion.div>

        {/* Middle-right golden-yellow support square */}
        <div
          className={`absolute bottom-[var(--hero-cell)] right-0 w-[var(--hero-cell)] h-[var(--hero-cell)] rounded-none origin-bottom ${smoothTransition}`}
          style={{
            backgroundColor: "#ffaf01",
            transitionDelay: entered && beat === 0 ? "140ms" : "0ms",
            transform: !entered
              ? "scaleY(0)"
              : rightSupportCollapsed
                ? "scaleY(0)"
                : "scaleY(1)",
            opacity: !entered || rightSupportCollapsed ? 0 : 1,
          }}
        />

        {/* Top coral-orange diamond: draggable + click to morph 45deg <-> 0deg! */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          onClick={(e) => {
            e.stopPropagation();
            setManualDiamondFlip((prev) => !prev);
          }}
          title="Drag or click to morph diamond"
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-[calc(var(--hero-cell)*2+10px)] right-[calc(var(--hero-cell)*0.16)] w-[calc(var(--hero-cell)*0.68)] h-[calc(var(--hero-cell)*0.68)] z-20"
        >
          <div
            data-testid="sunset-golden-diamond"
            className={`hero-diamond-rock w-full h-full rounded-none rotate-45 ${smoothTransition}`}
            style={{
              backgroundColor: "#ff5229",
              animation: "none",
              transitionDelay: entered && beat === 0 ? "220ms" : "0ms",
              transform: !entered
                ? "translate3d(0, 20px, 0) rotate(45deg) scale(0)"
                : rightSupportCollapsed
                  ? "translate3d(0, var(--hero-cell), 0) rotate(45deg) scale(1)"
                  : topDiamondSquared
                    ? "translate3d(0, 6px, 0) rotate(0deg) scale(1.24)"
                    : "translate3d(0, 0, 0) rotate(45deg) scale(1)",
            }}
          />
        </motion.div>

        {/* Lower coral-orange diamond: draggable + click to morph! */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          onClick={(e) => {
            e.stopPropagation();
            setManualDiamondFlip((prev) => !prev);
          }}
          title="Drag or click to morph diamond"
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-[10px] right-[calc(var(--hero-cell)*1.16)] w-[calc(var(--hero-cell)*0.58)] h-[calc(var(--hero-cell)*0.58)] z-20"
        >
          <div
            data-testid="sunset-floor-diamond"
            className={`hero-diamond-rock-alt w-full h-full rounded-none rotate-45 ${smoothTransition}`}
            style={{
              backgroundColor: "#ff5229",
              animation: "none",
              transitionDelay: entered && beat === 0 ? "180ms" : "0ms",
              transform: !entered
                ? "translate3d(16px, 16px, 0) rotate(45deg) scale(0)"
                : lowerDiamondSquared
                  ? "translate3d(0, 4px, 0) rotate(0deg) scale(1.22)"
                  : "translate3d(0, 0, 0) rotate(45deg) scale(1)",
            }}
          />
        </motion.div>

        {/* Original 8-bit device orbit sprite — draggable magnetic playground toy */}
        <motion.div
          data-hero-interactive="true"
          {...magneticDragProps}
          title="Drag pixel workspace"
          className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute bottom-0 right-[calc(var(--hero-cell)*1.95)] z-20"
        >
          <div
            className={`origin-bottom ${smoothTransition}`}
            style={{
              transitionDelay: entered && beat === 0 ? "280ms" : "0ms",
              opacity: entered ? 1 : 0,
              transform: !entered
                ? "translate3d(0, 18px, 0) scale(0.85)"
                : lowerDiamondSquared
                  ? "translate3d(-6px, 0, 0) scale(1)"
                  : "translate3d(0, 0, 0) scale(1)",
            }}
          >
            <PixelDeviceOrbitScene className="w-16 h-12 sm:w-20 sm:h-[60px] lg:w-28 lg:h-[84px]" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default SunsetBand;
