import React from "react";

export interface PixelSpriteProps {
  size?: number;
  className?: string;
}

/**
 * Crisp 3-frame animated 8-bit waving pixel flag sprite (sky-blue pole +
 * layered yellow/amber/orange/crimson fluttering pennant) — sits inline in Hero H1.
 */
export function PixelInlineFlagSprite({
  size = 44,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      data-testid="pixel-inline-flag-sprite"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`inline-block select-none ${className}`}
    >
      {/* Crisp blue pixel flagpole & stepped pedestal base */}
      <rect x="3" y="2" width="2" height="11" fill="#2a9afb" />
      <rect x="3" y="2" width="1" height="11" fill="#60a5fa" />
      <rect x="2" y="13" width="4" height="1" fill="#2a9afb" />
      <rect x="1" y="14" width="6" height="1" fill="#1d4ed8" />

      {/* Flag static inner attachment (closest to pole) */}
      <rect x="5" y="2" width="3" height="2" fill="#ffaf01" />
      <rect x="5" y="4" width="3" height="2" fill="#ff8204" />
      <rect x="5" y="6" width="3" height="2" fill="#ff5229" />
      <rect x="5" y="8" width="2" height="1" fill="#e51300" />

      {/* Frame 1 — standard wave */}
      <g className="flag-frame-1">
        <rect x="8" y="2" width="4" height="2" fill="#ffaf01" />
        <rect x="12" y="3" width="3" height="1" fill="#ffaf01" />
        <rect x="8" y="4" width="6" height="2" fill="#ff8204" />
        <rect x="8" y="6" width="5" height="2" fill="#ff5229" />
        <rect x="7" y="8" width="6" height="1" fill="#e51300" />
      </g>

      {/* Frame 2 — mid crest wave */}
      <g className="flag-frame-2">
        <rect x="8" y="3" width="3" height="1" fill="#ffaf01" />
        <rect x="11" y="2" width="4" height="2" fill="#ffaf01" />
        <rect x="8" y="4" width="4" height="2" fill="#ff8204" />
        <rect x="12" y="3" width="3" height="2" fill="#ff8204" />
        <rect x="8" y="6" width="6" height="2" fill="#ff5229" />
        <rect x="7" y="8" width="5" height="1" fill="#e51300" />
      </g>

      {/* Frame 3 — trailing flutter */}
      <g className="flag-frame-3">
        <rect x="8" y="2" width="5" height="1" fill="#ffaf01" />
        <rect x="8" y="3" width="6" height="2" fill="#ff8204" />
        <rect x="13" y="4" width="2" height="2" fill="#ff5229" />
        <rect x="8" y="5" width="5" height="2" fill="#ff5229" />
        <rect x="7" y="7" width="6" height="2" fill="#e51300" />
      </g>
    </svg>
  );
}

/**
 * Crisp animated 8-bit mobile device sprite with blinking warm screen cursor
 * and stepped orange/yellow radio signal waves.
 */
