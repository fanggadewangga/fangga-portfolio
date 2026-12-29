import React from "react";

export interface PixelFMarkProps {
  size?: number;
  monochrome?: boolean;
  flush?: boolean;
  className?: string;
}

/**
 * Original geometric pixel-"F" monogram for Fa'iq Arya Dewangga (Fangga).
 * Integer-snapped pixel grid (viewBox 0 0 16 20, flush 2 2 12 16) with crispEdges,
 * using the 4 warm brand stops (#ffaf01 -> #ff8204 -> #fa500f -> #e51300) or monochrome ink.
 */
export function PixelFMark({
  size = 20,
  monochrome = false,
  flush = false,
  className = "",
}: PixelFMarkProps) {
  const c1 = monochrome ? "currentColor" : "#ffaf01";
  const c2 = monochrome ? "currentColor" : "#ff8204";
  const c3 = monochrome ? "currentColor" : "#fa500f";
  const c4 = monochrome ? "currentColor" : "#e51300";

  const width = flush
    ? Math.round((size * 12) / 16)
    : Math.round((size * 16) / 20);

  return (
    <svg
      width={width}
      height={size}
      viewBox={flush ? "2 2 12 16" : "0 0 16 20"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* Top crossbar */}
      <rect x="2" y="2" width="12" height="3" fill={c1} />
      {/* Upper stem */}
      <rect x="2" y="5" width="3" height="3" fill={c2} />
      {/* Middle crossbar */}
      <rect x="2" y="8" width="9" height="3" fill={c3} />
      {/* Lower stem */}
      <rect x="2" y="11" width="3" height="4" fill={c4} />
      {/* Base block */}
      <rect x="2" y="15" width="3" height="3" fill={c4} />
    </svg>
  );
}

export interface PixelChevronProps {
  direction?: "right" | "down";
  size?: number;
  className?: string;
}

/**
 * Crisp stepped pixel chevron used in CTAs and announcement pills.
 */
