"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FREELANCE_PROJECTS } from "@/data/portfolio";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import { RoleContributionsGrid } from "@/components/sections/RoleContributionsGrid";
import { PanelTransition, RevealBand } from "@/components/motion/MistralMotion";

export function FreelanceSection() {
  const [activeId, setActiveId] = useState<string>(FREELANCE_PROJECTS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeProject =
    FREELANCE_PROJECTS.find((item) => item.id === activeId) ??
    FREELANCE_PROJECTS[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const count = FREELANCE_PROJECTS.length;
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
      setActiveId(FREELANCE_PROJECTS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="freelance"
      className="bg-[var(--surface-sand)] border-b border-[var(--border-hairline)]"
    >
      {/* Editorial Header Band */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl px-6 sm:px-10 py-12 sm:py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
            02 · FREELANCE &amp; CLIENT PROJECTS
          </p>
          <h2 className="mt-2.5 font-display font-medium tracking-[-0.01em] text-[28px] md:text-[42px] leading-[1.1] text-[var(--ink-primary)] max-w-3xl">
            Production delivery for international teams.
          </h2>
        </RevealBand>
      </div>

      {/* 2-Column Architectural Rail + Elevated Detail Panel */}
      <RevealBand
        delay={0.06}
        className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Full-Height Border Rail with Sticky Inner Tablist */}
        <aside className="lg:col-span-4 lg:border-r lg:border-[var(--border-hairline)] bg-[var(--surface-sand)]">
          <div
            role="tablist"
            aria-label="Freelance and international client projects"
            className="flex lg:flex-col overflow-x-auto lg:overflow-visible lg:sticky lg:top-12 border-b border-[var(--border-hairline)] lg:-mb-px divide-x lg:divide-x-0 lg:divide-y divide-[var(--border-hairline)]"
          >
            {FREELANCE_PROJECTS.map((project, index) => {
              const isActive = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`freelance-tab-${project.id}`}
                  type="button"
                  role="tab"
                  tabIndex={isActive ? 0 : -1}
                  aria-selected={isActive}
                  aria-controls={`freelance-panel-${project.id}`}
                  onClick={() => setActiveId(project.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`group relative shrink-0 lg:shrink w-64 sm:w-72 lg:w-full text-left px-5 py-4 lg:px-6 lg:py-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                    isActive
                      ? "bg-[var(--surface-orange-tint)] text-[var(--ink-primary)]"
                      : "bg-[var(--surface-sand)] text-[var(--ink-secondary)] hover:bg-[var(--surface-primary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="freelance-rail-indicator"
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

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-xs text-[var(--ink-secondary)] shrink-0">
                        {project.index}
                      </span>
                      <span className="font-display text-sm sm:text-base font-medium text-[var(--ink-primary)] truncate">
                        {project.name}
                      </span>
                    </div>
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
                  <p className="mt-1 pl-6 text-xs text-[var(--ink-secondary)] truncate">
                    {project.clientLabel}
                  </p>
                  <p className="mt-1 pl-6 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-secondary)] whitespace-nowrap">
                    {project.periodLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Detail Panel — Elevated on Primary Surface */}
        <div
          id={`freelance-panel-${activeProject.id}`}
          role="tabpanel"
          aria-labelledby={`freelance-tab-${activeProject.id}`}
          className="lg:col-span-8 p-6 sm:p-10 bg-[var(--surface-primary)]"
        >
          <PanelTransition
            transitionKey={activeProject.id}
            className="space-y-6"
          >
            {activeProject.shippedApp ? (
              <>
                {/* Play Store Project Identity Header + Client Chip */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={activeProject.shippedApp.storeListing.iconPath}
                        alt={`${activeProject.name} app icon`}
                        width={56}
                        height={56}
                        className="w-14 h-14 shrink-0 rounded-[12px] border border-[var(--border-hairline)] bg-[#fafaf4] object-cover"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                          <span>{activeProject.index}</span>
                          <span aria-hidden="true">·</span>
                          <span>{activeProject.marketTag}</span>
                        </div>
                        <h3 className="mt-0.5 font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)] truncate">
                          {activeProject.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--ink-secondary)] truncate">
                          {activeProject.shippedApp.subtitle}
                        </p>
                      </div>
                    </div>

                    <a
                      href={activeProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                    >
                      <span>{activeProject.ctaLabel}</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  {/* Client Partner Chip with Fixed #fafaf4 Logo Plate */}
                  <div className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 border border-[var(--border-hairline)] bg-[var(--surface-secondary)]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        data-testid="logo-plate"
                        className="w-7 h-7 p-1 rounded-[4px] bg-[#fafaf4] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
                      >
                        <img
                          src={activeProject.clientLogo}
                          alt={`${activeProject.clientLabel} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="font-mono text-xs text-[var(--ink-primary)] truncate">
                        {activeProject.clientLabel}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--ink-secondary)] shrink-0">
                      {activeProject.periodLabel}
                    </span>
                  </div>
                </div>

                {/* Real Google Play Store Screenshots Gallery */}
                <AppVisualFrame app={activeProject.shippedApp} />
              </>
            ) : (
              /* Client Engagement Header for Stealth & Dopalearn */
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    data-testid="logo-plate"
                    className="w-14 h-14 p-2 rounded-[4px] bg-[#fafaf4] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
                  >
                    <img
                      src={activeProject.clientLogo}
                      alt={`${activeProject.name} client logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                      <span>{activeProject.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.marketTag}</span>
                    </div>
                    <h3 className="mt-0.5 font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)] truncate">
                      {activeProject.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--ink-secondary)]">
                      <span>{activeProject.clientLabel}</span>
                      <span
                        aria-hidden="true"
                        className="text-[var(--border-secondary)]"
                      >
                        ·
                      </span>
                      <span>{activeProject.periodLabel}</span>
                    </div>
                  </div>
                </div>

                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                >
                  <span>{activeProject.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            )}

            {/* Concise Role Summary + Compact Stack + 3 Graphic Contribution Cards */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
                    <span className="text-[var(--accent-orange)]">MY ROLE</span>
                    <span
                      aria-hidden="true"
                      className="text-[var(--border-secondary)]"
                    >
                      /
                    </span>
                    <span className="text-[var(--ink-primary)]">
                      {activeProject.role}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    {activeProject.roleSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {activeProject.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[10px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <RoleContributionsGrid
                contributions={activeProject.roleContributions}
              />
            </div>
          </PanelTransition>
        </div>
      </RevealBand>
    </section>
  );
}

export default FreelanceSection;
