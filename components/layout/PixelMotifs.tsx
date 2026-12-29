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