export function PixelChevron({
  direction = "right",
  size = 10,
  className = "",
}: PixelChevronProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {direction === "right" ? (
        <>
          <rect x="2" y="1" width="2" height="2" fill="currentColor" />
          <rect x="4" y="3" width="2" height="2" fill="currentColor" />
          <rect x="6" y="4" width="2" height="2" fill="currentColor" />
          <rect x="4" y="5" width="2" height="2" fill="currentColor" />
          <rect x="2" y="7" width="2" height="2" fill="currentColor" />
        </>
      ) : (
        <>
          <rect x="1" y="2" width="2" height="2" fill="currentColor" />
          <rect x="3" y="4" width="2" height="2" fill="currentColor" />
          <rect x="4" y="6" width="2" height="2" fill="currentColor" />
          <rect x="5" y="4" width="2" height="2" fill="currentColor" />
          <rect x="7" y="2" width="2" height="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export interface DraftingArcProps {
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  size?: number;
  tone?: "default" | "brand" | "invert";
  className?: string;
}

/**
 * Architectural 1px quarter-circle drafting arc with 4px solid square anchor vertices.
 */
export function DraftingArc({
  corner = "top-left",
  size = 180,
  tone = "default",
  className = "",
}: DraftingArcProps) {
  const rotationMap: Record<NonNullable<DraftingArcProps["corner"]>, string> = {
    "top-left": "rotate(0 90 90)",
    "top-right": "rotate(90 90 90)",
    "bottom-right": "rotate(180 90 90)",
    "bottom-left": "rotate(270 90 90)",
  };

  const isBrand = tone === "brand";
  const isInvert = tone === "invert";
  const arcStroke = isBrand
    ? "#ffffff"
    : isInvert
      ? "var(--border-invert)"
      : "var(--border-hairline)";
  const arcOpacity = isBrand ? 0.35 : 1;
  const vertexFill = isBrand
    ? "#ffffff"
    : isInvert
      ? "var(--border-invert)"
      : "var(--border-secondary)";
  const vertexOpacity = isBrand ? 0.7 : 1;
  const accentFill = isBrand || isInvert ? "#ffaf01" : "var(--accent-orange)";
  const accentOpacity = isBrand ? 0.95 : isInvert ? 0.85 : 0.65;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <g transform={rotationMap[corner]}>
        {/* Quarter-circle architectural arc */}
        <path
          d="M 16 164 A 148 148 0 0 1 164 16"
          stroke={arcStroke}
          strokeOpacity={arcOpacity}
          strokeWidth="1"
          fill="none"
        />
        {/* 4px solid square anchor vertices */}
        <rect
          x="14"
          y="162"
          width="4"
          height="4"
          fill={vertexFill}
          fillOpacity={vertexOpacity}
          className="arc-vertex-pulse"
        />
        <rect
          x="162"
          y="14"
          width="4"
          height="4"
          fill={vertexFill}
          fillOpacity={vertexOpacity}
          className="arc-vertex-pulse"
          style={{ animationDelay: "1.1s" }}
        />
        <rect
          x="14"
          y="14"
          width="4"
          height="4"
          fill={accentFill}
          fillOpacity={accentOpacity}
          className="arc-vertex-pulse"
          style={{ animationDelay: "0.55s" }}
        />
      </g>
    </svg>
  );
}

export type PixelBadgeIconName =
  | "phone"
  | "compass"
  | "terminal"
  | "layers"
  | "spark";

export interface PixelBadgeIconProps {
  name: PixelBadgeIconName;
  size?: number;
  className?: string;
}

/**
 * Original 12x12 geometric pixel micro-icons (zero external or copyrighted assets).
 */
export function PixelBadgeIcon({
  name,
  size = 14,
  className = "",
}: PixelBadgeIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {name === "spark" && (
        <>
          <rect x="5" y="1" width="2" height="3" fill="currentColor" />
          <rect x="5" y="8" width="2" height="3" fill="currentColor" />
          <rect x="1" y="5" width="3" height="2" fill="currentColor" />
          <rect x="8" y="5" width="3" height="2" fill="currentColor" />
          <rect x="5" y="5" width="2" height="2" fill="currentColor" />
        </>
      )}
      {name === "phone" && (
        <>
          <rect x="3" y="1" width="6" height="1" fill="currentColor" />
          <rect x="3" y="10" width="6" height="1" fill="currentColor" />
          <rect x="2" y="2" width="1" height="8" fill="currentColor" />
          <rect x="9" y="2" width="1" height="8" fill="currentColor" />
          <rect x="5" y="8" width="2" height="1" fill="currentColor" />
        </>
      )}
      {name === "compass" && (
        <>
          <rect x="4" y="1" width="4" height="1" fill="currentColor" />
          <rect x="4" y="10" width="4" height="1" fill="currentColor" />
          <rect x="1" y="4" width="1" height="4" fill="currentColor" />
          <rect x="10" y="4" width="1" height="4" fill="currentColor" />
          <rect x="5" y="5" width="2" height="2" fill="currentColor" />
          <rect x="7" y="3" width="1" height="2" fill="currentColor" />
        </>
      )}
      {name === "terminal" && (
        <>
          <rect x="1" y="2" width="2" height="2" fill="currentColor" />
          <rect x="3" y="4" width="2" height="2" fill="currentColor" />
          <rect x="1" y="6" width="2" height="2" fill="currentColor" />
          <rect x="6" y="8" width="5" height="2" fill="currentColor" />
        </>
      )}
      {name === "layers" && (
        <>
          <rect x="2" y="2" width="8" height="2" fill="currentColor" />
          <rect x="1" y="5" width="10" height="2" fill="currentColor" />
          <rect x="2" y="8" width="8" height="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

/**
 * Signature 4x4px Mistral architectural intersection registration pins
 * aligned to the outer xl:border-x hairline rails.
 */
export function RailPinDots({
  position = "bottom",
  tone = "default",
}: {
  position?: "top" | "bottom";
  tone?: "default" | "invert" | "brand";
}) {
  const yClass = position === "top" ? "-top-[2px]" : "-bottom-[2px]";
  const colorClass =
    tone === "brand"
      ? "bg-white"
      : tone === "invert"
        ? "bg-[var(--accent-yellow)]"
        : "bg-[var(--ink-primary)]";

  return (
    <>
      <span
        aria-hidden="true"
        className={`hidden xl:block pointer-events-none select-none absolute ${yClass} -left-[2px] w-1 h-1 z-20 ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`hidden xl:block pointer-events-none select-none absolute ${yClass} -right-[2px] w-1 h-1 z-20 ${colorClass}`}
      />
    </>
  );
}

/**
 * Restrained 3-step integer pixel warm sunset corner L-accent (24x24).
 */
export function SteppedCornerAccent({
  corner = "bottom-left",
  className = "",
}: {
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const rotationMap = {
    "bottom-left": "rotate(0 12 12)",
    "top-left": "rotate(90 12 12)",
    "top-right": "rotate(180 12 12)",
    "bottom-right": "rotate(270 12 12)",
  } as const;

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g transform={rotationMap[corner]}>
        <rect x="0" y="16" width="8" height="8" fill="#fa500f" />
        <rect x="0" y="8" width="6" height="8" fill="#ff8204" />
        <rect x="8" y="18" width="8" height="6" fill="#ffaf01" />
        <rect x="16" y="20" width="4" height="4" fill="#ffaf01" className="pixel-pulse-step" />
      </g>
    </svg>
  );
}

/**
 * Crisp 12x12 integer-snapped pixel diagonal up-right arrow or plus glyph.
 */
function PixelGlyph({
  direction,
  size = 11,
}: {
  direction: "right" | "up-right" | "plus";
  size?: number;
}) {
  if (direction === "right") {
    return <PixelChevron direction="right" size={size} />;
  }

  if (direction === "plus") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 10 10"
        fill="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="4" y="1" width="2" height="8" fill="currentColor" />
        <rect x="1" y="4" width="8" height="2" fill="currentColor" />
      </svg>
    );
  }

  // Up-right stepped pixel arrow (↗)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="2" width="6" height="2" fill="currentColor" />
      <rect x="8" y="2" width="2" height="6" fill="currentColor" />
      <rect x="6" y="4" width="2" height="2" fill="currentColor" />
      <rect x="4" y="6" width="2" height="2" fill="currentColor" />
      <rect x="2" y="8" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

/**
 * Signature Mistral dual-sliding pixel arrow/plus slot for buttons & links.
 * Triggered automatically by parent `.group` hover or focus-visible.
 */
export function MistralSwapArrow({
  direction = "up-right",
  size = 11,
  tone = "default",
  className = "",
}: {
  direction?: "right" | "up-right" | "plus";
  size?: number;
  tone?: "default" | "invert" | "brand";
  className?: string;
}) {
  const accentClass =
    tone === "invert"
      ? "text-[var(--accent-yellow)]"
      : tone === "brand"
        ? "text-[#18181b]"
        : "text-[var(--accent-orange)]";

  if (direction === "plus") {
    return (
      <span
        aria-hidden="true"
        className={`relative inline-flex items-center justify-center w-4 h-4 shrink-0 overflow-hidden ${className}`}
      >
        <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90 group-hover:text-[var(--accent-orange)] motion-reduce:transition-none motion-reduce:transform-none">
          <PixelGlyph direction="plus" size={size} />
        </span>
      </span>
    );
  }

  const exitClass =
    direction === "right"
      ? "group-hover:translate-x-5 group-focus-visible:translate-x-5"
      : "group-hover:translate-x-4 group-hover:-translate-y-4 group-focus-visible:translate-x-4 group-focus-visible:-translate-y-4";

  const enterStartClass =
    direction === "right"
      ? "-translate-x-5 group-hover:translate-x-0 group-focus-visible:translate-x-0"
      : "-translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0";

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center w-4 h-4 shrink-0 overflow-hidden ${className}`}
    >
      <span
        className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${exitClass}`}
      >
        <PixelGlyph direction={direction} size={size} />
      </span>
      <span
        className={`absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:hidden ${accentClass} ${enterStartClass}`}
      >
        <PixelGlyph direction={direction} size={size} />
      </span>
    </span>
  );
}

/**
 * Cascading 3-chevron animated pixel arrow trail (`> > >` or `v v v`).
 */
export function PixelArrowTrail({
  direction = "right",
  size = 8,
  className = "",
}: {
  direction?: "right" | "down";
  size?: number;
  className?: string;
}) {
  if (direction === "down") {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex flex-col items-center gap-0.5 select-none ${className}`}
      >
        <PixelChevron
          direction="down"
          size={size}
          className="text-[var(--accent-yellow)] pixel-chevron-down-1"
        />
        <PixelChevron
          direction="down"
          size={size}
          className="text-[var(--accent-amber)] pixel-chevron-down-2"
        />
        <PixelChevron
          direction="down"
          size={size}
          className="text-[var(--accent-orange)] pixel-chevron-down-3"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center gap-0.5 select-none ${className}`}
    >
      <PixelChevron
        direction="right"
        size={size}
        className="text-[var(--accent-yellow)] pixel-chevron-wave-1"
      />
      <PixelChevron
        direction="right"
        size={size}
        className="text-[var(--accent-amber)] pixel-chevron-wave-2"
      />
      <PixelChevron
        direction="right"
        size={size}
        className="text-[var(--accent-orange)] pixel-chevron-wave-3"
      />
    </span>
  );
}

/**
 * Signature 4-corner 4x4px registration pin squares (inspired by mistral.ai/research/
 * & mistral.ai/sovereign-ai/ pinned preview frames).
 */
export function PinnedBlueprintCorners({
  tone = "default",
}: {
  tone?: "default" | "invert" | "brand";
}) {
  const colorClass =
    tone === "brand"
      ? "bg-white"
      : tone === "invert"
        ? "bg-[var(--accent-yellow)]"
        : "bg-[var(--ink-primary)]";

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute top-0 left-0 w-1 h-1 z-20 ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute top-0 right-0 w-1 h-1 z-20 ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute bottom-0 left-0 w-1 h-1 z-20 ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute bottom-0 right-0 w-1 h-1 z-20 ${colorClass}`}
      />
    </>
  );
}

/**
 * Stepped diagonal pixel staircase background ornament inspired by mistral.ai/research/
 * model showcase backdrop — integer-aligned cells with gentle staggered warm pulses.
 */
export function DiagonalPixelCascade({
  variant = "warm",
  flip = false,
  className = "",
}: {
  variant?: "warm" | "invert" | "brand";
  flip?: boolean;
  className?: string;
}) {
  const fills =
    variant === "brand"
      ? [
          "rgba(255,255,255,0.22)",
          "rgba(255,255,255,0.16)",
          "rgba(255,175,1,0.38)",
          "rgba(255,255,255,0.28)",
        ]
      : variant === "invert"
        ? [
            "rgba(255,175,1,0.22)",
            "rgba(255,130,4,0.18)",
            "rgba(250,80,15,0.24)",
            "rgba(255,175,1,0.32)",
          ]
        : [
            "rgba(255,175,1,0.26)",
            "rgba(255,130,4,0.22)",
            "rgba(250,80,15,0.20)",
            "rgba(229,19,0,0.16)",
          ];

  return (
    <svg
      width="160"
      height="120"
      viewBox="0 0 160 120"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`pointer-events-none select-none ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      {/* Subtle 20px architectural grid backing */}
      <path
        d="M20 0V120M40 0V120M60 0V120M80 0V120M100 0V120M120 0V120M140 0V120M0 20H160M0 40H160M0 60H160M0 80H160M0 100H160"
        stroke={
          variant === "brand"
            ? "rgba(255,255,255,0.12)"
            : variant === "invert"
              ? "rgba(255,255,255,0.06)"
              : "var(--border-hairline)"
        }
        strokeWidth="1"
      />
      {/* Stepped diagonal pixel stair blocks (exact 20x20 grid cells) */}
      <rect x="120" y="0" width="20" height="20" fill={fills[0]} />
      <rect x="100" y="20" width="20" height="20" fill={fills[1]} className="pixel-pulse-step" />
      <rect x="80" y="40" width="20" height="20" fill={fills[2]} />
      <rect x="60" y="60" width="20" height="20" fill={fills[1]} className="pixel-pulse-step-delay" />
      <rect x="40" y="80" width="20" height="20" fill={fills[3]} />
      {/* Secondary offset stepped accent */}
      <rect x="140" y="40" width="20" height="20" fill={fills[0]} className="pixel-pulse-step-delay" />
      <rect x="120" y="60" width="20" height="20" fill={fills[2]} />
      <rect x="100" y="80" width="20" height="20" fill={fills[0]} />
      {/* Crisp 4px registration vertices */}
      <rect
        x="118"
        y="18"
        width="4"
        height="4"
        fill={variant === "brand" ? "#ffffff" : "var(--accent-orange)"}
        className="arc-vertex-pulse"
      />
      <rect
        x="78"
        y="58"
        width="4"
        height="4"
        fill={variant === "brand" ? "#ffaf01" : "var(--accent-yellow)"}
        className="arc-vertex-pulse"
        style={{ animationDelay: "0.9s" }}
      />
    </svg>
  );
}