export function PixelInlinePhoneSprite({
  size = 40,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      data-testid="pixel-inline-phone-sprite"
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`inline-block select-none ${className}`}
    >
      {/* Subtle stepped bob on handset */}
      <g className="pixel-bob-step-slow">
        {/* Outer phone chassis */}
        <rect x="3" y="3" width="8" height="1" fill="var(--ink-primary)" />
        <rect x="2" y="4" width="1" height="12" fill="var(--ink-primary)" />
        <rect x="11" y="4" width="1" height="12" fill="var(--ink-primary)" />
        <rect x="3" y="16" width="8" height="1" fill="var(--ink-primary)" />

        {/* Screen background */}
        <rect x="3" y="4" width="8" height="12" fill="var(--surface-cream)" />

        {/* Top speaker notch */}
        <rect x="5" y="5" width="4" height="1" fill="var(--border-secondary)" />

        {/* Warm app header bar */}
        <rect x="4" y="7" width="6" height="2" fill="#fa500f" />

        {/* UI blocks + blinking active cursor */}
        <rect x="4" y="10" width="3" height="2" fill="#ffaf01" />
        <rect
          x="8"
          y="10"
          width="2"
          height="2"
          fill="#ff8204"
          className="pixel-blink-step"
        />
        <rect x="4" y="13" width="4" height="1" fill="var(--ink-muted)" />
        <rect
          x="9"
          y="13"
          width="1"
          height="1"
          fill="#e51300"
          className="pixel-blink-step-delay"
        />

        {/* Home indicator */}
        <rect x="5" y="15" width="4" height="1" fill="var(--ink-primary)" />
      </g>

      {/* Inner stepped signal wave (warm yellow) */}
      <g className="pixel-pulse-step">
        <rect x="13" y="4" width="1" height="1" fill="#ffaf01" />
        <rect x="14" y="5" width="1" height="2" fill="#ffaf01" />
      </g>

      {/* Outer stepped signal wave (signature orange) */}
      <g className="pixel-pulse-step-delay">
        <rect x="13" y="2" width="2" height="1" fill="#fa500f" />
        <rect x="15" y="3" width="1" height="1" fill="#fa500f" />
        <rect x="16" y="4" width="1" height="3" fill="#ff8204" />
      </g>
    </svg>
  );
}

/**
 * Animated 8-bit pixel launchpad & signal-tower + blinking terminal screen
 * perched flush atop the bottom-left stepped sunset monolith terrace.
 * Strictly integer-snapped SVG coordinates.
 */
export function PixelLaunchpadScene({ className = "" }: { className?: string }) {
  return (
    <svg
      data-testid="pixel-launchpad-scene"
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      {/* Left: Animated 8-bit Rocket / Signal Beacon */}
      <g className="pixel-bob-step">
        {/* Beacon tip & nose cone */}
        <rect
          x="10"
          y="2"
          width="2"
          height="2"
          fill="#ffaf01"
          className="pixel-blink-step"
        />
        <rect x="9" y="4" width="4" height="2" fill="#e51300" />
        <rect x="8" y="6" width="6" height="3" fill="#fa500f" />
        {/* Rocket fuselage */}
        <rect x="7" y="9" width="8" height="10" fill="var(--surface-cream)" />
        <rect x="6" y="9" width="1" height="10" fill="var(--ink-primary)" />
        <rect x="15" y="9" width="1" height="10" fill="var(--ink-primary)" />
        <rect x="7" y="19" width="8" height="1" fill="var(--ink-primary)" />
        {/* Porthole window */}
        <rect x="9" y="11" width="4" height="4" fill="#151524" />
        <rect x="10" y="12" width="2" height="2" fill="#ffaf01" />
        {/* Side fins */}
        <rect x="4" y="16" width="2" height="4" fill="#fa500f" />
        <rect x="16" y="16" width="2" height="4" fill="#fa500f" />
      </g>

      {/* Pulsing stepped thruster sparks */}
      <g className="pixel-pulse-step">
        <rect x="9" y="21" width="4" height="2" fill="#ff8204" />
        <rect x="10" y="23" width="2" height="3" fill="#ffaf01" />
      </g>
      <g className="pixel-pulse-step-delay">
        <rect x="8" y="24" width="1" height="2" fill="#fa500f" />
        <rect x="13" y="24" width="1" height="2" fill="#fa500f" />
      </g>

      {/* Launchpad gantry base flush to bottom (y=36) */}
      <rect x="2" y="32" width="18" height="4" fill="var(--ink-primary)" />
      <rect x="4" y="29" width="2" height="3" fill="var(--ink-secondary)" />
      <rect x="16" y="29" width="2" height="3" fill="var(--ink-secondary)" />
      <rect
        x="6"
        y="33"
        width="2"
        height="2"
        fill="#ffaf01"
        className="pixel-blink-step"
      />
      <rect
        x="14"
        y="33"
        width="2"
        height="2"
        fill="#fa500f"
        className="pixel-blink-step-delay"
      />

      {/* Right: Mini 8-bit Pixel Terminal Monitor */}
      <rect x="25" y="16" width="19" height="14" fill="var(--ink-primary)" />
      <rect x="27" y="18" width="15" height="10" fill="#151524" />
      {/* Terminal stand flush to bottom */}
      <rect x="32" y="30" width="5" height="2" fill="var(--ink-secondary)" />
      <rect x="28" y="32" width="13" height="4" fill="var(--ink-primary)" />
      {/* Animated code bars inside terminal (strict integer coordinates) */}
      <rect x="29" y="19" width="5" height="2" fill="#ffaf01" />
      <rect x="35" y="19" width="4" height="2" fill="#fa500f" />
      <rect x="29" y="22" width="8" height="2" fill="#ff8204" />
      <rect
        x="29"
        y="25"
        width="3"
        height="2"
        fill="#fafaf4"
        className="pixel-blink-step"
      />
      {/* Signal antenna on terminal */}
      <rect x="40" y="12" width="2" height="4" fill="var(--ink-primary)" />
      <rect
        x="39"
        y="10"
        width="4"
        height="2"
        fill="#fa500f"
        className="pixel-pulse-step"
      />
    </svg>
  );
}

