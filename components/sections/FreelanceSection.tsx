"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { FREELANCE_PROJECTS } from "@/data/portfolio";
import { FREELANCE_ID_TO_CASE_STUDY_SLUG } from "@/data/case-studies";
import {
  DiagonalPixelCascade,
  DraftingArc,
  MistralSwapArrow,
  PinnedBlueprintCorners,
  PixelChevron,
  RailPinDots,
  SteppedCornerAccent,
} from "@/components/layout/PixelMotifs";
import {
  PixelBlueprintNodeSprite,
  PixelStickerSparkChip,
  PixelTelemetryWave,
} from "@/components/layout/PixelSprites";
import {
  AppVisualFrame,
  WarmSunsetHairline,
} from "@/components/sections/AppVisualFrame";
import {
  MISTRAL_EASE,
  MistralHeadlineReveal,
  PanelTransition,
  RevealBand,
} from "@/components/motion/MistralMotion";

import type { ProjectVisualPreview } from "@/types";

function ProjectPreviewGallery({ preview }: { preview: ProjectVisualPreview }) {
  const screens = preview.screens?.length
    ? preview.screens
    : [
        {
          id: "default",
          label: "Preview",
          imagePath: preview.imagePath,
          alt: preview.alt,
        },
      ];
  const [selectedId, setSelectedId] = useState<string>(screens[0].id);
  const activeScreen =
    screens.find((s) => s.id === selectedId) ?? screens[0];

  return (
    <div
      data-testid="project-preview-frame"
      className="relative overflow-hidden rounded-none border border-[var(--border-hairline)] bg-[var(--surface-showcase)]"
    >
      <PinnedBlueprintCorners />
      <WarmSunsetHairline />
      <div className="relative p-3 sm:p-5 bg-[var(--surface-showcase)] space-y-3.5">
        <div
          aria-hidden="true"
          className="mistral-bg-dots pointer-events-none absolute inset-0 opacity-35"
        />
        {screens.length > 1 && (
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div
              role="group"
              aria-label="Project screen previews"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-primary)]"
            >
              {screens.map((screen) => {
                const isSelected = screen.id === activeScreen.id;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    data-testid={`preview-screen-tab-${screen.id}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(screen.id)}
                    className={`min-h-[44px] sm:min-h-[38px] px-3 rounded-[4px] font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
                      isSelected
                        ? "bg-[var(--cta-bg)] text-[var(--cta-ink)] font-medium"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              {String(screens.findIndex((s) => s.id === activeScreen.id) + 1).padStart(2, "0")} /{" "}
              {String(screens.length).padStart(2, "0")}
            </span>
          </div>
        )}

        <div className="relative z-10 rounded-[8px] overflow-hidden border border-[var(--border-secondary)] bg-[var(--surface-logo-plate)]">
          <img
            src={activeScreen.imagePath}
            alt={activeScreen.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-auto max-h-[460px] object-cover object-top mx-auto"
          />
        </div>
      </div>
    </div>
  );
}

export function FreelanceSection() {
  const [activeId, setActiveId] = useState<string>(FREELANCE_PROJECTS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(
    0,
    FREELANCE_PROJECTS.findIndex((item) => item.id === activeId)
  );
  const activeProject = FREELANCE_PROJECTS[activeIndex] ?? FREELANCE_PROJECTS[0];
  const totalCountLabel = String(FREELANCE_PROJECTS.length).padStart(2, "0");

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

  const hasVisualBody = Boolean(
    activeProject.shippedApp ||
      activeProject.visualPreview ||
      activeProject.ongoingSpec
  );
  const caseStudySlug = FREELANCE_ID_TO_CASE_STUDY_SLUG[activeProject.id];

  return (
    <section
      id="freelance"
      className="bg-[var(--surface-sand)] border-b border-[var(--border-hairline)] lg:min-h-[100svh] flex flex-col"
    >
      {/* Editorial Header Band */}
      <div className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <DiagonalPixelCascade
          variant="warm"
          className="hidden lg:block absolute top-0 right-0 opacity-85"
        />
        <DraftingArc
          corner="top-right"
          size={148}
          className="hidden lg:block pointer-events-none select-none absolute top-0 right-0 opacity-75"
        />
        <RevealBand className="relative mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-12 sm:py-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <PixelBlueprintNodeSprite size={22} />
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                02 · CLIENT PROJECTS · TECHIE LABS
              </p>
            </div>
            <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
              <MistralHeadlineReveal text="Client software built through Techie Labs." />
            </h2>
          </div>

          <a
            href="https://github.com/techie-labs"
            target="_blank"
            rel="noopener noreferrer"
            className="group shrink-0 self-start sm:self-end inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] hover:bg-[var(--surface-secondary)] font-mono text-xs text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
          >
            <img
              src="/assets/images/techie-labs.png"
              alt="Techie Labs logo"
              width={20}
              height={20}
              className="w-5 h-5 rounded-[4px] bg-[var(--surface-logo-plate)] object-contain shrink-0"
            />
            <span>github.com/techie-labs</span>
            <MistralSwapArrow
              direction="up-right"
              size={10}
              className="text-[var(--ink-secondary)]"
            />
          </a>
          <RailPinDots position="bottom" />
        </RevealBand>
      </div>

      {/* 2-Column Architectural Rail + Sticky Detail Panel (mode="lift" preserves position:sticky) */}
      <RevealBand
        delay={0.05}
        mode="lift"
        className="flex-1 w-full mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Full-Height Border Rail */}
        <aside className="relative lg:col-span-4 lg:border-r lg:border-[var(--border-hairline)] bg-[var(--surface-sand)] flex flex-col justify-between">
          {/* Mobile Tab Counter Strip (< lg only) */}
          <div
            data-testid="freelance-mobile-counter"
            className="lg:hidden px-6 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]"
          >
            <span>
              {activeProject.index} / {totalCountLabel} &middot; Swipe tabs &rarr;
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Techie Labs client projects"
            className="flex lg:flex-col overflow-x-auto lg:overflow-visible lg:sticky lg:top-[var(--sticky-rail-top,3rem)] transition-[top] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none border-b border-[var(--border-hairline)] lg:-mb-px divide-x lg:divide-x-0 lg:divide-y divide-[var(--border-hairline)]"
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
                  className={`group relative shrink-0 lg:shrink min-w-[200px] sm:min-w-[220px] lg:min-w-0 lg:w-full text-left px-5 sm:px-6 lg:px-8 py-4 min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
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

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                        {project.index}
                      </span>
                      <span className="font-display text-sm sm:text-base font-medium text-[var(--ink-primary)] whitespace-nowrap">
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
                  <p className="mt-1 pl-6 font-mono text-[11px] text-[var(--ink-secondary)] whitespace-nowrap">
                    {project.railMeta}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-end justify-between p-6">
            <SteppedCornerAccent corner="bottom-left" className="opacity-85" />
            <PixelStickerSparkChip size={42} className="pixel-sticker-float" />
          </div>
        </aside>

        {/* Right Detail Column — Full-Height Primary Surface with Sticky Inner Panel */}
        <div className="lg:col-span-8 bg-[var(--surface-primary)]">
          <div
            id={`freelance-panel-${activeProject.id}`}
            role="tabpanel"
            aria-labelledby={`freelance-tab-${activeProject.id}`}
            className="lg:sticky lg:top-[var(--sticky-rail-top,3rem)] lg:self-start transition-[top] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none p-6 sm:p-10"
          >
            <PanelTransition
              transitionKey={activeProject.id}
              className="space-y-6"
            >
              {/* Unified Right-Panel Header Anatomy */}
              <div
                className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                  hasVisualBody ? "" : "pb-5 border-b border-[var(--border-hairline)]"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {activeProject.shippedApp ? (
                    <img
                      src={activeProject.shippedApp.storeListing.iconPath}
                      alt={`${activeProject.name} app icon`}
                      width={56}
                      height={56}
                      className="w-14 h-14 shrink-0 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover"
                    />
                  ) : activeProject.clientLogo ? (
                    <div
                      data-testid="logo-plate"
                      className="w-14 h-14 p-2 rounded-[4px] bg-[var(--surface-logo-plate)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
                    >
                      <img
                        src={activeProject.clientLogo}
                        alt={`${activeProject.name} logo`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-[4px] bg-[var(--surface-invert)] border border-[var(--border-invert)] text-[var(--accent-yellow)] flex items-center justify-center shrink-0"
                    >
                      <Layers className="w-6 h-6" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)]">
                        {activeProject.name}
                      </h3>
                      {activeProject.statusBadge &&
                        (activeProject.statusTone === "ongoing" ? (
                          <span
                            data-testid="detail-ongoing-badge"
                            className="inline-flex items-center px-2 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider"
                          >
                            {activeProject.statusBadge}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-[4px] bg-[var(--surface-invert)] text-[var(--ink-invert)] border border-[var(--border-invert)] font-mono text-[11px] font-medium uppercase tracking-wider">
                            {activeProject.statusBadge}
                          </span>
                        ))}
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--ink-secondary)]">
                      {activeProject.clientLabel} &middot; {activeProject.periodLabel}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
                  {activeProject.url && activeProject.ctaLabel && (
                    <a
                      href={activeProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                    >
                      <span>{activeProject.ctaLabel}</span>
                      <MistralSwapArrow direction="up-right" size={11} />
                    </a>
                  )}
                  {caseStudySlug && (
                    <Link
                      href={`/projects/${caseStudySlug}`}
                      data-testid={`case-study-link-${caseStudySlug}`}
                      className={`group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)] ${
                        activeProject.url && activeProject.ctaLabel
                          ? "border border-[var(--border-secondary)] bg-[var(--surface-secondary)] hover:bg-[var(--surface-orange-tint)] hover:border-[var(--accent-orange)] text-[var(--ink-primary)]"
                          : "bg-[var(--cta-bg)] text-[var(--cta-ink)] hover:opacity-90"
                      }`}
                    >
                      <span>Case study</span>
                      <MistralSwapArrow
                        direction="right"
                        size={10}
                        tone={
                          activeProject.url && activeProject.ctaLabel
                            ? "default"
                            : "invert"
                        }
                      />
                    </Link>
                  )}
                </div>
              </div>

              {/* Project Showcase Body */}
              {activeProject.shippedApp ? (
                <AppVisualFrame app={activeProject.shippedApp} />
              ) : activeProject.visualPreview ? (
                <ProjectPreviewGallery
                  key={activeProject.id}
                  preview={activeProject.visualPreview}
                />
              ) : activeProject.ongoingSpec ? (
                <div
                  data-testid="ongoing-status-frame"
                  className="relative overflow-hidden rounded-none border border-[var(--border-hairline)] bg-[var(--surface-showcase)]"
                >
                  <WarmSunsetHairline />
                  <div
                    className="p-5 sm:p-7 bg-[var(--surface-showcase)]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  >
                    <div className="relative border border-[var(--border-secondary)] bg-[var(--surface-primary)] p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-widest">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 bg-[var(--ink-on-accent)] pixel-blink-step"
                          />
                          {activeProject.ongoingSpec.statusLabel}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                          PRIVATE WORKSPACE
                        </span>
                      </div>

                      <p className="font-display text-base sm:text-lg font-medium text-[var(--ink-primary)]">
                        {activeProject.ongoingSpec.headline}
                      </p>
                      <SteppedCornerAccent
                        corner="bottom-right"
                        className="absolute bottom-2 right-2 opacity-75"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Mistral Architectural ML / System Schematic Fallback (e.g. Bananalyze — zero empty visual void) */
                <div
                  data-testid="project-schematic-frame"
                  className="relative overflow-hidden rounded-none border border-[var(--border-hairline)] bg-[var(--surface-showcase)]"
                >
                  <PinnedBlueprintCorners />
                  <WarmSunsetHairline />
                  <div className="relative p-5 sm:p-6 space-y-5">
                    <div
                      aria-hidden="true"
                      className="mistral-bg-dots pointer-events-none absolute inset-0 opacity-35"
                    />
                    <div className="relative z-10 flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                          {activeProject.marketTag}
                        </p>
                        <p className="mt-0.5 font-display text-sm font-medium text-[var(--ink-primary)]">
                          On-Device ML &amp; System Architecture
                        </p>
                      </div>
                      <PixelTelemetryWave />
                    </div>

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeProject.roleContributions.map((item) => (
                        <div
                          key={item.title}
                          className="min-w-0 bg-[var(--surface-primary)] border border-[var(--border-hairline)] p-4 flex flex-col justify-between gap-3"
                        >
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 bg-[var(--accent-orange)]"
                          />
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                              {item.tag}
                            </p>
                            <p className="mt-1 font-display text-sm font-medium text-[var(--ink-primary)]">
                              {item.title}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Concise Role Summary Stacked Above Compact Stack Pills */}
              <div className="flex flex-col gap-3">
                <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)] max-w-2xl">
                  {activeProject.roleSummary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </PanelTransition>
          </div>
        </div>
      </RevealBand>
    </section>
  );
}

export default FreelanceSection;
