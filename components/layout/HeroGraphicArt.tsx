import React from "react";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import {
  PixelCraneClawScene,
  PixelTopClusterScene,
} from "@/components/layout/PixelSprites";

/**
 * Restrained, cohesive Mistral-inspired Hero pixel & architectural graphic framing
 * anchored strictly inside the max-w-7xl editorial container:
 * - Upper-left stepped ceiling cluster + hanging pixel node (24:18 exact proportion)
 * - Upper-right animated 8-bit mechanical pixel crane claw (28:34 exact proportion)
 * - Bottom-center quiet scroll-down graphic cue
 */
export function HeroGraphicArt() {
  return (
    <div
      data-testid="hero-graphic-art"
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Upper-left stepped ceiling cluster + hanging pixel node (exact 4:3 ratio) */}
      <PixelTopClusterScene className="absolute top-0 left-4 sm:left-10 w-16 h-12 sm:w-24 sm:h-[72px]" />

      {/* Upper-right animated pixel crane claw (exact 28:34 ratio) */}
      <PixelCraneClawScene className="absolute top-0 right-4 sm:right-10 w-[70px] h-[85px] sm:w-[84px] sm:h-[102px] lg:w-[112px] lg:h-[136px]" />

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
