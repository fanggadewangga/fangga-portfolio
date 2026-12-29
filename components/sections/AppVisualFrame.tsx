import React from "react";
import type { ShippedApp } from "@/types";

export interface AppVisualFrameProps {
  app: ShippedApp;
}

/**
 * Subtle warm Mistral sunset hairline accent crowning the showcase frame.
 */
export function WarmSunsetHairline() {
  const stops = ["#ffaf01", "#ff8204", "#fa500f", "#e51300"];

  return (
    <div aria-hidden="true" className="grid grid-cols-4 w-full h-1">
      {stops.map((color, idx) => (
        <span key={`${color}-${idx}`} style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}

/**
 * Clean Mistral-framed Google Play Store Screenshot Gallery with spacious,
 * responsive rounded phone mockups and zero noisy package-ID clutter.
 */
export function AppVisualFrame({ app }: AppVisualFrameProps) {
  const { screenshots } = app.storeListing;
  const isTwoUp = screenshots.length === 2;

  return (
    <div
      data-testid="store-gallery-frame"
      className="relative overflow-hidden rounded-none border border-[var(--border-hairline)] bg-[var(--surface-showcase)]"
    >
      <WarmSunsetHairline />

      {/* Spacious Warm Stone Canvas with Crisp, High-Readability Rounded Phone Mockups */}
      <div className="p-3 sm:p-4 lg:p-5 bg-[var(--surface-showcase)]">
        <div
          className={`flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-1.5 sm:pb-0 sm:overflow-visible sm:grid sm:gap-3.5 lg:gap-4 ${
            isTwoUp
              ? "sm:grid-cols-2 sm:max-w-[520px] sm:mx-auto sm:gap-5"
              : "sm:grid-cols-3"
          }`}
        >
          {screenshots.map((src, idx) => (
            <figure
              key={src}
              data-testid="store-phone-mockup"
              className="shrink-0 w-[224px] sm:w-auto sm:shrink snap-start rounded-[22px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] p-1.5 shadow-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none"
            >
              <div className="aspect-[9/16] w-full overflow-hidden rounded-[15px] bg-[var(--surface-cream)] flex items-center justify-center">
                <img
                  src={src}
                  alt={`${app.name} store screenshot ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AppVisualFrame;