/**
 * Animated 8-bit pixel compiler/code window + bobbing geometric compass/diamond
 * perched flush atop the bottom-right stepped sunset monolith terrace.
 * Strictly integer-snapped SVG coordinates.
 */
export function PixelDeviceOrbitScene({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      data-testid="pixel-device-orbit-scene"
      viewBox="0 0 48 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      {/* Floating stepped pixel compiler / IDE window */}
      <g className="pixel-bob-step-slow">
        {/* Window border */}
        <rect x="4" y="12" width="24" height="18" fill="var(--ink-primary)" />
        {/* Warm titlebar */}
        <rect x="6" y="14" width="20" height="3" fill="#fa500f" />
        <rect x="7" y="15" width="1" height="1" fill="#ffaf01" />
        <rect x="10" y="15" width="1" height="1" fill="#fafaf4" />
        <rect x="13" y="15" width="1" height="1" fill="#151524" />
        {/* Window canvas */}
        <rect x="6" y="17" width="20" height="11" fill="var(--surface-cream)" />
        {/* Code tokens (strict integer coordinates) */}
        <rect x="8" y="19" width="6" height="2" fill="#fa500f" />
        <rect x="15" y="19" width="7" height="2" fill="var(--ink-secondary)" />
        <rect x="10" y="22" width="8" height="2" fill="#ff8204" />
        <rect
          x="19"
          y="22"
          width="3"
          height="2"
          fill="#ffaf01"
          className="pixel-blink-step"
        />
        <rect x="8" y="25" width="11" height="2" fill="var(--ink-muted)" />
      </g>

      {/* Base plinth flush to bottom (y=36) */}
      <rect x="8" y="32" width="16" height="4" fill="var(--ink-primary)" />
      <rect x="12" y="33" width="8" height="2" fill="#ff8204" />

      {/* Bobbing 8-bit Pixel Compass / Diamond */}
      <g className="pixel-bob-step">
        <rect x="36" y="6" width="2" height="2" fill="#ffaf01" />
        <rect x="34" y="8" width="6" height="2" fill="#ff8204" />
        <rect x="32" y="10" width="10" height="4" fill="#fa500f" />
        <rect x="34" y="14" width="6" height="2" fill="#e51300" />
        <rect x="36" y="16" width="2" height="2" fill="#c4001d" />
        {/* Center pixel core */}
        <rect x="36" y="11" width="2" height="2" fill="#fafaf4" />
      </g>

      {/* Orbiting pixel sparks */}
      <rect
        x="30"
        y="6"
        width="2"
        height="2"
        fill="#ffaf01"
        className="pixel-blink-step"
      />
      <rect
        x="43"
        y="16"
        width="2"
        height="2"
        fill="#fa500f"
        className="pixel-blink-step-delay"
      />
      <rect
        x="36"
        y="24"
        width="2"
        height="8"
        fill="var(--border-secondary)"
      />
      <rect x="32" y="32" width="10" height="4" fill="var(--ink-primary)" />
    </svg>
  );
}

