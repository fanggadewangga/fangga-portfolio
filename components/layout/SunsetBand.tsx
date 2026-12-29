"use client";

import React, { useEffect, useState } from "react";
import {
  PixelDeviceOrbitScene,
  PixelLaunchpadScene,
} from "@/components/layout/PixelSprites";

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
 * - "hero-blocks": Autonomous 6-beat modular grid choreography modeled directly on
 *   mistral.ai's hero blocks (diamond-to-square morphing, support collapse & drop,
 *   horizontal 1-cell slide & re-stack) paired with original 8-bit pixel scenes.
 * - "footer-stripes": 5 stacked horizontal solid bands (#ffaf01 -> #c4001d) for the footer.
 */
export function SunsetBand({ variant, className = "" }: SunsetBandProps) {
  const [entered, setEntered] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      (typeof IntersectionObserver === "undefined" || shouldReduceMotion())
  );
  const [beat, setBeat] = useState<number>(0);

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

  // Modular grid states across the 6-beat Mistral choreography:
  // Beat 0: Resting formation (entered via Mistral corner-anchored scale(0 -> 1) pop)
  // Beat 1: Lower-right coral diamond morphs 45deg -> 0deg crisp square; left step pops
  // Beat 2: Right yellow support collapses -> top coral diamond drops 1 full grid cell
  // Beat 3: Bottom-left coral block slides off-left -> upper yellow block drops 1 cell & step/sprite glide left
  // Beat 4: Right yellow support rebuilds -> lifts top diamond back up & morphs it to square; lower diamond returns to 45deg
  // Beat 5: Left coral block slides back -> lifts upper yellow block & launchpad back to rest
  const lowerDiamondSquared = beat === 1 || beat === 2 || beat === 3;
  const rightSupportCollapsed = beat === 2 || beat === 3;
  const topDiamondSquared = beat === 4;
  const leftBaseSlidOut = beat === 3 || beat === 4;
  const leftStepPopped = beat === 1;

  const smoothTransition =
    "transition-[transform,opacity] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

  return (
    <div
      data-testid="sunset-hero-blocks"
      data-choreography-beat={beat}
      data-entered={entered ? "true" : "false"}
      aria-hidden="true"
      className={`pointer-events-none select-none [--hero-cell:56px] sm:[--hero-cell:80px] lg:[--hero-cell:96px] ${className}`}
    >
      {/* Bottom-left Mistral modular column + sliding floor step + PixelLaunchpadScene */}
      <div className="absolute left-0 bottom-0 w-48 h-40 sm:w-64 sm:h-52 lg:w-80 lg:h-64 overflow-hidden">
        {/* Bottom-left coral-orange base square (scales in from bottom-left corner, slides off-left on beats 3-4) */}
        <div
          className={`absolute bottom-0 left-0 w-[var(--hero-cell)] h-[var(--hero-cell)] rounded-none origin-bottom-left ${smoothTransition}`}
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

        {/* Upper-left golden-yellow square (scales in staggered, drops 1 full cell down when base slides out) */}
        <div
          className={`${entered && beat === 0 ? "hero-block-breathe" : ""} absolute bottom-[var(--hero-cell)] left-0 w-[var(--hero-cell)] h-[var(--hero-cell)] rounded-none origin-bottom-left ${smoothTransition}`}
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

        {/* Adjacent stepped warm yellow floor block (scales in, slides left on beats 3-4, pops on beat 1) */}
        <div
          className={`absolute bottom-0 left-[var(--hero-cell)] w-[calc(var(--hero-cell)*0.5)] h-[calc(var(--hero-cell)*0.5)] rounded-none origin-bottom ${smoothTransition}`}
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

        {/* Original 8-bit launchpad sprite popping in & gliding smoothly with the left step */}
        <div
          className={`absolute bottom-0 left-[calc(var(--hero-cell)*1.55)] z-10 origin-bottom ${smoothTransition}`}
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
      </div>

      {/* Bottom-right Mistral modular column + collapsing support + morphing 45deg coral diamonds + PixelDeviceOrbitScene */}
      <div className="absolute right-0 bottom-0 w-52 h-48 sm:w-72 sm:h-64 lg:w-96 lg:h-80 overflow-hidden">
        {/* Bottom-right amber anchor square (scales in from bottom-right corner) */}
        <div
          className={`absolute bottom-0 right-0 w-[var(--hero-cell)] h-[var(--hero-cell)] rounded-none origin-bottom-right ${smoothTransition}`}
          style={{
            backgroundColor: "#ff8204",
            transitionDelay: entered && beat === 0 ? "60ms" : "0ms",
            transform: !entered ? "scale(0)" : "scale(1)",
          }}
        />

        {/* Middle-right golden-yellow support square (scales in, collapses on beats 2-3 like Mistral's sq[4]) */}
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

        {/* Top coral-orange diamond: pops in rotated 45deg, drops 1 cell when support collapses, morphs to square on beat 4 */}
        <div
          data-testid="sunset-golden-diamond"
          className={`hero-diamond-rock absolute bottom-[calc(var(--hero-cell)*2+10px)] right-[calc(var(--hero-cell)*0.16)] w-[calc(var(--hero-cell)*0.68)] h-[calc(var(--hero-cell)*0.68)] rounded-none rotate-45 ${smoothTransition}`}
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

        {/* Lower coral-orange diamond: pops in rotated 45deg, morphs smoothly 45deg -> 0deg crisp square on beats 1-3 */}
        <div
          data-testid="sunset-floor-diamond"
          className={`hero-diamond-rock-alt absolute bottom-[10px] right-[calc(var(--hero-cell)*1.16)] w-[calc(var(--hero-cell)*0.58)] h-[calc(var(--hero-cell)*0.58)] rounded-none rotate-45 ${smoothTransition}`}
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

        {/* Original 8-bit device orbit sprite riding cleanly beside the lower morphing block */}
        <div
          className={`absolute bottom-0 right-[calc(var(--hero-cell)*1.95)] z-10 origin-bottom ${smoothTransition}`}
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
      </div>
    </div>
  );
}

export default SunsetBand;
