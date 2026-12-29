"use client";

import React from "react";
import { motion } from "framer-motion";
import { PixelArrowTrail } from "@/components/layout/PixelMotifs";
import {
  PixelCraneClawScene,
  PixelStickerCodeCube,
  PixelStickerMobile,
  PixelStickerSparkChip,
  PixelStickerSparkStar,
  PixelTopClusterScene,
} from "@/components/layout/PixelSprites";
import {
  MISTRAL_POP_EASE,
  isEnvironmentWithoutIO,
} from "@/components/motion/MistralMotion";

export interface HeroGraphicArtProps {
  /** Optional ref to Hero stage container for bounding draggable stickers */
  stageRef?: React.RefObject<HTMLDivElement | null>;
  /** Optional horizontal click target (px relative to container left) for Mistral click-to-move crane */
  craneX?: number | null;
  /** Enables horizontal glide transition only after user interaction (prevents initial hydration glide) */
  craneAnimate?: boolean;
  /** Triggers crane claw descent & grip pulse when user clicks the stage */
  craneGrabbing?: boolean;
}

interface DraggableStickerItem {
  id: string;
  label: string;
  badgeColor: string;
  positionClass: string;
  floatClass: string;
  delay: number;
  renderSprite: () => React.ReactNode;
}

const HERO_PLAYGROUND_STICKERS: readonly DraggableStickerItem[] = [
  {
    id: "mobile",
    label: "KOTLIN · iOS",
    badgeColor: "#fa500f",
    positionClass: "top-[168px] left-6 xl:left-10",
    floatClass: "pixel-sticker-float",
    delay: 0.22,
    renderSprite: () => <PixelStickerMobile size={52} />,
  },
  {
    id: "code",
    label: "SWIFT · RUST",
    badgeColor: "#2a9afb",
    positionClass: "top-[184px] right-6 xl:right-10",
    floatClass: "pixel-sticker-float-alt",
    delay: 0.3,
    renderSprite: () => <PixelStickerCodeCube size={52} />,
  },
  {
    id: "chip",
    label: "COMPOSE · KMP",
    badgeColor: "#ff8204",
    positionClass: "top-[328px] left-10 xl:left-20",
    floatClass: "pixel-sticker-float-alt",
    delay: 0.38,
    renderSprite: () => <PixelStickerSparkChip size={46} />,
  },
  {
    id: "star",
    label: "NEXT.JS · AI",
    badgeColor: "#44ba82",
    positionClass: "top-[336px] right-10 xl:right-20",
    floatClass: "pixel-sticker-float",
    delay: 0.44,
    renderSprite: () => <PixelStickerSparkStar size={48} />,
  },
];

/**
 * Interactive Mistral-inspired Hero playground & architectural graphic framing:
 * - Subtle Mistral /brand/-style architectural grid + parallax tonal warm checkerboard tiles
 * - Upper-left stepped ceiling cluster + hanging pixel node (24:18 exact proportion)
 * - Upper-right interactive click-to-move & drop-grab 8-bit pixel crane claw (28:34 exact proportion)
 * - 4 draggable die-cut pixel engineering stickers with Figma-style Mistral /brand/ selection badges
 * - Bottom-center cascading 3-chevron pixel scroll trail (`v v v`) + subtle playground hint
 */
