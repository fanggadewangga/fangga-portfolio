"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import { PanelTransition, RevealBand } from "@/components/motion/MistralMotion";
import type { ExperienceItem } from "@/types";

function getExternalLinkLabel(exp: ExperienceItem): string {
  if (!exp.url) return "";
  if (exp.url.includes("play.google.com")) {
    return "View on Google Play";
  }
  return `Visit ${exp.company}`;
}

export function ExperienceSection() {
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeExp =
    EXPERIENCES.find((exp) => exp.id === activeId) ?? EXPERIENCES[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const count = EXPERIENCES.length;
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
      setActiveId(EXPERIENCES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="experience"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Editorial Header Band */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl px-6 sm:px-10 py-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            WORK EXPERIENCE
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.01em] text-[28px] md:text-[44px] leading-[1.1] text-[var(--ink-primary)] max-w-3xl">
            Production engineering across enterprise banking &amp; international
            teams.
          </h2>
        </RevealBand>
      </div>

      {/* 2-Column Architectural 1px-Hairline Layout */}
      <RevealBand
        delay={0.06}
        className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Vertical Tab Rail (Full-height border rail with sticky inner tablist) */}
        <aside className="lg:col-span-4 lg:border-r lg:border-[var(--border-hairline)] bg-[var(--surface-primary)]">
          <div
            role="tablist"
            aria-label="Work experience"
            className="flex lg:flex-col overflow-x-auto lg:overflow-visible lg:sticky lg:top-12 border-b border-[var(--border-hairline)] lg:border-b lg:border-[var(--border-hairline)] lg:-mb-px divide-x lg:divide-x-0 lg:divide-y divide-[var(--border-hairline)]"
          >
            {EXPERIENCES.map((exp, index) => {
              const isActive = exp.id === activeExp.id;
              return (
                <button
                  key={exp.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`exp-tab-${exp.id}`}
                  type="button"
                  role="tab"
                  tabIndex={isActive ? 0 : -1}
                  aria-selected={isActive}
                  aria-controls={`exp-panel-${exp.id}`}
                  onClick={() => setActiveId(exp.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`group relative shrink-0 lg:shrink w-64 sm:w-72 lg:w-full text-left px-5 py-4 lg:px-6 lg:py-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                    isActive
                      ? "bg-[var(--surface-secondary)] text-[var(--ink-primary)]"
                      : "bg-[var(--surface-primary)] text-[var(--ink-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {/* Active warm orange indicator bar */}
                  {isActive ? (
                    <motion.span
                      layoutId="experience-rail-indicator"
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] lg:top-0 lg:bottom-0 lg:right-auto lg:w-[2px] lg:h-auto bg-[var(--accent-orange)]"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] lg:top-0 lg:bottom-0 lg:right-auto lg:w-[2px] lg:h-auto bg-transparent"
                    />
                  )}

                  <div className="flex items-start gap-3.5">
                    {/* High-contrast fixed light logo plate */}
                    <div
                      data-testid="logo-plate"
                      className="w-10 h-10 p-1.5 rounded-[4px] bg-[#fafaf4] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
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
                      <p className="text-xs text-[var(--ink-secondary)] truncate mt-0.5">
                        {exp.role}
                      </p>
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
          id={`exp-panel-${activeExp.id}`}
          role="tabpanel"
          aria-labelledby={`exp-tab-${activeExp.id}`}
          className="lg:col-span-8 p-6 sm:p-10 bg-[var(--surface-primary)]"
        >
          <PanelTransition transitionKey={activeExp.id} className="space-y-8">
            {/* Company Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-[var(--border-hairline)]">
            <div className="flex items-start gap-4">
              <div
                data-testid="logo-plate"
                className="w-14 h-14 p-2 rounded-[4px] bg-[#fafaf4] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
              >
                <img
                  src={activeExp.companyLogo}
                  alt={`${activeExp.company} logo`}
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display font-medium tracking-[-0.01em] text-2xl sm:text-3xl text-[var(--ink-primary)]">
                    {activeExp.company}
                  </h3>
                  {activeExp.isCurrent && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[#18181b] font-mono text-[10px] font-medium uppercase tracking-wider">
                      CURRENT
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm sm:text-base font-medium text-[var(--ink-secondary)]">
                  {activeExp.role}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="px-2 py-0.5 rounded-[4px] bg-[var(--surface-secondary)] border border-[var(--border-hairline)] text-[var(--ink-primary)]">
                    {activeExp.location}
                  </span>
                  <span className="text-[var(--ink-muted)]">
                    {activeExp.periodLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Explicit high-contrast external link CTA */}
            {activeExp.url && (
              <a
                href={activeExp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity shrink-0 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
              >
                <span>{getExternalLinkLabel(activeExp)}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>

          {/* Role Summary */}
          <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
            {activeExp.summary}
          </p>

          {/* Shipped Apps Chips */}
          {activeExp.shippedProducts && activeExp.shippedProducts.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)] mb-3">
                SHIPPED APPS
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeExp.shippedProducts.map((product) => (
                  <span
                    key={product}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] bg-[var(--surface-secondary)] border border-[var(--border-secondary)] font-mono text-xs text-[var(--ink-primary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-[var(--accent-orange)] shrink-0"
                    />
                    <span>{product}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Impact Highlights */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)] mb-3">
              KEY IMPACT &amp; DELIVERY
            </h4>
            <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {activeExp.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="py-3.5 flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 shrink-0 bg-[var(--accent-orange)]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)] mb-3">
              TECH STACK
            </h4>
            <div className="flex flex-wrap gap-2">
              {activeExp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          </PanelTransition>
        </div>
      </RevealBand>
    </section>
  );
}

export default ExperienceSection;