/**
 * Small charming animated 8-bit pixel compass/spark sprite (32px)
 * designed to sit beside PixelFMark atop the footer's SunsetBand.
 */
export function PixelFooterCompassSprite({
  size = 32,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      data-testid="pixel-footer-compass-sprite"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      <g className="pixel-bob-step-slow">
        {/* Outer pixel frame corners */}
        <rect x="5" y="1" width="6" height="1" fill="var(--border-secondary)" />
        <rect x="5" y="14" width="6" height="1" fill="var(--border-secondary)" />
        <rect x="1" y="5" width="1" height="6" fill="var(--border-secondary)" />
        <rect x="14" y="5" width="1" height="6" fill="var(--border-secondary)" />

        {/* Cardinal 4-point compass spark */}
        <rect
          x="7"
          y="2"
          width="2"
          height="4"
          fill="#ffaf01"
          className="pixel-pulse-step"
        />
        <rect
          x="7"
          y="10"
          width="2"
          height="4"
          fill="#e51300"
          className="pixel-pulse-step-delay"
        />
        <rect
          x="2"
          y="7"
          width="4"
          height="2"
          fill="#ff8204"
          className="pixel-pulse-step-delay"
        />
        <rect
          x="10"
          y="7"
          width="4"
          height="2"
          fill="#fa500f"
          className="pixel-pulse-step"
        />

        {/* Diagonal corner pixels */}
        <rect x="5" y="5" width="2" height="2" fill="#fec63a" />
        <rect x="9" y="5" width="2" height="2" fill="#ff8204" />
        <rect x="5" y="9" width="2" height="2" fill="#fa500f" />
        <rect x="9" y="9" width="2" height="2" fill="#e51300" />

        {/* Blinking bright center */}
        <rect
          x="7"
          y="7"
          width="2"
          height="2"
          fill="var(--ink-primary)"
          className="pixel-blink-step"
        />
      </g>
    </svg>
  );
}

/**
 * Mistral-inspired animated 8-bit mechanical pixel crane claw ("capit")
 * mounted flush to the top ceiling rail of the Hero.
 * Stepped vertical descent & discrete pincer grip on a ceiling-anchored cable.
 */
