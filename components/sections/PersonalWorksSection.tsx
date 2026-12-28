import React from "react";
import { ArrowUpRight } from "lucide-react";
import { OPEN_SOURCE_LIBRARIES, PERSONAL_INDIE_APP } from "@/data/portfolio";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import { RoleContributionsGrid } from "@/components/sections/RoleContributionsGrid";
import { RevealBand, RevealItem } from "@/components/motion/MistralMotion";

export function PersonalWorksSection() {
  const indieApp = PERSONAL_INDIE_APP;

  return (
    <section
      id="personal-works"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Part A: Indie Published App on Primary Surface */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            03 · PERSONAL WORKS &amp; OPEN SOURCE
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
            Independent apps &amp; developer libraries.
          </h2>
        </RevealBand>
      </div>

      {/* Flagship Indie App Card — MuslimPath */}
      <div>
        <RevealBand
          delay={0.05}
          data-testid="indie-app-showcase"
          className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-8 sm:py-10 space-y-6"
        >
          {/* Identity Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={indieApp.storeListing.iconPath}
                alt={`${indieApp.name} app icon`}
                width={56}
                height={56}
                className="w-14 h-14 shrink-0 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                  <span className="px-1.5 py-0.5 rounded-[3px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-bold">
                    INDIE APP
                  </span>
                  <span>{indieApp.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{indieApp.marketTag}</span>
                </div>
                <h3 className="mt-1 font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)] truncate">
                  {indieApp.name}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] truncate">
                  {indieApp.subtitle}
                </p>
              </div>
            </div>

            <a
              href={indieApp.storeListing.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
            >
              <span>{indieApp.storeListing.storeLabel}</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Real Play Store Screenshots */}
          <AppVisualFrame app={indieApp} />

          {/* Concise Role Summary + Stack + 3 Graphic Contribution Cards */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-[var(--ink-accent)]">
                    INDIE OWNERSHIP
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[var(--border-secondary)]"
                  >
                    /
                  </span>
                  <span className="text-[var(--ink-primary)]">
                    {indieApp.role}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)]">
                  {indieApp.roleSummary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 shrink-0">
                {indieApp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <RoleContributionsGrid contributions={indieApp.roleContributions} />
          </div>
        </RevealBand>
      </div>

      {/* Part B: Inverted #151524 Dark Navy Band — Open Source Desktop & KMP */}
      <div
        data-testid="open-source-band"
        className="border-y border-[var(--border-invert)] bg-[var(--surface-invert)] text-[var(--ink-invert)]"
      >
        <div className="border-b border-[var(--border-invert)]">
          <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-invert)] px-6 sm:px-10 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="w-2 h-2 bg-[var(--accent-orange)] shrink-0"
              />
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-yellow)]">
                OPEN SOURCE · DESKTOP &amp; KMP
              </p>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-invert-muted)]">
              SWIFTUI · RUST · KOTLIN MULTIPLATFORM
            </p>
          </RevealBand>
        </div>

        <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-invert)] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-invert)]">
          {OPEN_SOURCE_LIBRARIES.map((item, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <RevealItem key={item.id} delay={idx * 0.08} className="flex">
                <article
                  data-testid="oss-library-col"
                  className="flex flex-col justify-between gap-6 px-6 sm:px-10 py-8 rounded-none w-full hover:bg-[var(--surface-invert-hover)] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 bg-[var(--accent-orange)] shrink-0"
                      />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-invert-muted)]">
                        {indexLabel} · {item.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-medium tracking-[-0.01em] text-2xl text-[var(--ink-invert)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[var(--ink-invert-secondary)]">
                        {item.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-invert-muted)]">
                      {item.description}
                    </p>

                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="space-y-1.5">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-[1.55] font-normal text-[var(--ink-invert-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 shrink-0 bg-[var(--accent-yellow)]"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.codeSnippet && (
                      <div className="pt-1">
                        <div
                          data-testid="code-snippet-frame"
                          className="bg-[var(--surface-invert-code)] border border-[var(--border-invert)] rounded-none overflow-hidden"
                        >
                          <div className="px-3.5 py-2 border-b border-[var(--border-invert)] flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] text-[var(--ink-invert-secondary)]">
                              {item.codeSnippet.filename}
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-yellow)]">
                              {item.codeSnippet.language}
                            </span>
                          </div>
                          <pre className="p-4 font-code text-[11px] leading-relaxed text-[var(--ink-invert-secondary)] whitespace-pre-wrap break-words">
                            <code className="whitespace-pre-wrap break-words">
                              {item.codeSnippet.code}
                            </code>
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 rounded-[4px] bg-[var(--surface-invert-chip)] border border-[var(--border-invert)] font-mono text-[11px] text-[var(--ink-invert-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {item.url && (
                      <div className="pt-4 border-t border-[var(--border-invert)]">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex w-full items-center justify-between gap-2 text-sm font-medium text-[var(--ink-invert)] hover:text-[var(--accent-yellow)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[4px]"
                        >
                          <span className="flex flex-col">
                            <span>View on GitHub</span>
                            {item.linkLabel && (
                              <span className="font-mono text-[11px] font-normal text-[var(--ink-invert-muted)] group-hover:text-[var(--ink-invert-secondary)]">
                                {item.linkLabel}
                              </span>
                            )}
                          </span>
                          <ArrowUpRight
                            className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PersonalWorksSection;
