import React from "react";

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
 * - "hero-blocks": Stepped solid warm blocks + rotated 45deg diamond flanking hero corners.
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
      {/* Left stepped corner cluster (hidden on narrow mobile to keep hero clean) */}
      <div className="hidden md:block absolute left-0 bottom-0 w-24 h-24 lg:w-32 lg:h-32">
        <div
          className="absolute bottom-0 left-0 w-8 h-8 lg:w-10 lg:h-10 rounded-none"
          style={{ backgroundColor: "#e51300" }}
        />
        <div
          className="absolute bottom-8 left-0 lg:bottom-10 w-8 h-8 lg:w-10 lg:h-10 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-0 left-8 lg:left-10 w-8 h-8 lg:w-10 lg:h-10 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />
        <div
          className="absolute bottom-8 left-8 lg:bottom-10 lg:left-10 w-5 h-5 lg:w-6 lg:h-6 rounded-none"
          style={{ backgroundColor: "#ffaf01" }}
        />
      </div>

      {/* Right stepped corner cluster + 45deg diamond accent */}
      <div className="hidden md:block absolute right-0 bottom-0 w-28 h-28 lg:w-36 lg:h-36">
        <div
          className="absolute bottom-0 right-0 w-8 h-8 lg:w-10 lg:h-10 rounded-none"
          style={{ backgroundColor: "#e51300" }}
        />
        <div
          className="absolute bottom-8 right-0 lg:bottom-10 w-8 h-8 lg:w-10 lg:h-10 rounded-none"
          style={{ backgroundColor: "#fa500f" }}
        />
        <div
          className="absolute bottom-0 right-8 lg:right-10 w-8 h-8 lg:w-10 lg:h-10 rounded-none"
          style={{ backgroundColor: "#ff8204" }}
        />
        <div
          className="absolute bottom-14 right-12 lg:bottom-16 lg:right-14 w-5 h-5 lg:w-6 lg:h-6 rounded-none rotate-45"
          style={{ backgroundColor: "#ffaf01" }}
        />
      </div>
    </div>
  );
}

export default SunsetBand;