export function PixelCraneClawScene({ className = "" }: { className?: string }) {
  return (
    <svg
      data-testid="pixel-crane-claw-scene"
      width="112"
      height="136"
      viewBox="0 0 28 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none overflow-visible ${className}`}
    >
      {/* Overhead ceiling gantry carriage mounted flush at y=0 */}
      <rect x="7" y="0" width="14" height="2" fill="var(--ink-primary)" />
      <rect x="9" y="2" width="10" height="2" fill="var(--border-secondary)" />
      <rect
        x="10"
        y="0"
        width="2"
        height="1"
        fill="#ffaf01"
        className="pixel-blink-step"
      />
      <rect
        x="16"
        y="0"
        width="2"
        height="1"
        fill="#fa500f"
        className="pixel-blink-step-delay"
      />

      {/* Vertical cable anchored cleanly at top center via fill-box */}
      <rect
        x="13"
        y="4"
        width="2"
        height="16"
        fill="var(--border-secondary)"
        className="hero-crane-cable"
      />
      <rect
        x="14"
        y="4"
        width="1"
        height="16"
        fill="var(--ink-primary)"
        opacity="0.45"
        className="hero-crane-cable"
      />

      {/* Descending claw assembly + gripped sunset pixel block */}
      <g className="hero-crane-assembly">
        {/* Claw actuator head */}
        <rect x="10" y="10" width="8" height="2" fill="var(--ink-primary)" />
        <rect x="11" y="12" width="6" height="2" fill="#fa500f" />
        <rect
          x="13"
          y="10"
          width="2"
          height="1"
          fill="#ffaf01"
          className="pixel-blink-step"
        />

        {/* Left articulated pixel pincer ("capit kiri") */}
        <g className="hero-claw-left" style={{ transformOrigin: "10px 13px" }}>
          <rect x="8" y="13" width="3" height="2" fill="var(--ink-primary)" />
          <rect x="6" y="15" width="2" height="3" fill="var(--ink-primary)" />
          <rect x="6" y="18" width="2" height="3" fill="var(--ink-secondary)" />
          <rect x="8" y="21" width="3" height="2" fill="var(--ink-primary)" />
          <rect x="10" y="20" width="1" height="1" fill="#ff8204" />
        </g>

        {/* Right articulated pixel pincer ("capit kanan") */}
        <g className="hero-claw-right" style={{ transformOrigin: "18px 13px" }}>
          <rect x="17" y="13" width="3" height="2" fill="var(--ink-primary)" />
          <rect x="20" y="15" width="2" height="3" fill="var(--ink-primary)" />
          <rect x="20" y="18" width="2" height="3" fill="var(--ink-secondary)" />
          <rect x="17" y="21" width="3" height="2" fill="var(--ink-primary)" />
          <rect x="17" y="20" width="1" height="1" fill="#ff8204" />
        </g>

        {/* Gripped warm sunset pixel cube */}
        <g className="pixel-pulse-step">
          <rect x="11" y="16" width="6" height="2" fill="#ffaf01" />
          <rect x="11" y="18" width="6" height="2" fill="#ff8204" />
          <rect x="11" y="20" width="6" height="2" fill="#fa500f" />
          <rect x="12" y="17" width="2" height="1" fill="#fff4d2" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Balanced upper-left stepped geometric pixel cluster + pulsing data node
 * anchored flush to the Hero ceiling edge.
 */
export function PixelTopClusterScene({ className = "" }: { className?: string }) {
  return (
    <svg
      data-testid="pixel-top-cluster-scene"
      width="96"
      height="72"
      viewBox="0 0 24 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none ${className}`}
    >
      {/* Stepped ceiling blocks flush at y=0 */}
      <rect x="0" y="0" width="6" height="4" fill="#fa500f" />
      <rect x="6" y="0" width="5" height="3" fill="#ff8204" />
      <rect x="11" y="0" width="4" height="2" fill="#ffaf01" />
      <rect x="0" y="4" width="4" height="3" fill="#e51300" />
      <rect x="4" y="4" width="3" height="2" fill="#ffaf01" />

      {/* Hanging drafting guide line + bobbing pixel node */}
      <rect x="8" y="3" width="1" height="7" fill="var(--border-secondary)" />
      <g className="pixel-bob-step-slow">
        <rect x="6" y="10" width="5" height="5" fill="var(--surface-primary)" />
        <rect x="6" y="10" width="5" height="1" fill="var(--ink-primary)" />
        <rect x="6" y="14" width="5" height="1" fill="var(--ink-primary)" />
        <rect x="6" y="10" width="1" height="5" fill="var(--ink-primary)" />
        <rect x="10" y="10" width="1" height="5" fill="var(--ink-primary)" />
        <rect
          x="8"
          y="12"
          width="1"
          height="1"
          fill="#fa500f"
          className="pixel-blink-step"
        />
      </g>

      {/* Secondary floating micro-pixel */}
      <rect
        x="16"
        y="5"
        width="2"
        height="2"
        fill="#ff8204"
        className="pixel-pulse-step"
      />
      <rect
        x="20"
        y="3"
        width="2"
        height="2"
        fill="#ffaf01"
        className="pixel-pulse-step-delay"
      />
    </svg>
  );
}

/** Compact 20x20 Mistral-style pixel server/work badge crest for Formal Employment */
export function PixelBriefcaseSignalSprite({
  size = 20,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`inline-block shrink-0 select-none ${className}`}
    >
      <rect x="5" y="2" width="6" height="2" fill="var(--ink-primary)" />
      <rect x="2" y="4" width="12" height="10" fill="var(--ink-primary)" />
      <rect x="3" y="5" width="10" height="3" fill="#fa500f" />
      <rect x="3" y="9" width="10" height="4" fill="var(--surface-cream)" />
      <rect x="7" y="7" width="2" height="2" fill="#ffaf01" />
      <rect x="4" y="10" width="2" height="2" fill="#ff8204" className="pixel-blink-step" />
    </svg>
  );
}

/** Compact 22x18 Mistral-style pixel blueprint drafting node for Techie Labs */
export function PixelBlueprintNodeSprite({
  size = 22,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      width={size}
      height={Math.round((size * 16) / 20)}
      viewBox="0 0 20 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`inline-block shrink-0 select-none ${className}`}
    >
      <rect x="1" y="2" width="12" height="12" fill="var(--ink-primary)" />
      <rect x="3" y="4" width="8" height="8" fill="var(--surface-primary)" />
      <rect x="4" y="5" width="4" height="2" fill="#fa500f" />
      <rect x="4" y="8" width="6" height="2" fill="#ffaf01" />
      <rect x="13" y="7" width="3" height="2" fill="var(--border-secondary)" />
      <rect x="16" y="6" width="3" height="4" fill="#fa500f" className="pixel-pulse-step" />
    </svg>
  );
}

/** Compact 18x18 Mistral-style pixel archive index drawer for Earlier Builds */
export function PixelArchiveDrawerSprite({
  size = 18,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`inline-block shrink-0 select-none ${className}`}
    >
      <rect x="2" y="2" width="12" height="12" fill="var(--ink-primary)" />
      <rect x="3" y="3" width="10" height="4" fill="var(--surface-cream)" />
      <rect x="3" y="9" width="10" height="4" fill="var(--surface-cream)" />
      <rect x="6" y="4" width="4" height="2" fill="#ff8204" />
      <rect x="6" y="10" width="4" height="2" fill="#fa500f" className="pixel-blink-step" />
    </svg>
  );
}

