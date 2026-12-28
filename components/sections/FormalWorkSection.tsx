"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FORMAL_EXPERIENCES } from "@/data/portfolio";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import {
  MISTRAL_EASE,
  PanelTransition,
  RevealBand,
} from "@/components/motion/MistralMotion";

export function FormalWorkSection() {
  const [activeId, setActiveId] = useState<string>(FORMAL_EXPERIENCES[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeExp =
    FORMAL_EXPERIENCES.find((exp) => exp.id === activeId) ??
    FORMAL_EXPERIENCES[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const count = FORMAL_EXPERIENCES.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % count;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveId(FORMAL_EXPERIENCES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="formal-work"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Editorial Header Band */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-12 sm:py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            01 · FORMAL EMPLOYMENT
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
            Formal employment.
          </h2>
        </RevealBand>
      </div>

      {/* Full-Width 2-Column Horizontal Switcher + Clean Detail Panel */}
      <RevealBand
        delay={0.05}
        className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] bg-[var(--surface-primary)]"
      >
        <div
          role="tablist"
          aria-label="Formal employment roles"
          aria-orientation="horizontal"
          className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]"
        >
          {FORMAL_EXPERIENCES.map((exp, index) => {
            const isActive = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`formal-tab-${exp.id}`}
                type="button"
                role="tab"
                tabIndex={isActive ? 0 : -1}
                aria-selected={isActive}
                aria-controls={`formal-panel-${exp.id}`}
                onClick={() => setActiveId(exp.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`group relative w-full text-left px-6 sm:px-10 py-4 sm:py-5 min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                  isActive
                    ? "bg-[var(--surface-orange-tint)] text-[var(--ink-primary)]"
                    : "bg-[var(--surface-primary)] text-[var(--ink-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="formal-rail-indicator"
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent-orange)]"
                    transition={{
                      duration: 0.24,
                      ease: MISTRAL_EASE,
                    }}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-transparent"
                  />
                )}

                <div className="flex items-center gap-3.5">
                  <div
                    data-testid="logo-plate"
                    className="w-10 h-10 p-1.5 rounded-[4px] bg-[var(--surface-logo-plate)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
                  >
                    <img
                      src={exp.companyLogo}
                      alt={`${exp.company} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm sm:text-base font-medium text-[var(--ink-primary)]">
                        {exp.company}
                      </span>
                      {exp.isCurrent && (
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider shrink-0">
                          CURRENT
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[var(--ink-secondary)]">
                      {exp.role} &middot; {exp.periodLabel}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Detail Panel — Zero Duplicated Company Header */}
        <div
          id={`formal-panel-${activeExp.id}`}
          role="tabpanel"
          aria-labelledby={`formal-tab-${activeExp.id}`}
          className="p-6 sm:p-10 bg-[var(--surface-primary)]"
        >
          <PanelTransition transitionKey={activeExp.id} className="space-y-6">
            {activeExp.shippedApp ? (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={activeExp.shippedApp.storeListing.iconPath}
                      alt={`${activeExp.shippedApp.name} app icon`}
                      width={56}
                      height={56}
                      className="w-14 h-14 shrink-0 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)]">
                        {activeExp.shippedApp.name}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                        {activeExp.shippedApp.subtitle}
                      </p>
                    </div>
                  </div>

                  <a
                    href={activeExp.shippedApp.storeListing.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                  >
                    <span>{activeExp.shippedApp.storeListing.storeLabel}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <AppVisualFrame app={activeExp.shippedApp} />

                <div className="flex flex-col gap-3">
                  <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)] max-w-2xl">
                    {activeExp.roleSummary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeExp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
                <div className="flex flex-col gap-3 max-w-2xl">
                  <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)]">
                    {activeExp.roleSummary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeExp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={activeExp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group shrink-0 self-start inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                >
                  <span>{activeExp.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </a>
              </div>
            )}
          </PanelTransition>
        </div>
      </RevealBand>
    </section>
  );
}

export default FormalWorkSection;
