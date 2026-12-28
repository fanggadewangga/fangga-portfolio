import React from "react";
import { RevealBand } from "@/components/motion/MistralMotion";

const KINETIC_TAGS = [
  {
    label: "Android · Kotlin",
    accent: "#ffaf01",
    positionClass: "lg:top-6 lg:left-10",
    delay: "0s",
  },
  {
    label: "KMP · Compose",
    accent: "#ff8204",
    positionClass: "lg:top-7 lg:right-12",
    delay: "0.9s",
  },
  {
    label: "Flutter · iOS",
    accent: "#fa500f",
    positionClass: "lg:bottom-6 lg:left-14",
    delay: "1.8s",
  },
  {
    label: "ID & JP Markets",
    accent: "#e51300",
    positionClass: "lg:bottom-7 lg:right-14",
    delay: "2.7s",
  },
] as const;

/**
 * Compact Mistral-style "Strings" kinetic editorial statement band:
 * crossing 1px diagonal architectural hairlines, crisp centered statement,
 * and 4 floating DM Mono tags anchored along the strings.
 */
export function KineticStatementBand() {
  return (
    <section
      aria-label="Engineering philosophy"
      data-testid="kinetic-statement-band"
      className="relative overflow-hidden bg-[var(--surface-warm-tint)] border-b border-[var(--border-hairline)] py-14 sm:py-20"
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

        {/* 4px square intersection anchors */}
        <rect
          x="718"
          y="138"
          width="4"
          height="4"
          fill="var(--accent-orange)"
          className="arc-vertex-pulse"
        />
        <rect
          x="368"
          y="86"
          width="4"
          height="4"
          fill="var(--border-secondary)"
          className="arc-vertex-pulse"
          style={{ animationDelay: "0.8s" }}
        />
        <rect
          x="1068"
          y="190"
          width="4"
          height="4"
          fill="var(--border-secondary)"
          className="arc-vertex-pulse"
          style={{ animationDelay: "1.6s" }}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:py-8">
        <RevealBand className="flex flex-col items-center text-center">
          <h2 className="font-display font-medium tracking-[-0.015em] text-[26px] sm:text-[38px] lg:text-[46px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
            Built for production. Engineered to scale.
          </h2>
        </RevealBand>

        {/* 4 Floating DM Mono Architectural Tags */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:mt-0 lg:block">
          {KINETIC_TAGS.map((tag) => (
            <span
              key={tag.label}
              data-testid="kinetic-tag"
              style={{ animationDelay: tag.delay }}
              className={`kinetic-tag-float lg:absolute ${tag.positionClass} inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[var(--surface-orange-tint)] border border-[var(--border-secondary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-primary)]`}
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
