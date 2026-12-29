import React from "react";
import { PixelArrowTrail } from "@/components/layout/PixelMotifs";
import {
  PixelCraneClawScene,
  PixelStickerCodeCube,
  PixelStickerMobile,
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
 * - Subtle Mistral /brand/-style architectural grid + oversized tonal warm checkerboard tiles
 * - Subtle top-left architectural drafting arc + 4x4px rail intersection dots
 * - Upper-left stepped ceiling cluster + hanging pixel node (24:18 exact proportion)
 * - Upper-right interactive click-to-move 8-bit mechanical pixel crane claw (28:34 exact proportion)
 * - Floating die-cut pixel engineering stickers in wide desktop margins (xl+)
 * - Bottom-center animated cascading 3-chevron pixel scroll trail (`v v v`)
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
      {/* Subtle Mistral /research/-style architectural grid backdrop */}
      <div className="mistral-bg-grid absolute inset-0 opacity-45" />

      {/* Oversized soft tonal checkerboard tiles inspired by mistral.ai/brand/ */}
      <div className="hidden md:block absolute top-14 left-12 w-36 h-36 bg-[var(--surface-secondary)] opacity-60" />
      <div className="hidden md:block absolute top-44 left-48 w-28 h-28 bg-[var(--surface-secondary)] opacity-45" />
      <div className="hidden md:block absolute top-20 right-20 w-40 h-40 bg-[var(--surface-secondary)] opacity-55" />
      <div className="hidden lg:block absolute top-60 right-60 w-24 h-24 bg-[var(--surface-secondary)] opacity-40" />

      {/* Subtle Mistral-style top-left large drafting arc */}
      <div className="hidden md:block absolute -top-[420px] -left-[260px] w-[620px] h-[620px] rounded-full border border-[var(--border-hairline)] opacity-80" />

      {/* Signature 4x4px Mistral architectural intersection dots on outer vertical rails */}
      <span className="hidden xl:block absolute top-[200px] -left-[2px] w-1 h-1 bg-[var(--ink-primary)]" />
      <span className="hidden xl:block absolute bottom-[220px] -right-[2px] w-1 h-1 bg-[var(--ink-primary)]" />

      {/* Floating die-cut pixel engineering stickers in outer desktop margins (zero overlap with center copy) */}
      <div className="hidden xl:block absolute top-[220px] left-10 pixel-sticker-float">
        <PixelStickerMobile size={52} />
      </div>
      <div className="hidden xl:block absolute top-[248px] right-10 pixel-sticker-float-alt">
        <PixelStickerCodeCube size={52} />
      </div>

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

      {/* Bottom-center cascading 3-chevron pixel scroll trail between stepped sunset monoliths */}
      <div className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 opacity-85">
        <span className="w-px h-5 bg-[var(--border-secondary)]" />
        <PixelArrowTrail direction="down" size={8} />
      </div>
    </div>
  );
}

export default HeroGraphicArt;
