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
 * - "hero-blocks": Large sculptural stepped warm monoliths + rotated 45deg diamond
 *   flanking bottom hero corners, crowned with animated 8-bit pixel scenes.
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
      {/* Bottom-left large sculptural stepped warm monolith + PixelLaunchpadScene */}
      <div className="absolute left-0 bottom-0 w-28 h-24 sm:w-36 sm:h-32 lg:w-56 lg:h-44">
        {/* Animated 8-bit pixel launchpad perched flush on the stepped terrace */}
        <PixelLaunchpadScene className="absolute bottom-8 left-6 w-20 h-[60px] sm:bottom-11 sm:left-9 sm:w-24 sm:h-[72px] lg:bottom-16 lg:left-16 lg:w-36 lg:h-[108px] z-10" />

        {/* Tier 1 (floor base) */}
        <div
          className="absolute bottom-0 left-0 w-10 h-8 sm:w-14 sm:h-11 lg:w-20 lg:h-16 rounded-none"
          style={{ backgroundColor: "#e51300" }}
        />
        <div
          className="absolute bottom-0 left-10 sm:left-14 lg:left-20 w-10 h-8 sm:w-12 sm:h-11 lg:w-20 lg:h-16 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-0 left-20 sm:left-[104px] lg:left-40 w-8 h-5 sm:w-10 sm:h-7 lg:w-16 lg:h-10 rounded-none"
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

      {/* Bottom-right large sculptural stepped warm monolith + 45deg golden diamond + PixelDeviceOrbitScene */}
      <div className="absolute right-0 bottom-0 w-32 h-24 sm:w-40 sm:h-32 lg:w-60 lg:h-44">
        {/* Animated 8-bit pixel compiler & compass scene perched flush on the stepped terrace */}
        <PixelDeviceOrbitScene className="absolute bottom-8 right-6 w-20 h-[60px] sm:bottom-11 sm:right-10 sm:w-24 sm:h-[72px] lg:bottom-16 lg:right-16 lg:w-36 lg:h-[108px] z-10" />

        {/* Tier 1 (floor base) */}
        <div
          className="absolute bottom-0 right-0 w-10 h-8 sm:w-14 sm:h-11 lg:w-20 lg:h-16 rounded-none"
          style={{ backgroundColor: "#e51300" }}
        />
        <div
          className="absolute bottom-0 right-10 sm:right-14 lg:right-20 w-10 h-8 sm:w-14 sm:h-11 lg:w-20 lg:h-16 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-0 right-20 sm:right-28 lg:right-40 w-8 h-5 sm:w-12 sm:h-7 lg:w-16 lg:h-10 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />

        {/* Tier 2 */}
        <div
          className="absolute bottom-8 right-0 sm:bottom-11 lg:bottom-16 w-8 h-7 sm:w-12 sm:h-10 lg:w-16 lg:h-14 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-8 right-8 sm:bottom-11 sm:right-12 lg:bottom-16 lg:right-16 w-6 h-4 sm:w-8 sm:h-6 lg:w-12 lg:h-8 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />

        {/* Floating rotated 45deg golden diamond */}
        <div
          className="kinetic-tag-float absolute bottom-[64px] right-3 sm:bottom-[90px] sm:right-5 lg:bottom-[130px] lg:right-7 w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-none rotate-45"
          style={{ backgroundColor: "#ffaf01" }}
        />
      </div>
    </div>
  );
}

export default SunsetBand;
