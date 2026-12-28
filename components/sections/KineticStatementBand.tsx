import React from "react";
import { RevealBand } from "@/components/motion/MistralMotion";

const KINETIC_TAGS = [
  {
    label: "Android · Kotlin",
    accent: "#ffaf01",
    positionClass: "lg:top-4 lg:left-10",
    delay: "0s",
  },
  {
    label: "KMP · Compose",
    accent: "#ff8204",
    positionClass: "lg:top-4 lg:right-10",
    delay: "0.9s",
  },
  {
    label: "Flutter · iOS",
    accent: "#fa500f",
    positionClass: "lg:bottom-4 lg:left-10",
    delay: "1.8s",
  },
  {
    label: "ID & JP Markets",
    accent: "#e51300",
    positionClass: "lg:bottom-4 lg:right-10",
    delay: "2.7s",
  },
] as const;

/**
 * Compact Mistral-style "Strings" kinetic editorial statement band:
 * crossing 1px diagonal architectural hairlines, non-distorting 4x4 square anchors,
 * crisp centered statement, and 4 floating Space Mono tags anchored clear of the headline.
 */
export function KineticStatementBand() {
  return (
    <section
      aria-label="Engineering philosophy"
      data-testid="kinetic-statement-band"
      className="relative overflow-hidden bg-[var(--surface-warm-tint)] border-b border-[var(--border-hairline)] py-14 sm:py-16 lg:py-0"
    >
      {/* Crossing diagonal 1px hairline strings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="pointer-events-none select-none absolute inset-0 w-full h-full"
      >
        <line
          x1="0"
          y1="32"
          x2="1440"
          y2="248"
          stroke="var(--border-secondary)"
          strokeOpacity="0.65"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="0"
          y1="248"
          x2="1440"
          y2="32"
          stroke="var(--border-secondary)"
          strokeOpacity="0.65"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="200"
          y1="0"
          x2="1240"
          y2="280"
          stroke="var(--border-secondary)"
          strokeOpacity="0.65"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="1240"
          y1="0"
          x2="200"
          y2="280"
          stroke="var(--border-secondary)"
          strokeOpacity="0.65"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Non-distorting crisp 4x4 HTML square intersection anchors */}
      <span
        data-testid="kinetic-anchor"
        aria-hidden="true"
        className="arc-vertex-pulse pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[var(--accent-orange)]"
      />
      <span
        data-testid="kinetic-anchor"
        aria-hidden="true"
        style={{ animationDelay: "0.8s" }}
        className="arc-vertex-pulse pointer-events-none select-none absolute left-[25.5%] top-[30.7%] -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[var(--border-secondary)]"
      />
      <span
        data-testid="kinetic-anchor"
        aria-hidden="true"
        style={{ animationDelay: "1.6s" }}
        className="arc-vertex-pulse pointer-events-none select-none absolute left-[74.2%] top-[67.8%] -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[var(--border-secondary)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 lg:py-20">
        <RevealBand className="flex flex-col items-center text-center">
          <h2 className="font-display font-medium tracking-[-0.015em] text-[26px] sm:text-[38px] lg:text-[46px] leading-[1.08] text-[var(--ink-primary)] max-w-2xl xl:max-w-3xl">
            Built for production. Engineered to scale.
          </h2>
        </RevealBand>

        {/* 4 Floating Space Mono Architectural Tags */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:mt-0 lg:block">
          {KINETIC_TAGS.map((tag) => (
            <span
              key={tag.label}
              data-testid="kinetic-tag"
              style={{ animationDelay: tag.delay }}
              className={`kinetic-tag-float lg:absolute ${tag.positionClass} inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[var(--surface-primary)] border border-[var(--border-secondary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-primary)]`}
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 shrink-0"
                style={{ backgroundColor: tag.accent }}
              />
              <span>{tag.label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default KineticStatementBand;
