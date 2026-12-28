import React from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { ARCHIVE_ITEMS } from "@/data/portfolio";
import { RevealBand } from "@/components/motion/MistralMotion";

export function ArchiveSection() {
  return (
    <section
      id="archive"
      className="bg-[var(--surface-secondary)] border-b border-[var(--border-hairline)]"
    >
      {/* Editorial Header Band */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-10 sm:py-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              EARLIER PERSONAL &amp; RESEARCH PROJECTS
            </p>
            <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[24px] md:text-[34px] leading-[1.1] text-[var(--ink-primary)]">
              Selected earlier builds, ML &amp; competition works.
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
            {String(ARCHIVE_ITEMS.length).padStart(2, "0")} ARCHIVED BUILDS
          </p>
        </RevealBand>
      </div>

      {/* Compact 1px-Bordered Tabular List */}
      <RevealBand
        delay={0.05}
        className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]"
      >
        {ARCHIVE_ITEMS.map((item, idx) => {
          const indexLabel = String(idx + 1).padStart(2, "0");
          const compactStack = item.stack.slice(0, 3).join(" · ");

          return (
            <div
              key={item.id}
              data-testid="archive-row"
              className="px-6 sm:px-10 py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start lg:items-center hover:bg-[var(--surface-primary)] transition-colors"
            >
              {/* Index, Year & Type Badge */}
              <div className="lg:col-span-3 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {indexLabel}
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-secondary)]">
                  {item.year}
                </span>
                <span className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-primary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                  {item.category}
                </span>
              </div>

              {/* Title & Concise Summary */}
              <div className="lg:col-span-4">
                <h3 className="font-display font-medium text-base text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)]">
                  {item.summary}
                </p>
              </div>

              {/* Concise 3-item Dot-Separated Mono Stack */}
              <div className="lg:col-span-3">
                <p
                  data-testid="archive-stack-inline"
                  className="font-mono text-[11px] leading-relaxed text-[var(--ink-secondary)]"
                >
                  {compactStack}
                </p>
              </div>

              {/* Action: GitHub Link or Private / Archive Badge */}
              <div className="lg:col-span-2 flex lg:justify-end">
                {item.githubUrl ? (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] font-mono text-xs text-[var(--ink-primary)] hover:bg-[var(--cta-bg)] hover:text-[var(--cta-ink)] hover:border-[var(--cta-bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-primary)] font-mono text-[11px] text-[var(--ink-muted)]">
                    <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>Private / Archive</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </RevealBand>
    </section>
  );
}

export default ArchiveSection;
