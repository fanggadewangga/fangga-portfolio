import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TRUST_LOGOS } from "@/data/portfolio";

export function TrustLogoStrip() {
  return (
    <section
      aria-label="Organizations and shipped product markets"
      className="w-full bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Single 1px hairline grid via gap-px on border-hairline background (zero double 2px seams) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[var(--border-hairline)]">
        {TRUST_LOGOS.map((logo) => {
          const isExternal = Boolean(logo.url);
          const content = (
            <>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {logo.market}
                </span>
                {isExternal && (
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-7 h-7 rounded-[4px] bg-[#fafaf4] border border-[var(--border-hairline)] p-1 shrink-0">
                  <img
                    src={logo.logoPath}
                    alt={`${logo.name} logo`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </span>
                <span className="font-display font-medium text-sm text-[var(--ink-primary)] leading-tight">
                  {logo.name}
                </span>
              </div>
            </>
          );

          if (logo.url) {
            return (
              <a
                key={logo.id}
                href={logo.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${logo.name} — ${logo.market} (opens in new tab)`}
                className="group sm:last:col-span-2 lg:last:col-span-1 bg-[var(--surface-primary)] hover:bg-[var(--surface-secondary)] transition-colors rounded-none px-5 py-5 flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
              >
                {content}
              </a>
            );
          }

          return (
            <div
              key={logo.id}
              className="sm:last:col-span-2 lg:last:col-span-1 bg-[var(--surface-primary)] rounded-none px-5 py-5 flex flex-col justify-between gap-3"
            >
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TrustLogoStrip;