/** Compact 20x20 Mistral-style 3x3 animated modular pixel matrix for Tech Stack */
export function PixelMatrixGridSprite({
  size = 20,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`inline-block shrink-0 select-none ${className}`}
    >
      <rect x="1" y="1" width="4" height="4" fill="#ffaf01" />
      <rect x="6" y="1" width="4" height="4" fill="#ff8204" className="pixel-pulse-step" />
      <rect x="11" y="1" width="4" height="4" fill="var(--ink-primary)" />
      <rect x="1" y="6" width="4" height="4" fill="#fa500f" className="pixel-pulse-step-delay" />
      <rect x="6" y="6" width="4" height="4" fill="var(--ink-primary)" />
      <rect x="11" y="6" width="4" height="4" fill="#ffaf01" />
      <rect x="1" y="11" width="4" height="4" fill="var(--ink-primary)" />
      <rect x="6" y="11" width="4" height="4" fill="#e51300" />
      <rect x="11" y="11" width="4" height="4" fill="#fa500f" className="pixel-blink-step" />
    </svg>
  );
}

/** Compact 20x20 Mistral-style pixel trophy crest for Education & Awards */
export function PixelLaurelAwardSprite({
  size = 20,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`inline-block shrink-0 select-none ${className}`}
    >
      <rect x="4" y="2" width="8" height="6" fill="#ffaf01" />
      <rect x="2" y="3" width="2" height="3" fill="#ff8204" />
      <rect x="12" y="3" width="2" height="3" fill="#ff8204" />
      <rect x="6" y="3" width="2" height="2" fill="#fff4d2" className="pixel-blink-step" />
      <rect x="6" y="8" width="4" height="2" fill="#fa500f" />
      <rect x="7" y="10" width="2" height="2" fill="#fa500f" />
      <rect x="4" y="12" width="8" height="2" fill="var(--ink-primary)" />
    </svg>
  );
}

