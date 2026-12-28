import React from "react";

export interface PixelSpriteProps {
  size?: number;
  className?: string;
}

/**
 * Crisp animated 8-bit mobile device sprite with blinking warm screen cursor
 * and stepped orange/yellow radio signal waves — sits inline inside Hero H1.
 * 100% original Fangga engineering artwork (zero Mistral M / cat).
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
 * perched flush atop the bottom-left stepped sunset monolith blocks.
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
        <rect x="10" y="2" width="2" height="2" fill="#ffaf01" className="pixel-blink-step" />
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
      <rect x="6" y="33" width="2" height="2" fill="#ffaf01" className="pixel-blink-step" />
      <rect x="14" y="33" width="2" height="2" fill="#fa500f" className="pixel-blink-step-delay" />

      {/* Right: Mini 8-bit Pixel Terminal Monitor */}
      <rect x="25" y="16" width="19" height="14" fill="var(--ink-primary)" />
      <rect x="27" y="18" width="15" height="10" fill="#151524" />
      {/* Terminal stand flush to bottom */}
      <rect x="32" y="30" width="5" height="2" fill="var(--ink-secondary)" />
      <rect x="28" y="32" width="13" height="4" fill="var(--ink-primary)" />
      {/* Animated code bars inside terminal */}
      <rect x="29" y="20" width="5" height="1.5" fill="#ffaf01" />
      <rect x="35" y="20" width="3" height="1.5" fill="#fa500f" />
      <rect x="29" y="23" width="8" height="1.5" fill="#ff8204" />
      <rect
        x="29"
        y="25.5"
        width="3"
        height="1.5"
        fill="#fafaf4"
        className="pixel-blink-step"
      />
      {/* Signal antenna on terminal */}
      <rect x="40" y="12" width="1.5" height="4" fill="var(--ink-primary)" />
      <rect
        x="39.5"
        y="10"
        width="2.5"
        height="2"
        fill="#fa500f"
        className="pixel-pulse-step"
      />
    </svg>
  );
}

/**
 * Animated 8-bit pixel compiler/code window + bobbing geometric compass/diamond
 * perched flush atop the bottom-right stepped sunset monolith blocks.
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
        <rect x="7" y="15" width="1.5" height="1.5" fill="#ffaf01" />
        <rect x="10" y="15" width="1.5" height="1.5" fill="#fafaf4" />
        <rect x="13" y="15" width="1.5" height="1.5" fill="#151524" />
        {/* Window canvas */}
        <rect x="6" y="17" width="20" height="11" fill="var(--surface-cream)" />
        {/* Code tokens */}
        <rect x="8" y="19" width="6" height="1.5" fill="#fa500f" />
        <rect x="15" y="19" width="7" height="1.5" fill="var(--ink-secondary)" />
        <rect x="10" y="22" width="8" height="1.5" fill="#ff8204" />
        <rect
          x="19"
          y="22"
          width="3"
          height="1.5"
          fill="#ffaf01"
          className="pixel-blink-step"
        />
        <rect x="8" y="25" width="11" height="1.5" fill="var(--ink-muted)" />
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
        <rect x="7" y="2" width="2" height="4" fill="#ffaf01" className="pixel-pulse-step" />
        <rect x="7" y="10" width="2" height="4" fill="#e51300" className="pixel-pulse-step-delay" />
        <rect x="2" y="7" width="4" height="2" fill="#ff8204" className="pixel-pulse-step-delay" />
        <rect x="10" y="7" width="4" height="2" fill="#fa500f" className="pixel-pulse-step" />

        {/* Diagonal corner pixels */}
        <rect x="5" y="5" width="2" height="2" fill="#fec63a" />
        <rect x="9" y="5" width="2" height="2" fill="#ff8204" />
        <rect x="5" y="9" width="2" height="2" fill="#fa500f" />
        <rect x="9" y="9" width="2" height="2" fill="#e51300" />

        {/* Blinking bright center */}
        <rect x="7" y="7" width="2" height="2" fill="var(--ink-primary)" className="pixel-blink-step" />
      </g>
    </svg>
  );
}
