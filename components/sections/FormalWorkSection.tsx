"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FORMAL_EXPERIENCES } from "@/data/portfolio";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import { RoleContributionsGrid } from "@/components/sections/RoleContributionsGrid";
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

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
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
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            01 · FORMAL EMPLOYMENT
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
            Full-time enterprise mobile engineering.
          </h2>
        </RevealBand>
      </div>

      {/* 2-Column Architectural Rail + Detail Panel */}
      <RevealBand
        delay={0.06}
        className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Full-Height Border Rail with Sticky Inner Tablist */}
        <aside className="lg:col-span-4 lg:border-r lg:border-[var(--border-hairline)] bg-[var(--surface-primary)]">
          <div
            role="tablist"
            aria-label="Formal employment roles"
            className="flex lg:flex-col overflow-x-auto lg:overflow-visible lg:sticky lg:top-[var(--sticky-rail-top,3rem)] transition-[top] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none border-b border-[var(--border-hairline)] lg:-mb-px divide-x lg:divide-x-0 lg:divide-y divide-[var(--border-hairline)]"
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
                  className={`group relative shrink-0 lg:shrink w-72 sm:w-80 lg:w-full text-left px-6 sm:px-10 py-4 lg:py-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                    isActive
                      ? "bg-[var(--surface-orange-tint)] text-[var(--ink-primary)]"
                      : "bg-[var(--surface-primary)] text-[var(--ink-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="formal-rail-indicator"
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] lg:top-0 lg:bottom-0 lg:right-auto lg:w-[2px] lg:h-auto bg-[var(--accent-orange)]"
                      transition={{
                        duration: 0.24,
                        ease: MISTRAL_EASE,
                      }}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] lg:top-0 lg:bottom-0 lg:right-auto lg:w-[2px] lg:h-auto bg-transparent"
                    />
                  )}

                  <div className="flex items-start gap-3.5">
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
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm sm:text-base font-medium text-[var(--ink-primary)] truncate">
                          {exp.company}
                        </span>
                        <PixelChevron
                          direction="right"
                          size={9}
                          className={`hidden lg:block shrink-0 transition-opacity ${
                            isActive
                              ? "text-[var(--accent-orange)] opacity-100"
                              : "text-[var(--ink-muted)] opacity-0 group-hover:opacity-100"
                          }`}
                        />
                      </div>
                      <div className="mt-0.5 flex items-center gap-2">
                        <span className="text-xs text-[var(--ink-secondary)] truncate">
                          {exp.role}
                        </span>
                        {exp.isCurrent && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-[3px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider shrink-0">
                            CURRENT
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--ink-secondary)] whitespace-nowrap">
                        {exp.periodLabel}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Detail Panel */}
        <div
          id={`formal-panel-${activeExp.id}`}
          role="tabpanel"
          aria-labelledby={`formal-tab-${activeExp.id}`}
          className="lg:col-span-8 p-6 sm:p-10 bg-[var(--surface-primary)]"
        >
          <PanelTransition transitionKey={activeExp.id} className="space-y-6">
            {/* Company Identity Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
              <div className="flex items-center gap-4 min-w-0">
                <div
                  data-testid="logo-plate"
                  className="w-12 h-12 p-2 rounded-[4px] bg-[var(--surface-logo-plate)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
                >
                  <img
                    src={activeExp.companyLogo}
                    alt={`${activeExp.company} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)]">
                      {activeExp.company}
                    </h3>
                    {activeExp.isCurrent && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider">
                        CURRENT
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--ink-secondary)]">
                    <span className="text-[var(--ink-primary)] font-medium">
                      {activeExp.role}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[var(--border-secondary)]"
                    >
                      ·
                    </span>
                    <span>{activeExp.periodLabel}</span>
                  </div>
                </div>
              </div>

              {!activeExp.shippedApp && (
                <a
                  href={activeExp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                >
                  <span>{activeExp.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>

            {/* Shipped App Showcase (BRI -> QLola Mobile) */}
            {activeExp.shippedApp && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={activeExp.shippedApp.storeListing.iconPath}
                      alt={`${activeExp.shippedApp.name} app icon`}
                      width={56}
                      height={56}
                      className="w-14 h-14 shrink-0 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                        <span>SHIPPED PRODUCT</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeExp.shippedApp.marketTag}</span>
                      </div>
                      <h4 className="mt-0.5 font-display font-medium text-lg sm:text-xl text-[var(--ink-primary)] truncate">
                        {activeExp.shippedApp.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--ink-secondary)] truncate">
                        {activeExp.shippedApp.subtitle}
                      </p>
                    </div>
                  </div>

                  <a
                    href={activeExp.shippedApp.storeListing.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                  >
                    <span>{activeExp.shippedApp.storeListing.storeLabel}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <AppVisualFrame app={activeExp.shippedApp} />
              </div>
            )}

            {/* Concise Role Summary + Compact Stack + 3 Graphic Contribution Cards */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
                    <span className="text-[var(--ink-accent)]">
                      MY CONTRIBUTION
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[var(--border-secondary)]"
                    >
                      /
                    </span>
                    <span className="text-[var(--ink-primary)]">
                      {activeExp.role}
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)]">
                    {activeExp.roleSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 shrink-0">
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

              <RoleContributionsGrid
                contributions={activeExp.roleContributions}
              />
            </div>
          </PanelTransition>
        </div>
      </RevealBand>
    </section>
  );
}

export default FormalWorkSection;
