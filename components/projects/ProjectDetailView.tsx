"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { ProjectCaseStudy } from "@/types";
import {
  DiagonalPixelCascade,
  DraftingArc,
  MistralSwapArrow,
  PinnedBlueprintCorners,
  PixelArrowTrail,
  PixelChevron,
  RailPinDots,
} from "@/components/layout/PixelMotifs";
import { PixelTelemetryWave } from "@/components/layout/PixelSprites";
import { WarmSunsetHairline } from "@/components/sections/AppVisualFrame";
import {
  MistralHeadlineReveal,
  MistralHeroPhrase,
  RevealBand,
} from "@/components/motion/MistralMotion";

export interface ProjectDetailViewProps {
  study: ProjectCaseStudy;
  prev: ProjectCaseStudy;
  next: ProjectCaseStudy;
  totalCount: number;
}

interface TocItem {
  id: string;
  index: string;
  label: string;
}

function PixelArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="7" width="10" height="2" fill="currentColor" />
      <rect x="8" y="3" width="2" height="2" fill="currentColor" />
      <rect x="10" y="5" width="2" height="2" fill="currentColor" />
      <rect x="12" y="7" width="2" height="2" fill="currentColor" />
      <rect x="10" y="9" width="2" height="2" fill="currentColor" />
      <rect x="8" y="11" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone: ProjectCaseStudy["statusTone"];
}) {
  if (tone === "ongoing") {
    return (
      <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider">
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 bg-[var(--ink-on-accent)] pixel-blink-step"
        />
        <span>{label}</span>
      </span>
    );
  }

  if (tone === "enterprise") {
    return (
      <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[var(--surface-invert)] text-[var(--ink-invert)] border border-[var(--border-invert)] font-mono text-[11px] font-medium uppercase tracking-wider">
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 bg-[var(--accent-yellow)]"
        />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] border border-[var(--border-secondary)] bg-[var(--surface-secondary)] text-[var(--ink-primary)] font-mono text-[11px] font-medium uppercase tracking-wider">
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 bg-[var(--accent-orange)]"
      />
      <span>{label}</span>
    </span>
  );
}