/** Crisp 16x16 pixel award/community row icon replacing generic icons in Education */
export function PixelAwardRowIcon({
  kind,
  className = "",
}: {
  kind: "trophy" | "award" | "users";
  className?: string;
}) {
  if (kind === "trophy") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" aria-hidden="true" className={className}>
        <rect x="4" y="2" width="8" height="6" fill="#ffaf01" />
        <rect x="2" y="3" width="2" height="3" fill="#ff8204" />
        <rect x="12" y="3" width="2" height="3" fill="#ff8204" />
        <rect x="6" y="8" width="4" height="2" fill="#fa500f" />
        <rect x="4" y="12" width="8" height="2" fill="var(--ink-primary)" />
        <rect x="7" y="10" width="2" height="2" fill="#fa500f" />
      </svg>
    );
  }
  if (kind === "award") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" aria-hidden="true" className={className}>
        <rect x="4" y="2" width="8" height="7" fill="#fa500f" />
        <rect x="6" y="4" width="4" height="3" fill="#ffaf01" />
        <rect x="5" y="9" width="2" height="5" fill="#ff8204" />
        <rect x="9" y="9" width="2" height="5" fill="#ff8204" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="4" height="4" fill="#ffaf01" />
      <rect x="9" y="3" width="4" height="4" fill="#fa500f" />
      <rect x="2" y="8" width="6" height="5" fill="var(--ink-primary)" />
      <rect x="8" y="8" width="6" height="5" fill="#ff8204" />
    </svg>
  );
}

/**
 * Die-cut white-bordered floating pixel Mobile Device sticker
 * inspired by Mistral /research/ hero floating pixel stickers (100% original).
 */
export function PixelStickerMobile({
  size = 52,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      data-testid="pixel-sticker-mobile"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none drop-shadow-[0_4px_10px_rgba(24,24,27,0.12)] ${className}`}
    >
      {/* Crisp white die-cut sticker outline */}
      <rect x="4" y="1" width="12" height="18" fill="#ffffff" />
      <rect x="3" y="2" width="14" height="16" fill="#ffffff" />
      {/* Device chassis */}
      <rect x="5" y="2" width="10" height="16" fill="#151524" />
      {/* Vibrant screen */}
      <rect x="6" y="4" width="8" height="11" fill="#fafaf4" />
      {/* App header & warm UI cards */}
      <rect x="6" y="4" width="8" height="3" fill="#fa500f" />
      <rect x="7" y="5" width="3" height="1" fill="#ffaf01" />
      <rect x="7" y="8" width="6" height="2" fill="#2a9afb" />
      <rect x="7" y="11" width="3" height="3" fill="#ffaf01" />
      <rect x="11" y="11" width="2" height="3" fill="#44ba82" className="pixel-blink-step" />
      {/* Home bar */}
      <rect x="8" y="16" width="4" height="1" fill="#ff8204" />
    </svg>
  );
}

/**
 * Die-cut white-bordered floating pixel Code Cube sticker (`< >`)
 * inspired by Mistral /research/ floating geometric pixel stickers.
 */
export function PixelStickerCodeCube({
  size = 52,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      data-testid="pixel-sticker-code-cube"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none drop-shadow-[0_4px_10px_rgba(24,24,27,0.12)] ${className}`}
    >
      {/* Crisp white die-cut sticker outline */}
      <rect x="3" y="2" width="14" height="16" fill="#ffffff" />
      <rect x="2" y="3" width="16" height="14" fill="#ffffff" />
      {/* Cube frame */}
      <rect x="4" y="3" width="12" height="14" fill="#151524" />
      {/* Top warm sunset facet */}
      <rect x="5" y="4" width="10" height="3" fill="#ffaf01" />
      <rect x="10" y="4" width="5" height="3" fill="#ff8204" />
      {/* Front terminal canvas */}
      <rect x="5" y="7" width="10" height="9" fill="#1d4ed8" />
      <rect x="5" y="7" width="10" height="2" fill="#2a9afb" />
      {/* Crisp pixel `< >` brackets */}
      <rect x="7" y="10" width="1" height="1" fill="#ffffff" />
      <rect x="6" y="11" width="1" height="1" fill="#ffffff" />
      <rect x="7" y="12" width="1" height="1" fill="#ffffff" />
      <rect x="12" y="10" width="1" height="1" fill="#ffffff" />
      <rect x="13" y="11" width="1" height="1" fill="#ffffff" />
      <rect x="12" y="12" width="1" height="1" fill="#ffffff" />
      {/* Blinking center orange spark */}
      <rect x="9" y="10" width="2" height="3" fill="#fa500f" className="pixel-blink-step" />
    </svg>
  );
}

