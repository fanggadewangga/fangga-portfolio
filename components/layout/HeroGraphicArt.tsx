import React from "react";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import {
  PixelCraneClawScene,
  PixelTopClusterScene,
} from "@/components/layout/PixelSprites";

export interface HeroGraphicArtProps {
  /** Optional horizontal click target (px relative to container left) for Mistral click-to-move crane */
  craneX?: number | null;
  /** Enables 1.5s horizontal glide transition only after user interaction (prevents initial hydration glide) */
  craneAnimate?: boolean;
}

/**
 * Restrained, cohesive Mistral-inspired Hero pixel & architectural graphic framing
 * anchored strictly inside the max-w-7xl editorial container:
 * - Subtle top-left architectural drafting arc + 4x4px rail intersection dots
 * - Upper-left stepped ceiling cluster + hanging pixel node (24:18 exact proportion)
 * - Upper-right interactive click-to-move 8-bit mechanical pixel crane claw (28:34 exact proportion)
 * - Bottom-center quiet scroll-down graphic cue
 */
export function HeroGraphicArt({
  craneX = null,
  craneAnimate = false,
}: HeroGraphicArtProps) {
  return (
    <div
      data-testid="hero-graphic-art"
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Mistral-style top-left large drafting arc */}
      <div className="hidden md:block absolute -top-[420px] -left-[260px] w-[620px] h-[620px] rounded-full border border-[var(--border-hairline)] opacity-80" />

      {/* Signature 4x4px Mistral architectural intersection dots on outer vertical rails */}
      <span className="hidden xl:block absolute top-[200px] -left-[2px] w-1 h-1 bg-[var(--ink-primary)]" />
      <span className="hidden xl:block absolute bottom-[220px] -right-[2px] w-1 h-1 bg-[var(--ink-primary)]" />

      {/* Upper-left stepped ceiling cluster + hanging pixel node (exact 4:3 ratio) */}
      <PixelTopClusterScene className="absolute top-0 left-4 sm:left-10 w-16 h-12 sm:w-24 sm:h-[72px]" />

      {/* Upper-right interactive Mistral click-to-move pixel crane claw (exact 28:34 ratio) */}
      <div
        data-testid="hero-crane-track"
        className={`absolute top-0 motion-reduce:transition-none ${
          craneAnimate ? "transition-transform duration-[1500ms] ease-in-out" : ""
        } ${craneX !== null ? "left-0" : "right-4 sm:right-10"}`}
        style={
          craneX !== null
            ? { transform: `translate3d(${craneX}px, 0, 0)` }
            : undefined
        }
      >
        <PixelCraneClawScene className="w-[70px] h-[85px] sm:w-[84px] sm:h-[102px] lg:w-[112px] lg:h-[136px]" />
      </div>

      {/* Bottom-center quiet scroll cue between the stepped sunset monoliths */}
      <div className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 opacity-75">
        <span className="w-px h-7 bg-[var(--border-secondary)]" />
        <span className="hero-scroll-cue text-[var(--accent-orange)]">
          <PixelChevron direction="down" size={10} />
        </span>
      </div>
    </div>
  );
}

export default HeroGraphicArt;