function HeroVisualStage({ study }: { study: ProjectCaseStudy }) {
  const screens = study.screens ?? [];
  const [heroScreenIdx, setHeroScreenIdx] = useState(0);

  // Code surface visual for open-source developer tools (Isle, Volta)
  if (study.visualKind === "code" && study.codeSnippet) {
    return (
      <div
        data-testid="detail-hero-visual"
        className="relative overflow-hidden border border-[var(--border-invert)] bg-[var(--surface-invert)] text-[var(--ink-invert)] rounded-none"
      >
        <PinnedBlueprintCorners tone="invert" />
        <WarmSunsetHairline />
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-invert)]">
            <div className="flex items-center gap-3 min-w-0">
              {study.iconPath && (
                <div className="w-10 h-10 p-1 rounded-[8px] border border-[var(--border-invert)] bg-[var(--surface-invert-code)] flex items-center justify-center shrink-0">
                  <img
                    src={study.iconPath}
                    alt={`${study.title} icon`}
                    width={32}
                    height={32}
                    className="w-full h-full object-contain rounded-[4px]"
                  />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-yellow)] truncate">
                  {study.codeSnippet.filename}
                </p>
                <p className="font-mono text-[11px] text-[var(--ink-invert-muted)] truncate">
                  {study.marketTag}
                </p>
              </div>
            </div>
            <PixelTelemetryWave />
          </div>

          <div className="bg-[var(--surface-invert-code)] border border-[var(--border-invert)] p-4 sm:p-5 overflow-x-auto">
            <pre className="font-code text-xs sm:text-[13px] leading-[1.65] text-[var(--ink-invert-secondary)] whitespace-pre-wrap break-words">
              <code>{study.codeSnippet.code}</code>
            </pre>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-invert-muted)]">
            <span>{study.codeSnippet.language}</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-yellow)]">
              <span>READY TO INTEGRATE</span>
              <span
                aria-hidden="true"
                className="w-1.5 h-3 bg-[var(--accent-yellow)] pixel-blink-step"
              />
            </span>
          </div>
        </div>
      </div>
    );
  }

  // NDA-safe schematic preview for restricted enterprise software (OpeLab)
  if (study.visualKind === "schematic" && study.schematicSpec) {
    return (
      <div
        data-testid="detail-hero-visual"
        className="relative overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-showcase)] rounded-none"
      >
        <PinnedBlueprintCorners />
        <WarmSunsetHairline />
        <div className="relative p-5 sm:p-6 space-y-4">
          <div
            aria-hidden="true"
            className="mistral-bg-dots pointer-events-none absolute inset-0 opacity-35"
          />
          <div className="relative z-10 flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-orange)]">
                {study.schematicSpec.classification}
              </p>
              <p className="mt-0.5 font-display text-sm sm:text-base font-medium text-[var(--ink-primary)] truncate">
                {study.schematicSpec.architectureTitle}
              </p>
            </div>
            <PixelTelemetryWave />
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {study.schematicSpec.modules.map((mod, idx) => (
              <div
                key={mod.name}
                className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-orange)]">
                    0{idx + 1} · {mod.layer}
                  </span>
                </div>
                <p className="font-display text-sm font-medium text-[var(--ink-primary)]">
                  {mod.name}
                </p>
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {mod.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Multi-screen interactive preview for web/Figma platforms (Nifia, MinDTain)
  if (study.visualKind === "screens" && screens.length > 0) {
    const active = screens[heroScreenIdx] ?? screens[0];
    return (
      <div
        data-testid="detail-hero-visual"
        className="relative overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-showcase)] rounded-none"
      >
        <PinnedBlueprintCorners />
        <WarmSunsetHairline />
        <div className="relative p-3 sm:p-5 space-y-3">
          <div
            aria-hidden="true"
            className="mistral-bg-dots pointer-events-none absolute inset-0 opacity-35"
          />
          {screens.length > 1 && (
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div
                role="group"
                aria-label={`${study.title} preview screens`}
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-primary)]"
              >
                {screens.map((screen, idx) => {
                  const selected = idx === heroScreenIdx;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setHeroScreenIdx(idx)}
                      className={`min-h-[40px] px-3 rounded-[4px] font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
                        selected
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
                0{heroScreenIdx + 1} / 0{screens.length}
              </span>
            </div>
          )}

          <div className="relative z-10 rounded-[8px] overflow-hidden border border-[var(--border-secondary)] bg-[var(--surface-logo-plate)]">
            <img
              src={active.imagePath}
              alt={active.alt}
              className="w-full h-auto max-h-[400px] object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  // Phone mockups gallery for Play Store mobile apps
  const isTwoUp = screens.length === 2;
  return (
    <div
      data-testid="detail-hero-visual"
      className="relative overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-showcase)] rounded-none"
    >
      <PinnedBlueprintCorners />
      <WarmSunsetHairline />
      <div className="relative p-3 sm:p-5">
        <div
          aria-hidden="true"
          className="mistral-bg-dots pointer-events-none absolute inset-0 opacity-35"
        />
        <div
          className={`relative z-10 flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1.5 sm:pb-0 sm:overflow-visible sm:grid ${
            isTwoUp
              ? "sm:grid-cols-2 sm:max-w-[440px] sm:mx-auto sm:gap-4"
              : "sm:grid-cols-3 sm:gap-3"
          }`}
        >
          {screens.map((screen) => (
            <figure
              key={screen.id}
              className="shrink-0 w-[196px] sm:w-auto sm:shrink snap-start rounded-[20px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] p-1.5"
            >
              <div className="aspect-[9/16] w-full overflow-hidden rounded-[14px] bg-[var(--surface-cream)]">
                <img
                  src={screen.imagePath}
                  alt={screen.alt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailView({
  study,
  prev,
  next,
  totalCount,
}: ProjectDetailViewProps) {
  const tocItems: TocItem[] = [
    { id: "overview", index: "01", label: "Overview" },
    { id: "specs", index: "02", label: "Key Specs" },
    { id: "architecture", index: "03", label: "Architecture" },
    { id: "highlights", index: "04", label: "Highlights" },
    {
      id: "showcase",
      index: "05",
      label: study.visualKind === "code" ? "Code Surface" : "Visual Walkthrough",
    },
    { id: "stack", index: "06", label: "Tech Stack" },
  ];

  const [activeSection, setActiveSection] = useState<string>(tocItems[0].id);
  const [selectedWalkthroughIdx, setSelectedWalkthroughIdx] = useState<number>(0);

  // Guarded native IntersectionObserver scroll-spy for sticky left TOC
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const sectionIds = ["overview", "specs", "architecture", "highlights", "showcase", "stack"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -60% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [study.slug]);

  const activeTocIndex = Math.max(
    0,
    tocItems.findIndex((item) => item.id === activeSection)
  );
  const walkthroughScreens = study.screens ?? [];
  const activeWalkthroughScreen =
    walkthroughScreens[selectedWalkthroughIdx] ?? walkthroughScreens[0] ?? null;

  return (
    <main className="bg-[var(--surface-primary)] text-[var(--ink-primary)]">
      {/* ================================================================
          1. 100svh Editorial Case Study Hero (Mistral Release Page Rhythm)
          ================================================================ */}
      <section
        data-testid="case-study-hero"
        className="relative overflow-hidden bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] lg:min-h-[calc(100svh-3rem)] flex flex-col justify-between"
      >
        <div
          aria-hidden="true"
          className="mistral-bg-grid pointer-events-none absolute inset-0 opacity-40"
        />
        <DiagonalPixelCascade
          variant="warm"
          className="hidden lg:block absolute top-0 right-0 opacity-85"
        />
        <DraftingArc
          corner="bottom-left"
          size={156}
          className="hidden lg:block pointer-events-none select-none absolute bottom-0 left-0 opacity-70"
        />

        {/* Top Breadcrumb Bar */}
        <div className="relative z-10 border-b border-[var(--border-hairline)] bg-[var(--surface-secondary)]">
          <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={study.backSectionHref}
              data-testid="case-study-back-link"
              className="group inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 font-mono text-xs uppercase tracking-wider text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[4px]"
            >
              <PixelChevron
                direction="right"
                size={9}
                className="rotate-180 text-[var(--accent-orange)] transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:transform-none"
              />
              <span>Back to {study.backSectionLabel}</span>
            </Link>

            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <span>
                CASE STUDY {study.index} /{" "}
                {String(totalCount).padStart(2, "0")}
              </span>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--ink-secondary)]">
                {study.category}
              </span>
            </div>
          </div>
        </div>

        {/* Center Editorial Stage */}
        <div className="relative z-10 flex-1 flex items-center w-full mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-10 sm:py-14 lg:py-16">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                {study.iconPath && (
                  <div className="w-12 h-12 p-1.5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={study.iconPath}
                      alt={`${study.title} icon`}
                      width={40}
                      height={40}
                      className="w-full h-full object-contain rounded-[8px]"
                    />
                  </div>
                )}
                <StatusBadge label={study.statusLabel} tone={study.statusTone} />
              </div>

              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  {study.marketTag}
                </p>
                <h1 className="font-display font-medium tracking-[-0.02em] text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.04] text-[var(--ink-primary)]">
                  <MistralHeroPhrase text={study.title} baseDelayMs={60} charStepMs={20} />
                </h1>
                <p className="text-base sm:text-lg leading-[1.6] text-[var(--ink-secondary)] max-w-xl">
                  {study.subtitle}
                </p>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {study.primaryCta && (
                  <a
                    href={study.primaryCta.url}
                    target={study.primaryCta.external ? "_blank" : undefined}
                    rel={
                      study.primaryCta.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group inline-flex items-center gap-2.5 min-h-[46px] px-5 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                  >
                    <span>{study.primaryCta.label}</span>
                    <MistralSwapArrow direction="up-right" size={11} />
                  </a>
                )}

                <a
                  href="#overview"
                  className="group inline-flex items-center gap-2.5 min-h-[46px] px-4 py-2.5 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-secondary)] hover:bg-[var(--surface-tertiary)] text-sm font-medium text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
                >
                  <span>Explore breakdown</span>
                  <PixelArrowTrail direction="down" size={7} />
                </a>
              </div>
            </div>

            {/* Right Pinned Visual Showcase */}
            <div className="lg:col-span-6 min-w-0">
              <HeroVisualStage study={study} />
            </div>
          </div>
          <RailPinDots position="bottom" />
        </div>

        {/* Bottom 4-Cell Key Metadata Strip */}
        <div className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--surface-sand)]">
          <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[var(--border-hairline)]">
            <div className="px-5 sm:px-7 py-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Role
              </p>
              <p className="mt-1 font-display text-sm sm:text-[15px] font-medium text-[var(--ink-primary)]">
                {study.role}
              </p>
            </div>
            <div className="px-5 sm:px-7 py-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Organization
              </p>
              <p className="mt-1 font-display text-sm sm:text-[15px] font-medium text-[var(--ink-primary)]">
                {study.organization}
              </p>
            </div>
            <div className="px-5 sm:px-7 py-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Timeline
              </p>
              <p className="mt-1 font-display text-sm sm:text-[15px] font-medium text-[var(--ink-primary)]">
                {study.period}
              </p>
            </div>
            <div className="px-5 sm:px-7 py-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Market
              </p>
              <p className="mt-1 font-display text-sm sm:text-[15px] font-medium text-[var(--ink-primary)]">
                {study.market}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. Editorial 2-Column Body (Sticky Left TOC + Structured Prose)
          ================================================================ */}
      <div className="bg-[var(--surface-primary)]">
        <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] flex flex-col lg:flex-row items-start">
          {/* Sticky Left TOC Rail */}
          <aside
            aria-label="Case study table of contents"
            className="w-full lg:w-[256px] shrink-0 lg:sticky lg:top-[var(--sticky-rail-top,3rem)] transition-[top] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none p-6 sm:p-8 lg:py-12 lg:px-6 border-b lg:border-b-0 border-[var(--border-hairline)]"
          >
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)] mb-3 px-1">
              ON THIS PAGE
            </p>
            <nav
              data-testid="case-study-toc"
              aria-label="Section index"
              className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] rounded-[12px] overflow-hidden shadow-[0_1px_2px_rgba(24,24,27,0.04)]"
            >
              <ul className="divide-y divide-[var(--border-hairline)]">
                {tocItems.map((item) => {
                  const isActive = item.id === activeSection;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setActiveSection(item.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`flex items-center justify-between gap-2 min-h-[44px] px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                          isActive
                            ? "bg-[var(--surface-orange-tint)] text-[var(--ink-primary)]"
                            : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                            {item.index}
                          </span>
                          <span className="font-display text-[13px] font-medium truncate">
                            {item.label}
                          </span>
                        </span>
                        <PixelArrowRight
                          className={`text-[var(--accent-orange)] transition-all duration-200 motion-reduce:transition-none ${
                            isActive
                              ? "opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-1"
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Progress pip strip */}
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center justify-between gap-2 mt-4 px-1 font-mono text-[11px] text-[var(--ink-muted)]"
            >
              <span>
                0{activeTocIndex + 1} / 0{tocItems.length}
              </span>
              <div className="flex items-center gap-1">
                {tocItems.map((item) => (
                  <span
                    key={item.id}
                    className={`h-1.5 transition-all duration-300 motion-reduce:transition-none ${
                      item.id === activeSection
                        ? "w-4 bg-[var(--accent-orange)]"
                        : "w-1.5 bg-[var(--border-secondary)]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </aside>

          {/* Right Editorial Content Column */}
          <article className="flex-1 min-w-0 w-full lg:border-l lg:border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
            {/* 01 · Overview */}
            <section
              id="overview"
              className="scroll-mt-20 p-6 sm:p-10 lg:p-12 space-y-8"
            >
              <RevealBand mode="lift" className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  01 · OVERVIEW
                </p>
                <h2 className="font-display font-medium tracking-[-0.015em] text-[26px] sm:text-[34px] leading-[1.12] text-[var(--ink-primary)]">
                  <MistralHeadlineReveal text="Problem context & engineering direction." />
                </h2>
                <p className="text-base sm:text-[17px] leading-[1.7] text-[var(--ink-secondary)] max-w-[68ch]">
                  {study.summary}
                </p>
              </RevealBand>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[var(--border-hairline)] bg-[var(--surface-sand)] p-5 sm:p-6 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                    CHALLENGE
                  </p>
                  <p className="text-sm sm:text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                    {study.challenge}
                  </p>
                </div>
                <div className="border border-[var(--border-hairline)] bg-[var(--surface-primary)] p-5 sm:p-6 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-orange)]">
                    ENGINEERING APPROACH
                  </p>
                  <p className="text-sm sm:text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                    {study.approach}
                  </p>
                </div>
              </div>
            </section>

            {/* 02 · Key Specs & Ownership */}
            <section
              id="specs"
              className="scroll-mt-20 p-6 sm:p-10 lg:p-12 space-y-8"
            >
              <RevealBand mode="lift" className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  02 · KEY SPECIFICATIONS
                </p>
                <h2 className="font-display font-medium tracking-[-0.015em] text-[26px] sm:text-[34px] leading-[1.12] text-[var(--ink-primary)]">
                  System facts &amp; role ownership.
                </h2>
              </RevealBand>

              {/* 4-cell Modular Spec Matrix */}
              <div
                data-testid="case-study-spec-matrix"
                className="grid grid-cols-1 sm:grid-cols-2 border border-[var(--border-hairline)] divide-y sm:divide-y-0 sm:gap-px bg-[var(--border-hairline)]"
              >
                {study.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-[var(--surface-primary)] p-5 sm:p-6 space-y-1.5"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {spec.label}
                    </p>
                    <p className="font-display text-xl sm:text-2xl font-medium text-[var(--ink-primary)]">
                      {spec.value}
                    </p>
                    {spec.note && (
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {spec.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* 3 Role Contribution Cards */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                  OWNED PILLARS
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {study.roleContributions.map((item, idx) => (
                    <div
                      key={item.title}
                      className="border border-[var(--border-hairline)] bg-[var(--surface-secondary)] p-4 flex flex-col justify-between gap-3"
                    >
                      <span className="font-mono text-[11px] text-[var(--accent-orange)]">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="font-display text-sm sm:text-[15px] font-medium text-[var(--ink-primary)]">
                          {item.title}
                        </p>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                          {item.tag}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 03 · Architecture & Flow */}
            <section
              id="architecture"
              className="scroll-mt-20 p-6 sm:p-10 lg:p-12 space-y-8"
            >
              <RevealBand
                mode="lift"
                className="flex flex-wrap items-end justify-between gap-4"
              >
                <div className="space-y-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                    03 · ARCHITECTURE &amp; FLOW
                  </p>
                  <h2 className="font-display font-medium tracking-[-0.015em] text-[26px] sm:text-[34px] leading-[1.12] text-[var(--ink-primary)]">
                    {study.architectureTitle}
                  </h2>
                </div>
                <PixelTelemetryWave />
              </RevealBand>

              {/* 4-step Pipeline */}
              <div
                data-testid="case-study-architecture-flow"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {study.architectureFlow.map((stage) => (
                  <div
                    key={stage.step}
                    className="group relative border border-[var(--border-hairline)] bg-[var(--surface-primary)] p-5 space-y-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent-orange)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--accent-orange)]">
                        STEP {stage.step}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 bg-[var(--accent-yellow)]"
                      />
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-medium text-[var(--ink-primary)]">
                      {stage.title}
                    </h3>
                    <p className="text-sm leading-[1.6] text-[var(--ink-secondary)]">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* NDA-Safe Constraints Panel (rendered for OpeLab) */}
              {study.schematicSpec && (
                <div
                  data-testid="case-study-nda-constraints"
                  className="border border-[var(--border-secondary)] bg-[var(--surface-sand)] p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-primary)] font-bold">
                      {study.schematicSpec.classification}
                    </p>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      SECURITY CONSTRAINTS
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {study.schematicSpec.constraints.map((constraint) => (
                      <li
                        key={constraint}
                        className="flex items-start gap-3 text-sm text-[var(--ink-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[var(--accent-orange)] shrink-0"
                        />
                        <span>{constraint}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* 04 · Engineering Highlights */}
            <section
              id="highlights"
              className="scroll-mt-20 p-6 sm:p-10 lg:p-12 space-y-6"
            >
              <RevealBand mode="lift" className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  04 · ENGINEERING HIGHLIGHTS
                </p>
                <h2 className="font-display font-medium tracking-[-0.015em] text-[26px] sm:text-[34px] leading-[1.12] text-[var(--ink-primary)]">
                  Key deliverables shipped.
                </h2>
              </RevealBand>

              <ol className="border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {study.highlights.map((highlight, idx) => (
                  <li
                    key={highlight}
                    className="p-5 sm:p-6 flex items-start gap-4 sm:gap-6 bg-[var(--surface-primary)]"
                  >
                    <span className="font-mono text-xs font-bold text-[var(--accent-orange)] pt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-base leading-[1.65] text-[var(--ink-secondary)] max-w-[65ch]">
                      {highlight}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 05 · Visual Walkthrough or Code Surface */}
            <section
              id="showcase"
              className="scroll-mt-20 p-6 sm:p-10 lg:p-12 space-y-6"
            >
              <RevealBand mode="lift" className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  05 ·{" "}
                  {study.visualKind === "code"
                    ? "CODE SURFACE"
                    : "VISUAL WALKTHROUGH"}
                </p>
                <h2 className="font-display font-medium tracking-[-0.015em] text-[26px] sm:text-[34px] leading-[1.12] text-[var(--ink-primary)]">
                  {study.visualKind === "code"
                    ? "Minimal API surface & ergonomics."
                    : "Product screens & interface preview."}
                </h2>
              </RevealBand>

              {study.visualKind === "code" && study.codeSnippet ? (
                <div
                  data-testid="case-study-code-surface"
                  className="border border-[var(--border-invert)] bg-[var(--surface-invert-code)] text-[var(--ink-invert)] overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-[var(--border-invert)] flex items-center justify-between gap-2 bg-[var(--surface-invert)]">
                    <span className="font-mono text-xs text-[var(--ink-invert-secondary)]">
                      {study.codeSnippet.filename}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-yellow)]">
                      {study.codeSnippet.language}
                    </span>
                  </div>
                  <pre className="p-5 sm:p-6 font-code text-xs sm:text-sm leading-[1.7] text-[var(--ink-invert-secondary)] overflow-x-auto">
                    <code>{study.codeSnippet.code}</code>
                  </pre>
                </div>
              ) : activeWalkthroughScreen ? (
                <div
                  data-testid="case-study-visual-walkthrough"
                  className="space-y-4"
                >
                  {walkthroughScreens.length > 1 && (
                    <div
                      role="group"
                      aria-label="Walkthrough screen selector"
                      className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)]"
                    >
                      {walkthroughScreens.map((screen, idx) => {
                        const isSelected = idx === selectedWalkthroughIdx;
                        return (
                          <button
                            key={screen.id}
                            type="button"
                            data-testid={`walkthrough-tab-${idx}`}
                            aria-pressed={isSelected}
                            onClick={() => setSelectedWalkthroughIdx(idx)}
                            className={`min-h-[44px] sm:min-h-[40px] px-3.5 rounded-[4px] font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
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
                  )}

                  <div className="relative border border-[var(--border-hairline)] bg-[var(--surface-showcase)] overflow-hidden">
                    <PinnedBlueprintCorners />
                    <WarmSunsetHairline />
                    <div className="relative p-4 sm:p-6 flex justify-center">
                      <div
                        aria-hidden="true"
                        className="mistral-bg-dots pointer-events-none absolute inset-0 opacity-35"
                      />
                      <img
                        src={activeWalkthroughScreen.imagePath}
                        alt={activeWalkthroughScreen.alt}
                        className={`relative z-10 rounded-[12px] border border-[var(--border-secondary)] bg-[var(--surface-logo-plate)] ${
                          study.visualKind === "screens"
                            ? "w-full h-auto max-h-[540px] object-cover object-top"
                            : "w-full max-w-[300px] aspect-[9/16] object-cover object-top"
                        }`}
                      />
                    </div>
                  </div>

                  {study.ndaNote && (
                    <p className="font-mono text-xs text-[var(--ink-muted)] border-l-2 border-[var(--accent-orange)] pl-3">
                      {study.ndaNote}
                    </p>
                  )}
                </div>
              ) : null}
            </section>

            {/* 06 · Tech Stack & Action Bar */}
            <section
              id="stack"
              className="scroll-mt-20 p-6 sm:p-10 lg:p-12 space-y-6"
            >
              <RevealBand mode="lift" className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  06 · TECH STACK
                </p>
                <h2 className="font-display font-medium tracking-[-0.015em] text-[26px] sm:text-[34px] leading-[1.12] text-[var(--ink-primary)]">
                  Core technologies used.
                </h2>
              </RevealBand>

              <div className="flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-[4px] border border-[var(--border-secondary)] bg-[var(--surface-secondary)] font-mono text-xs text-[var(--ink-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                {study.primaryCta && (
                  <a
                    href={study.primaryCta.url}
                    target={study.primaryCta.external ? "_blank" : undefined}
                    rel={
                      study.primaryCta.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
                  >
                    <span>{study.primaryCta.label}</span>
                    <MistralSwapArrow direction="up-right" size={11} />
                  </a>
                )}

                <Link
                  href={study.backSectionHref}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] hover:bg-[var(--surface-secondary)] text-sm font-medium text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
                >
                  <PixelChevron direction="right" size={9} className="rotate-180" />
                  <span>Back to {study.backSectionLabel}</span>
                </Link>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* ================================================================
          3. Previous / Next Case Study Band (Orange Slide Hover Cards)
          ================================================================ */}
      <nav
        aria-label="Adjacent case studies"
        data-testid="case-study-adjacent-nav"
        className="border-y border-[var(--border-hairline)] bg-[var(--surface-sand)]"
      >
        <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)]">
          {/* Previous Case Study */}
          <Link
            href={`/projects/${prev.slug}`}
            data-testid="case-study-prev-link"
            className="group relative overflow-hidden p-6 sm:p-10 flex flex-col justify-between gap-4 bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:text-white focus-visible:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[var(--surface-brand)] -translate-x-full group-hover:translate-x-0 group-focus-visible:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            >
              <span className="brand-grain-overlay absolute inset-0 opacity-[0.14] mix-blend-overlay" />
            </span>

            <span className="relative z-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)] group-hover:text-white transition-colors">
              <PixelChevron direction="right" size={9} className="rotate-180" />
              <span>Previous Case Study · {prev.index}</span>
            </span>
            <div className="relative z-10 space-y-1">
              <p className="font-display text-xl sm:text-2xl font-medium">
                {prev.title}
              </p>
              <p className="text-sm text-[var(--ink-secondary)] group-hover:text-white transition-colors line-clamp-1">
                {prev.subtitle}
              </p>
            </div>
          </Link>

          {/* Next Case Study */}
          <Link
            href={`/projects/${next.slug}`}
            data-testid="case-study-next-link"
            className="group relative overflow-hidden p-6 sm:p-10 flex flex-col justify-between gap-4 md:items-end md:text-right bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:text-white focus-visible:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[var(--surface-brand)] -translate-x-full group-hover:translate-x-0 group-focus-visible:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            >
              <span className="brand-grain-overlay absolute inset-0 opacity-[0.14] mix-blend-overlay" />
            </span>

            <span className="relative z-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)] group-hover:text-white transition-colors">
              <span>Next Case Study · {next.index}</span>
              <MistralSwapArrow direction="right" size={9} tone="invert" />
            </span>
            <div className="relative z-10 space-y-1">
              <p className="font-display text-xl sm:text-2xl font-medium">
                {next.title}
              </p>
              <p className="text-sm text-[var(--ink-secondary)] group-hover:text-white transition-colors line-clamp-1">
                {next.subtitle}
              </p>
            </div>
          </Link>
        </div>
      </nav>
    </main>
  );
}

export default ProjectDetailView;