/**
 * Die-cut white-bordered pixel Multiplatform Spark Chip sticker for Techie Labs rail.
 */
export function PixelStickerSparkChip({
  size = 44,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      data-testid="pixel-sticker-spark-chip"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none drop-shadow-[0_3px_8px_rgba(24,24,27,0.1)] ${className}`}
    >
      {/* White die-cut border */}
      <rect x="3" y="3" width="14" height="14" fill="#ffffff" />
      {/* Chip pins */}
      <rect x="6" y="1" width="2" height="2" fill="#ff8204" />
      <rect x="12" y="1" width="2" height="2" fill="#fa500f" />
      <rect x="6" y="17" width="2" height="2" fill="#fa500f" />
      <rect x="12" y="17" width="2" height="2" fill="#ff8204" />
      <rect x="1" y="6" width="2" height="2" fill="#ffaf01" />
      <rect x="1" y="12" width="2" height="2" fill="#ff8204" />
      <rect x="17" y="6" width="2" height="2" fill="#ff8204" />
      <rect x="17" y="12" width="2" height="2" fill="#ffaf01" />
      {/* Core body */}
      <rect x="4" y="4" width="12" height="12" fill="#151524" />
      <rect x="6" y="6" width="8" height="8" fill="#fa500f" />
      <rect x="8" y="8" width="4" height="4" fill="#ffaf01" className="pixel-pulse-step" />
      <rect x="9" y="9" width="2" height="2" fill="#ffffff" />
    </svg>
  );
}

/**
 * Die-cut white-bordered pixel Spark Star sticker for Hero interactive playground.
 */
export function PixelStickerSparkStar({
  size = 48,
  className = "",
}: PixelSpriteProps) {
  return (
    <svg
      data-testid="pixel-sticker-spark-star"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`select-none drop-shadow-[0_4px_10px_rgba(24,24,27,0.12)] ${className}`}
    >
      {/* Crisp white die-cut outline */}
      <rect x="7" y="1" width="6" height="18" fill="#ffffff" />
      <rect x="1" y="7" width="18" height="6" fill="#ffffff" />
      <rect x="4" y="4" width="12" height="12" fill="#ffffff" />
      {/* Dark pixel border */}
      <rect x="8" y="2" width="4" height="16" fill="#151524" />
      <rect x="2" y="8" width="16" height="4" fill="#151524" />
      <rect x="5" y="5" width="10" height="10" fill="#151524" />
      {/* Layered warm sunset star rays */}
      <rect x="9" y="3" width="2" height="14" fill="#ffaf01" />
      <rect x="3" y="9" width="14" height="2" fill="#fa500f" />
      <rect x="6" y="6" width="8" height="8" fill="#ff8204" />
      <rect x="7" y="7" width="6" height="6" fill="#ffaf01" />
      <rect x="9" y="9" width="2" height="2" fill="#ffffff" className="pixel-blink-step" />
    </svg>
  );
}

/**
 * Animated 6-column stepped pixel telemetry equalizer (inspired by Mistral /sovereign-ai/ matrix).
 */
export function PixelTelemetryWave({
  className = "",
}: {
  className?: string;
}) {
  const bars = [
    { x: 0, h: 10, fill: "#ffaf01", delay: "0s" },
    { x: 5, h: 14, fill: "#ff8204", delay: "0.2s" },
    { x: 10, h: 8, fill: "#fa500f", delay: "0.4s" },
    { x: 15, h: 16, fill: "#ffaf01", delay: "0.1s" },
    { x: 20, h: 12, fill: "#fa500f", delay: "0.35s" },
    { x: 25, h: 14, fill: "#e51300", delay: "0.55s" },
  ];

  return (
    <svg
      width="29"
      height="16"
      viewBox="0 0 29 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`shrink-0 select-none ${className}`}
    >
      {bars.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={16 - bar.h}
          width="3"
          height={bar.h}
          fill={bar.fill}
          className="matrix-bar-pulse"
          style={{ animationDelay: bar.delay }}
        />
      ))}
    </svg>
  );
}