export function HeroGraphicArt({
  stageRef,
  craneX = null,
  craneAnimate = false,
  craneGrabbing = false,
}: HeroGraphicArtProps) {
  const noIO = isEnvironmentWithoutIO();

  return (
    <div
      data-testid="hero-graphic-art"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Mistral /research/-style architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="mistral-bg-grid absolute inset-0 opacity-45"
      />

      {/* Oversized soft tonal checkerboard tiles inspired by mistral.ai/brand/ with subtle pointer parallax */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-14 left-12 w-36 h-36 bg-[var(--surface-secondary)] opacity-60 transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{
          transform: "translate3d(calc(var(--hx, 0px) * -0.5), calc(var(--hy, 0px) * -0.5), 0)",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-44 left-48 w-28 h-28 bg-[var(--surface-secondary)] opacity-45 transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{
          transform: "translate3d(calc(var(--hx, 0px) * 0.4), calc(var(--hy, 0px) * 0.4), 0)",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-20 right-20 w-40 h-40 bg-[var(--surface-secondary)] opacity-55 transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{
          transform: "translate3d(calc(var(--hx, 0px) * 0.6), calc(var(--hy, 0px) * -0.4), 0)",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-60 right-60 w-24 h-24 bg-[var(--surface-secondary)] opacity-40 transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{
          transform: "translate3d(calc(var(--hx, 0px) * -0.4), calc(var(--hy, 0px) * 0.5), 0)",
        }}
      />

      {/* Subtle Mistral-style top-left large drafting arc with subtle parallax */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute -top-[420px] -left-[260px] w-[620px] h-[620px] rounded-full border border-[var(--border-hairline)] opacity-80 transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{
          transform: "translate3d(calc(var(--hx, 0px) * 0.35), calc(var(--hy, 0px) * 0.35), 0)",
        }}
      />

      {/* Signature 4x4px Mistral architectural intersection dots on outer vertical rails */}
      <span
        aria-hidden="true"
        className="hidden xl:block absolute top-[200px] -left-[2px] w-1 h-1 bg-[var(--ink-primary)]"
      />
      <span
        aria-hidden="true"
        className="hidden xl:block absolute bottom-[220px] -right-[2px] w-1 h-1 bg-[var(--ink-primary)]"
      />

      {/* 4 Playable, Draggable Die-Cut Pixel Stickers (inspired by mistral.ai/brand/ & /research/) */}
      {HERO_PLAYGROUND_STICKERS.map((sticker) => (
        <motion.div
          key={sticker.id}
          data-testid={`hero-draggable-sticker-${sticker.id}`}
          data-hero-interactive="true"
          drag={!noIO}
          dragConstraints={stageRef}
          dragElastic={0.22}
          dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
          initial={
            noIO ? false : { opacity: 0, scale: 0.4, y: 18 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.58,
            delay: sticker.delay,
            ease: MISTRAL_POP_EASE,
          }}
          whileHover={{ scale: 1.1 }}
          whileDrag={{ scale: 1.18, zIndex: 40 }}
          className={`group/sticker hidden lg:flex flex-col items-center pointer-events-auto cursor-grab active:cursor-grabbing touch-none absolute z-20 p-2 ${sticker.positionClass}`}
          title={`Drag ${sticker.label}`}
        >
          {/* Figma-style Mistral /brand/ selection frame revealed on hover/drag */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-transparent group-hover/sticker:border-[var(--accent-orange)] transition-colors duration-200"
          >
            <span className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 bg-[var(--accent-orange)] opacity-0 group-hover/sticker:opacity-100 transition-opacity" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[var(--accent-orange)] opacity-0 group-hover/sticker:opacity-100 transition-opacity" />
            <span className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-[var(--accent-orange)] opacity-0 group-hover/sticker:opacity-100 transition-opacity" />
            <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-[var(--accent-orange)] opacity-0 group-hover/sticker:opacity-100 transition-opacity" />
          </span>

          <div className={sticker.floatClass}>{sticker.renderSprite()}</div>

          {/* Collaborative Figma-style color pill (inspired by mistral.ai/brand/) */}
          <span
            aria-hidden="true"
            style={{ backgroundColor: sticker.badgeColor }}
            className="mt-1 px-1.5 py-0.5 rounded-[4px] font-mono text-[11px] font-bold uppercase tracking-wider text-white opacity-0 translate-y-1 group-hover/sticker:opacity-100 group-hover/sticker:translate-y-0 transition-all duration-200 whitespace-nowrap"
          >
            {sticker.label}
          </span>
        </motion.div>
      ))}

      {/* Upper-left stepped ceiling cluster + hanging pixel node (exact 4:3 ratio) */}
      <PixelTopClusterScene className="absolute top-0 left-4 sm:left-10 w-16 h-12 sm:w-24 sm:h-[72px]" />

      {/* Upper-right interactive Mistral click-to-move & drop-grab pixel crane claw (exact 28:34 ratio) */}
      <div
        data-testid="hero-crane-track"
        data-grabbing={craneGrabbing ? "true" : "false"}
        aria-hidden="true"
        className={`absolute top-0 motion-reduce:transition-none ${
          craneAnimate ? "transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]" : ""
        } ${craneGrabbing ? "hero-crane-grab" : ""} ${
          craneX !== null ? "left-0" : "right-4 sm:right-10"
        }`}
        style={
          craneX !== null
            ? { transform: `translate3d(${craneX}px, 0, 0)` }
            : undefined
        }
      >
        <PixelCraneClawScene className="w-[70px] h-[85px] sm:w-[84px] sm:h-[102px] lg:w-[112px] lg:h-[136px]" />
      </div>

      {/* Bottom-center interactive playground hint + cascading 3-chevron pixel scroll trail */}
      <div
        aria-hidden="true"
        className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 opacity-85"
      >
        <span className="hidden lg:inline-block px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] whitespace-nowrap">
          Drag stickers &amp; blocks &middot; Click to move crane
        </span>
        <span className="w-px h-4 bg-[var(--border-secondary)]" />
        <PixelArrowTrail direction="down" size={8} />
      </div>
    </div>
  );
}

export default HeroGraphicArt;
