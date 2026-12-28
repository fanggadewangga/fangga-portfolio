import React from "react";
import {
  PixelDeviceOrbitScene,
  PixelLaunchpadScene,
} from "@/components/layout/PixelSprites";

export interface SunsetBandProps {
  variant: "hero-blocks" | "footer-stripes";
  className?: string;
}

const FOOTER_BANDS = [
  { color: "#ffaf01", heightClass: "h-2.5 sm:h-3" },
  { color: "#ff8204", heightClass: "h-3 sm:h-4" },
  { color: "#fa500f", heightClass: "h-4 sm:h-5" },
  { color: "#e51300", heightClass: "h-5 sm:h-6" },
  { color: "#c4001d", heightClass: "h-6 sm:h-7" },
] as const;

/**
 * Signature warm geometric sunset motif:
 * - "hero-blocks": Sculptural stepped warm monoliths + rotated 45deg golden diamond
 *   flanking bottom hero corners, with PixelLaunchpadScene & PixelDeviceOrbitScene
 *   seated cleanly flush on the open Tier 1 terrace (zero collision with Tier 2).
 * - "footer-stripes": 5 stacked horizontal solid bands (#ffaf01 -> #c4001d) for the footer.
 */
export function SunsetBand({ variant, className = "" }: SunsetBandProps) {
  if (variant === "footer-stripes") {
    return (
      <div
        data-testid="sunset-footer-stripes"
        aria-hidden="true"
        className={`w-full flex flex-col rounded-none overflow-hidden ${className}`}
      >
        {FOOTER_BANDS.map((band) => (
          <div
            key={band.color}
            className={`w-full rounded-none ${band.heightClass}`}
            style={{ backgroundColor: band.color }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      data-testid="sunset-hero-blocks"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Bottom-left sculptural stepped warm monolith + PixelLaunchpadScene */}
      <div className="absolute left-0 bottom-0 w-36 h-24 sm:w-48 sm:h-32 lg:w-72 lg:h-44">
        {/* Seated cleanly flush on the open Tier 1 terrace clear of Tier 2 (#ff8204 ends at left-14 / sm:left-[72px] / lg:left-28) */}
        <PixelLaunchpadScene className="absolute bottom-8 left-14 w-16 h-12 sm:bottom-11 sm:left-[72px] sm:w-24 sm:h-[72px] lg:bottom-16 lg:left-28 lg:w-32 lg:h-24 z-10" />

        {/* Tier 1 (floor base) */}
        <div
          className="absolute bottom-0 left-0 w-10 h-8 sm:w-14 sm:h-11 lg:w-20 lg:h-16 rounded-none"
          style={{ backgroundColor: "#e51300" }}
        />
        <div
          className="absolute bottom-0 left-10 sm:left-14 lg:left-20 w-16 h-8 sm:w-24 sm:h-11 lg:w-36 lg:h-16 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-0 left-[104px] sm:left-[152px] lg:left-56 w-8 h-5 sm:w-10 sm:h-7 lg:w-16 lg:h-10 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />

        {/* Tier 2 */}
        <div
          className="absolute bottom-8 left-0 sm:bottom-11 lg:bottom-16 w-8 h-7 sm:w-10 sm:h-10 lg:w-16 lg:h-14 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-8 left-8 sm:bottom-11 sm:left-10 lg:bottom-16 lg:left-16 w-6 h-4 sm:w-8 sm:h-6 lg:w-12 lg:h-8 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />

        {/* Tier 3 crown */}
        <div
          className="absolute bottom-[60px] left-0 sm:bottom-[84px] lg:bottom-[120px] w-6 h-5 sm:w-8 sm:h-7 lg:w-12 lg:h-10 rounded-none"
          style={{ backgroundColor: "#ffaf01" }}
        />
      </div>

      {/* Bottom-right sculptural stepped warm monolith + 45deg golden diamond + PixelDeviceOrbitScene */}
      <div className="absolute right-0 bottom-0 w-36 h-24 sm:w-48 sm:h-32 lg:w-72 lg:h-44">
        {/* Seated cleanly flush on the open Tier 1 terrace clear of Tier 2 (#ff8204 ends at right-14 / sm:right-[72px] / lg:right-28) */}
        <PixelDeviceOrbitScene className="absolute bottom-8 right-14 w-16 h-12 sm:bottom-11 sm:right-[72px] sm:w-24 sm:h-[72px] lg:bottom-16 lg:right-28 lg:w-32 lg:h-24 z-10" />

        {/* Tier 1 (floor base) */}
        <div
          className="absolute bottom-0 right-0 w-10 h-8 sm:w-14 sm:h-11 lg:w-20 lg:h-16 rounded-none"
          style={{ backgroundColor: "#e51300" }}
        />
        <div
          className="absolute bottom-0 right-10 sm:right-14 lg:right-20 w-16 h-8 sm:w-24 sm:h-11 lg:w-36 lg:h-16 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-0 right-[104px] sm:right-[152px] lg:right-56 w-8 h-5 sm:w-10 sm:h-7 lg:w-16 lg:h-10 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />

        {/* Tier 2 */}
        <div
          className="absolute bottom-8 right-0 sm:bottom-11 lg:bottom-16 w-8 h-7 sm:w-10 sm:h-10 lg:w-16 lg:h-14 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-8 right-8 sm:bottom-11 sm:right-10 lg:bottom-16 lg:right-16 w-6 h-4 sm:w-8 sm:h-6 lg:w-12 lg:h-8 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />

        {/* Floating rotated 45deg golden diamond (preserved via CSS `translate` keyframe) */}
        <div
          data-testid="sunset-golden-diamond"
          className="kinetic-tag-float absolute bottom-[64px] right-3 sm:bottom-[90px] sm:right-5 lg:bottom-[130px] lg:right-7 w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-none rotate-45"
          style={{ backgroundColor: "#ffaf01" }}
        />
      </div>
    </div>
  );
}

export default SunsetBand;
