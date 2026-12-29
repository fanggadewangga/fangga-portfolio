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
 * Signature Mistral-inspired warm geometric sunset motif:
 * - "hero-blocks": Bold animated stacked warm squares + balancing 45deg coral-orange
 *   diamonds flanking bottom hero corners, paired with original 8-bit pixel scenes.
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
      {/* Bottom-left bold stacked Mistral warm blocks + animated PixelLaunchpadScene */}
      <div className="absolute left-0 bottom-0 w-44 h-36 sm:w-56 sm:h-44 lg:w-72 lg:h-52">
        {/* Stacked column: bottom coral-orange square + upper golden-yellow square */}
        <div
          className="hero-block-breathe-delay absolute bottom-0 left-0 w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-none"
          style={{ backgroundColor: "#ff5229" }}
        />
        <div
          className="hero-block-breathe absolute bottom-14 left-0 sm:bottom-20 lg:bottom-24 w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-none"
          style={{ backgroundColor: "#ffaf01" }}
        />

        {/* Adjacent stepped warm yellow floor block */}
        <div
          className="hero-block-breathe-delay absolute bottom-0 left-14 sm:left-20 lg:left-24 w-7 h-7 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-none"
          style={{ backgroundColor: "#ffaf01" }}
        />

        {/* Original 8-bit launchpad sprite seated cleanly on floor right of yellow step */}
        <PixelLaunchpadScene className="absolute bottom-0 left-[88px] w-16 h-12 sm:left-[126px] sm:w-20 sm:h-[60px] lg:left-[152px] lg:w-28 lg:h-[84px] z-10" />
      </div>

      {/* Bottom-right bold stacked Mistral warm blocks + twin balancing 45deg coral diamonds + PixelDeviceOrbitScene */}
      <div className="absolute right-0 bottom-0 w-48 h-40 sm:w-64 sm:h-52 lg:w-80 lg:h-64">
        {/* Stacked right column: bottom amber square + upper golden-yellow square */}
        <div
          className="hero-block-breathe-delay absolute bottom-0 right-0 w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />
        <div
          className="hero-block-breathe absolute bottom-14 right-0 sm:bottom-20 lg:bottom-24 w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-none"
          style={{ backgroundColor: "#ffaf01" }}
        />

        {/* Top balancing rotated 45deg coral-orange diamond perched above right column */}
        <div
          data-testid="sunset-golden-diamond"
          className="hero-diamond-rock absolute bottom-[120px] right-2 sm:bottom-[170px] sm:right-3 lg:bottom-[204px] lg:right-4 w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-none rotate-45"
          style={{ backgroundColor: "#ff5229" }}
        />

        {/* Lower rotated 45deg coral-orange diamond nestled beside floor block */}
        <div
          data-testid="sunset-floor-diamond"
          className="hero-diamond-rock-alt absolute bottom-2 right-[64px] sm:bottom-3 sm:right-[92px] lg:bottom-4 lg:right-[112px] w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-none rotate-45"
          style={{ backgroundColor: "#ff5229" }}
        />

        {/* Original 8-bit device orbit sprite seated cleanly beside lower diamond */}
        <PixelDeviceOrbitScene className="absolute bottom-0 right-[104px] w-16 h-12 sm:right-[150px] sm:w-20 sm:h-[60px] lg:right-[184px] lg:w-28 lg:h-[84px] z-10" />
      </div>
    </div>
  );
}

export default SunsetBand;
