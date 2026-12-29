import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TRUST_LOGOS } from "@/data/portfolio";
import type { TrustLogo } from "@/types";
import { RailPinDots } from "@/components/layout/PixelMotifs";

const WARM_STOPS = ["#ffaf01", "#ff8204", "#fa500f", "#e51300"] as const;

function TrustLogoCell({
  logo,
  stopIndex,
  isDuplicate = false,
}: {
  logo: TrustLogo;
  stopIndex: number;
  isDuplicate?: boolean;
}) {
  const isExternal = Boolean(logo.url);
  const accentColor = WARM_STOPS[stopIndex % WARM_STOPS.length];

  const innerContent = (
    <>
      {/* Stepped Mistral warm top hairline bar revealed on hover */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: accentColor }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none"
      />
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
          <span
            aria-hidden="true"
            style={{ backgroundColor: accentColor }}
            className="w-1.5 h-1.5 shrink-0"
          />
          <span>{logo.market}</span>
        </span>
        {isExternal && (
          <ArrowUpRight
            className="w-3.5 h-3.5 text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform motion-reduce:transition-none motion-reduce:transform-none shrink-0"
            aria-hidden="true"
          />
        )}
      </div>
      <div className="flex items-center gap-2.5">
        <span className="flex items-center justify-center w-7 h-7 rounded-[4px] bg-[var(--surface-logo-plate)] border border-[var(--border-hairline)] p-1 shrink-0">
          <img
            src={logo.logoPath}
            alt={isDuplicate ? "" : `${logo.name} logo`}
            className="w-full h-full object-contain"
            loading="eager"
          />
        </span>
        <span className="font-display font-medium text-sm text-[var(--ink-primary)] leading-tight whitespace-nowrap">
          {logo.name}
        </span>
      </div>
    </>
  );

  const cellBaseClass =
    "group relative min-w-[250px] sm:min-w-[280px] lg:min-w-[288px] flex-1 bg-[var(--surface-sand)] border-r border-[var(--border-hairline)] rounded-none px-5 py-5 flex flex-col justify-between gap-3";

  if (logo.url) {
    return (
      <a
        href={logo.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isDuplicate ? -1 : undefined}
        aria-label={
          isDuplicate
            ? undefined
            : `${logo.name} — ${logo.market} (opens in new tab)`
        }
        className={`${cellBaseClass} hover:bg-[var(--surface-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]`}
      >
        {innerContent}
      </a>
    );
  }

  return <div className={cellBaseClass}>{innerContent}</div>;
}

export function TrustLogoStrip() {
  return (
    <section
      aria-label="Organizations and shipped product markets"
      className="trust-marquee-wrapper relative w-full overflow-hidden bg-[var(--surface-sand)] border-b border-[var(--border-hairline)]"
    >
      {/* Subtle Mistral rail registration pins aligned to xl:border-x container */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-7xl z-10">
        <RailPinDots position="top" />
        <RailPinDots position="bottom" />
      </div>

      <div
        data-testid="trust-marquee-track"
        className="trust-marquee-track"
      >
        {/* Primary accessible track */}
        <div
          data-testid="trust-marquee-primary"
          className="flex shrink-0 min-w-full"
        >
          {TRUST_LOGOS.map((logo, idx) => (
            <TrustLogoCell key={logo.id} logo={logo} stopIndex={idx} />
          ))}
        </div>

        {/* Seamless visual duplicate track (hidden from screen readers, keyboard & reduced motion) */}
        <div
          data-testid="trust-marquee-clone"
          aria-hidden="true"
          className="flex shrink-0 min-w-full"
        >
          {TRUST_LOGOS.map((logo, idx) => (
            <TrustLogoCell
              key={`${logo.id}-clone`}
              logo={logo}
              stopIndex={idx}
              isDuplicate
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustLogoStrip;
