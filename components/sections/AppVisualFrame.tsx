import React from "react";
import type { ShippedApp } from "@/types";

export interface AppVisualFrameProps {
  app: ShippedApp;
}

/**
 * Stepped Mistral-inspired warm pixel-mosaic corner tiles (#ffaf01 -> #e51300).
 */
function PixelCornerMosaic({
  position,
}: {
  position: "top-right" | "bottom-left";
}) {
  const posClass =
    position === "top-right" ? "top-0 right-0" : "bottom-0 left-0 rotate-180";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute ${posClass} grid grid-cols-4 grid-rows-4 w-12 h-12`}
    >
      <span className="bg-transparent" />
      <span style={{ backgroundColor: "#ffaf01" }} />
      <span style={{ backgroundColor: "#ff8204" }} />
      <span style={{ backgroundColor: "#ff5229" }} />
      <span className="bg-transparent" />
      <span className="bg-transparent" />
      <span style={{ backgroundColor: "#ff8204" }} />
      <span style={{ backgroundColor: "#ff5229" }} />
      <span className="bg-transparent" />
      <span className="bg-transparent" />
      <span className="bg-transparent" />
      <span style={{ backgroundColor: "#e51300" }} />
      <span className="bg-transparent" />
      <span className="bg-transparent" />
      <span className="bg-transparent" />
      <span style={{ backgroundColor: "#e51300" }} />
    </div>
  );
}

/**
 * Stepped warm Mistral sunset accent bar framing the top and bottom of the showcase canvas.
 */
function WarmSunsetAccentStrip({ reversed = false }: { reversed?: boolean }) {
  const stops = reversed
    ? ["#e51300", "#ff5229", "#ff8204", "#ffaf01"]
    : ["#ffaf01", "#ff8204", "#ff5229", "#e51300"];

  return (
    <div aria-hidden="true" className="grid grid-cols-4 w-full h-1.5">
      {stops.map((color, idx) => (
        <span key={`${color}-${idx}`} style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}

/**
 * Clean Mistral-framed Google Play Store Listing Screenshot Gallery.
 */
export function AppVisualFrame({ app }: AppVisualFrameProps) {
  const { screenshots, packageId, publisher, storeLabel } = app.storeListing;
  const isTwoUp = screenshots.length === 2;

  return (
    <div
      data-testid="store-gallery-frame"
      className="relative overflow-hidden rounded-none border border-[var(--border-hairline)] bg-[var(--surface-showcase)]"
    >
      <WarmSunsetAccentStrip />

      {/* Architectural Warm Parchment Canvas with Real Play Store Screenshots */}
      <div
        className="relative p-4 sm:p-6 bg-[var(--surface-showcase)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <PixelCornerMosaic position="top-right" />
        <PixelCornerMosaic position="bottom-left" />

        <div
          className={`relative z-10 flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 sm:pb-0 sm:overflow-visible sm:grid sm:gap-4 ${
            isTwoUp
              ? "sm:grid-cols-2 sm:max-w-[460px] sm:mx-auto"
              : "sm:grid-cols-3"
          }`}
        >
          {screenshots.map((src, idx) => (
            <figure
              key={src}
              className="shrink-0 w-[196px] sm:w-auto sm:shrink snap-start border border-[var(--border-secondary)] bg-[var(--surface-primary)] p-1.5 shadow-none transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none"
            >
              <div className="aspect-[9/16] w-full overflow-hidden bg-[var(--surface-cream)] flex items-center justify-center">
                <img
                  src={src}
                  alt={`${app.name} Google Play Store screenshot ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      <WarmSunsetAccentStrip reversed />

      {/* Compact Store Metadata Strip */}
      <div
        data-testid="store-metadata-strip"
        className="border-t border-[var(--border-hairline)] bg-[var(--surface-primary)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px]"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="w-2 h-2 shrink-0 bg-[var(--accent-orange)]"
          />
          <span className="uppercase tracking-wider text-[var(--ink-primary)] shrink-0">
            {storeLabel}
          </span>
          <span aria-hidden="true" className="text-[var(--border-secondary)]">
            /
          </span>
          <span className="text-[var(--ink-secondary)] truncate">
            {packageId}
          </span>
        </div>
        <span className="text-[var(--ink-muted)] truncate">{publisher}</span>
      </div>
    </div>
  );
}

export default AppVisualFrame;
