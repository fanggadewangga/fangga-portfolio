import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TRUST_LOGOS } from "@/data/portfolio";
import type { TrustCountryCode, TrustLogo } from "@/types";
import { RailPinDots } from "@/components/layout/PixelMotifs";

const WARM_STOPS = ["#ffaf01", "#ff8204", "#fa500f", "#e51300"] as const;

/** Crisp integer-aligned SVG country flag (consistent across every OS & DPI) */
function CountryFlag({
  code,
  label,
}: {
  code: TrustCountryCode;
  label: string;
}) {
  return (
    <span
      data-testid={`country-flag-${code.toLowerCase()}`}
      title={label}
      className="inline-flex items-center justify-center shrink-0 border border-white/35 bg-white overflow-hidden"
    >
      <svg
        width="20"
        height="13"
        viewBox="0 0 20 13"
        fill="none"
        aria-hidden="true"
        className="block"
      >
        {code === "ID" && (
          <>
            <rect width="20" height="6.5" fill="#CE1126" />
            <rect y="6.5" width="20" height="6.5" fill="#FFFFFF" />
          </>
        )}
        {code === "JP" && (
          <>
            <rect width="20" height="13" fill="#FFFFFF" />
            <circle cx="10" cy="6.5" r="3.6" fill="#BC002D" />
          </>
        )}
        {code === "RU" && (
          <>
            <rect width="20" height="4.34" fill="#FFFFFF" />
            <rect y="4.33" width="20" height="4.34" fill="#0039A6" />
            <rect y="8.66" width="20" height="4.34" fill="#D52B1E" />
          </>
        )}
        {code === "NL" && (
          <>
            <rect width="20" height="4.34" fill="#AE1C28" />
            <rect y="4.33" width="20" height="4.34" fill="#FFFFFF" />
            <rect y="8.66" width="20" height="4.34" fill="#21468B" />
          </>
        )}
      </svg>
    </span>
  );
}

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
      {/* Resting top warm hairline bar */}
      <span
        aria-hidden="true"
        style={{ backgroundColor: accentColor }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none"
      />

      {/* Resting State */}
      <div className="flex items-center justify-between gap-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5 motion-reduce:transition-none motion-reduce:transform-none">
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
            className="w-3.5 h-3.5 text-[var(--ink-secondary)] shrink-0"
            aria-hidden="true"
          />
        )}
      </div>

      <div className="flex items-center gap-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5 motion-reduce:transition-none motion-reduce:transform-none">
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

      {/* Mistral Brand Orange Curtain Rising From Bottom on Hover / Focus */}
      <div
        data-testid={
          isDuplicate ? undefined : `trust-hover-overlay-${logo.id}`
        }
        aria-hidden={isDuplicate ? true : undefined}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-2 px-5 py-4 bg-[var(--surface-brand)] text-white translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      >
        <span
          aria-hidden="true"
          className="brand-grain-overlay pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        />

        {/* Top Bar: Origin Flag + Country Name + External Arrow */}
        <div className="relative z-10 flex items-center justify-between gap-2 pb-1.5 border-b border-white/25">
          <span className="inline-flex items-center gap-2 min-w-0">
            <CountryFlag code={logo.countryCode} label={logo.countryName} />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white truncate">
              {logo.countryName}
            </span>
          </span>
          {isExternal && (
            <ArrowUpRight
              className="w-3.5 h-3.5 text-white shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Concise Role Summary */}
        <p className="relative z-10 text-xs font-medium leading-snug text-white line-clamp-2">
          {logo.roleSummary}
        </p>
      </div>
    </>
  );

  const cellBaseClass =
    "group relative overflow-hidden min-h-[112px] sm:min-h-[116px] w-[280px] sm:w-[300px] lg:w-[312px] shrink-0 bg-[var(--surface-sand)] border-r border-[var(--border-hairline)] rounded-none px-5 py-5 flex flex-col justify-between gap-3";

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
        className={`${cellBaseClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-yellow)]`}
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
          className="flex shrink-0"
        >
          {TRUST_LOGOS.map((logo, idx) => (
            <TrustLogoCell key={logo.id} logo={logo} stopIndex={idx} />
          ))}
        </div>

        {/* Seamless visual duplicate track (hidden from screen readers, keyboard & reduced motion) */}
        <div
          data-testid="trust-marquee-clone"
          aria-hidden="true"
          className="flex shrink-0"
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
