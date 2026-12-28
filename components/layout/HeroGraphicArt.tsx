import React from "react";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import {
  PixelCraneClawScene,
  PixelTopClusterScene,
} from "@/components/layout/PixelSprites";

/**
 * Clean, lightweight Mistral-inspired architectural vector & graphic animations
 * framing the Hero without adding text clutter:
 * - Upper-right animated 8-bit mechanical pixel crane claw ("capit") + upper-left stepped cluster
 * - Subtle orthogonal drafting rails with gliding 4px square anchor nodes
 * - Left-mid minimalist warm signal equalizer bars
 * - Right-mid architectural rotating reticle & orbiting warm square
 * - Bottom-center quiet scroll-down graphic cue
 */
export function HeroGraphicArt() {
  return (
    <div
      data-testid="hero-graphic-art"
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Upper-left stepped ceiling cluster + hanging pixel node */}
      <PixelTopClusterScene className="absolute top-0 left-3 sm:left-10 lg:left-16 w-16 h-12 sm:w-24 sm:h-[72px] lg:w-28 lg:h-[84px]" />

      {/* Upper-right Mistral-inspired animated pixel crane claw ("capit") */}
      <PixelCraneClawScene className="absolute top-0 right-3 sm:right-10 lg:right-20 w-20 h-24 sm:w-28 sm:h-32 lg:w-32 lg:h-40" />

      {/* Subtle horizontal architectural drafting line with gliding square vertex */}
      <div className="hidden md:block absolute top-14 left-0 right-0 h-px bg-[var(--border-hairline)] opacity-70">
        <span className="hero-node-glide absolute -top-[2px] left-0 w-[5px] h-[5px] bg-[var(--accent-orange)]" />
      </div>

      {/* Left-mid clean kinetic geometric signal bars (desktop lg+) */}
      <div className="hidden lg:flex flex-col items-start gap-2 absolute left-8 xl:left-12 top-1/2 -translate-y-1/2">
        <div className="flex items-end gap-1.5 h-10 p-2 border border-[var(--border-hairline)] bg-[var(--surface-primary)]">
          <span
            className="hero-bar-wave w-1.5 bg-[var(--accent-yellow)]"
            style={{ height: "42%", animationDelay: "0s" }}
          />
          <span
            className="hero-bar-wave w-1.5 bg-[var(--accent-amber)]"
            style={{ height: "78%", animationDelay: "0.2s" }}
          />
          <span
            className="hero-bar-wave w-1.5 bg-[var(--accent-orange)]"
            style={{ height: "56%", animationDelay: "0.4s" }}
          />
          <span
            className="hero-bar-wave w-1.5 bg-[var(--accent-crimson)]"
            style={{ height: "92%", animationDelay: "0.6s" }}
          />
          <span
            className="hero-bar-wave w-1.5 bg-[var(--accent-amber)]"
            style={{ height: "48%", animationDelay: "0.8s" }}
          />
        </div>
        <div className="flex items-center gap-1.5 pl-0.5">
          <span className="w-1.5 h-1.5 bg-[var(--accent-orange)] pixel-blink-step" />
          <span className="w-8 h-px bg-[var(--border-secondary)]" />
        </div>
      </div>

      {/* Right-mid clean architectural drafting reticle & orbiting square (desktop lg+) */}
      <div className="hidden lg:flex items-center justify-center absolute right-8 xl:right-12 top-1/2 -translate-y-1/2 w-16 h-16">
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          {/* Outer hairline guide square */}
          <rect
            x="4"
            y="4"
            width="56"
            height="56"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
          {/* Crosshair hairlines */}
          <line
            x1="32"
            y1="0"
            x2="32"
            y2="64"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="32"
            x2="64"
            y2="32"
            stroke="var(--border-hairline)"
            strokeWidth="1"
          />
          {/* Slowly rotating inner architectural diamond */}
          <g className="hero-reticle-spin" style={{ transformOrigin: "32px 32px" }}>
            <rect
              x="21"
              y="21"
              width="22"
              height="22"
              stroke="var(--border-secondary)"
              strokeWidth="1"
            />
            <rect x="29" y="18" width="6" height="6" fill="#ffaf01" />
          </g>
          {/* Center pulsing orange vertex */}
          <rect
            x="30"
            y="30"
            width="4"
            height="4"
            fill="#fa500f"
            className="pixel-blink-step"
          />
        </svg>
      </div>

      {/* Bottom-center minimal scroll cue between the stepped sunset monoliths */}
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
