"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FORMAL_EXPERIENCES } from "@/data/portfolio";
import { APP_ID_TO_CASE_STUDY_SLUG } from "@/data/case-studies";
import type {
  ArchitectureIconKind,
  ExperienceArchitectureSpec,
  FormalExperienceItem,
} from "@/types";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import {
  DiagonalPixelCascade,
  DraftingArc,
  PinnedBlueprintCorners,
  PixelChevron,
  RailPinDots,
} from "@/components/layout/PixelMotifs";
import {
  PixelBriefcaseSignalSprite,
  PixelTelemetryWave,
} from "@/components/layout/PixelSprites";
import {
  MISTRAL_EASE,
  MistralHeadlineReveal,
  PanelTransition,
  RevealBand,
  isEnvironmentWithoutIO,
} from "@/components/motion/MistralMotion";
import { motion } from "framer-motion";

/** Crisp 16x16 integer-snapped pixelated right-arrow matching Mistral's sticky nav active indicator */
function PixelArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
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

/** Original 16x16 integer-grid pixel icons for engineering blueprint visuals */
function ArchitecturePixelIcon({ kind }: { kind: ArchitectureIconKind }) {
  switch (kind) {
    case "ui":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="3" y="1" width="10" height="14" fill="#18181b" />
          <rect x="4" y="2" width="8" height="10" fill="#fafaf4" />
          <rect x="5" y="3" width="6" height="3" fill="#fa500f" />
          <rect x="5" y="7" width="3" height="4" fill="#ffaf01" />
          <rect x="9" y="7" width="2" height="4" fill="#ff8204" />
          <rect x="7" y="13" width="2" height="1" fill="#fafaf4" />
        </svg>
      );
    case "jobs":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="6" y="2" width="4" height="2" fill="#ff8204" />
          <rect x="4" y="4" width="8" height="6" fill="#ffaf01" />
          <rect x="3" y="10" width="10" height="2" fill="#fa500f" />
          <rect x="6" y="12" width="4" height="2" fill="#18181b" />
          <rect x="11" y="2" width="3" height="3" fill="#e51300" />
        </svg>
      );
    case "links":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="2" y="6" width="5" height="4" fill="#151524" />
          <rect x="3" y="7" width="3" height="2" fill="#ffaf01" />
          <rect x="9" y="6" width="5" height="4" fill="#151524" />
          <rect x="10" y="7" width="3" height="2" fill="#fa500f" />
          <rect x="6" y="7" width="4" height="2" fill="#ff8204" />
        </svg>
      );
    case "billing":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="1" y="3" width="14" height="10" fill="#151524" />
          <rect x="2" y="4" width="12" height="2" fill="#fa500f" />
          <rect x="2" y="7" width="4" height="3" fill="#ffaf01" />
          <rect x="8" y="8" width="5" height="1" fill="#fafaf4" />
          <rect x="8" y="10" width="3" height="1" fill="#ff8204" />
        </svg>
      );
    case "api":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="12" height="4" fill="#151524" />
          <rect x="3" y="3" width="2" height="2" fill="#ffaf01" />
          <rect x="7" y="3" width="5" height="2" fill="#fa500f" />
          <rect x="2" y="7" width="12" height="4" fill="#151524" />
          <rect x="3" y="8" width="2" height="2" fill="#ff8204" />
          <rect x="7" y="8" width="5" height="2" fill="#fafaf4" />
          <rect x="6" y="12" width="4" height="2" fill="#fa500f" />
        </svg>
      );
    case "globe":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 16 16"
          fill="none"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="5" y="2" width="6" height="2" fill="#fa500f" />
          <rect x="3" y="4" width="10" height="8" fill="#ff8204" />
          <rect x="5" y="4" width="6" height="8" fill="#ffaf01" />
          <rect x="3" y="7" width="10" height="2" fill="#151524" />
          <rect x="7" y="2" width="2" height="12" fill="#151524" />
          <rect x="5" y="12" width="6" height="2" fill="#e51300" />
        </svg>
      );
  }
}

/** Mistral-style editorial blueprint visual panel for roles without public store screenshots */
function ExperienceArchitectureVisual({
  spec,
}: {
  spec: ExperienceArchitectureSpec;
}) {
  return (
    <div
      data-testid="formal-architecture-visual"
      className="relative overflow-hidden w-full h-full min-h-[280px] sm:min-h-[320px] bg-[var(--surface-showcase)] border border-[var(--border-hairline)] rounded-none p-5 sm:p-7 flex flex-col justify-between gap-6"
    >
      <PinnedBlueprintCorners />
      <div
        aria-hidden="true"
        className="mistral-bg-dots pointer-events-none absolute inset-0 opacity-35"
      />
      {/* Top architectural bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] truncate">
            {spec.eyebrow}
          </p>
          <p className="mt-0.5 font-display text-sm font-medium text-[var(--ink-primary)] truncate">
            {spec.title}
          </p>
        </div>
        <PixelTelemetryWave />
      </div>

      {/* 3 Pixel-craft delivery pillars inside crisp 1px architectural cells */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
        {spec.modules.map((mod) => (
          <div
            key={mod.id}
            className="group relative min-w-0 bg-[var(--surface-primary)] border border-[var(--border-hairline)] p-3.5 sm:p-4 flex flex-col justify-between gap-3.5 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent-orange)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none"
            />
            <div className="w-10 h-10 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-center shrink-0">
              <ArchitecturePixelIcon kind={mod.iconKind} />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] leading-snug break-words">
                {mod.meta}
              </p>
              <p className="mt-1 font-display text-sm font-medium text-[var(--ink-primary)] leading-snug break-words">
                {mod.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom status hairline */}
      <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        <span>{spec.footerLeft}</span>
        <span className="text-[var(--ink-primary)]">{spec.footerRight}</span>
      </div>
    </div>
  );
}

/** Mistral-style soft neutral CTA button with sliding pixel-chevron hover swap */
function MistralSwapButton({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/btn relative inline-flex items-center justify-center min-h-[48px] px-4 py-2 rounded-[6px] bg-[var(--surface-secondary)] hover:bg-[var(--surface-tertiary)] border border-[var(--border-hairline)] text-[var(--ink-primary)] font-display text-sm sm:text-[15px] font-medium transition-colors overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
    >
      <span className="relative inline-flex items-center gap-2.5">
        <PixelChevron
          direction="right"
          size={9}
          className="absolute -left-5 opacity-0 -translate-x-2 transition-all duration-300 group-hover/btn:left-0 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 text-[var(--accent-orange)] motion-reduce:hidden"
        />
        <span className="transition-transform duration-300 group-hover/btn:translate-x-4 motion-reduce:transform-none">
          {label}
        </span>
        <PixelChevron
          direction="right"
          size={9}
          className="transition-all duration-300 group-hover/btn:translate-x-6 group-hover/btn:opacity-0 text-[var(--ink-primary)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:group-hover/btn:opacity-100"
        />
      </span>
    </a>
  );
}

/** Individual Formal Experience Card supporting single app, multi-app switcher, or blueprint visual */
function FormalExperienceCard({
  exp,
  isAlternated,
  cardRef,
}: {
  exp: FormalExperienceItem;
  isAlternated: boolean;
  cardRef: (el: HTMLElement | null) => void;
}) {
  const apps = exp.shippedApps?.length
    ? exp.shippedApps
    : exp.shippedApp
      ? [exp.shippedApp]
      : [];
  const [selectedAppId, setSelectedAppId] = useState<string>(
    apps[0]?.id ?? ""
  );

  const activeApp =
    apps.find((a) => a.id === selectedAppId) ?? apps[0] ?? null;

  const ctaHref = activeApp ? activeApp.storeListing.storeUrl : exp.url;
  const ctaLabel =
    apps.length > 1 && activeApp
      ? `${activeApp.name} on Play`
      : exp.ctaLabel;
  const caseStudySlug = activeApp
    ? APP_ID_TO_CASE_STUDY_SLUG[activeApp.id]
    : undefined;

  const noIO = isEnvironmentWithoutIO();

  return (
    <motion.article
      id={`formal-card-${exp.id}`}
      ref={cardRef}
      data-exp-id={exp.id}
      data-testid={`formal-card-${exp.id}`}
      {...(noIO
        ? {}
        : {
            initial: { opacity: 0, y: 28, scale: 0.98 },
            whileInView: { opacity: 1, y: 0, scale: 1 },
            viewport: { once: true, amount: 0.14 },
            transition: { duration: 0.62, ease: MISTRAL_EASE },
          })}
      className="scroll-mt-36 lg:scroll-mt-20 border-b border-[var(--border-hairline)] p-5 sm:p-7 lg:p-8 flex flex-col xl:flex-row xl:items-center gap-6 xl:gap-7 bg-[var(--surface-primary)]"
    >
      {/* Text + Metadata + CTA Column (stacks cleanly above visual on <1280px, alternates zigzag on xl+) */}
      <div
        className={`flex flex-col items-start justify-between gap-5 xl:w-[32%] shrink-0 ${
          isAlternated ? "xl:order-last" : ""
        }`}
      >
        <div className="space-y-3.5 w-full">
          {/* Company identity + employment type + period meta */}
          <div className="flex items-center gap-3">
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
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {exp.periodLabel}
                </span>
                {exp.isCurrent ? (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider">
                    CURRENT
                  </span>
                ) : (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] text-[var(--ink-secondary)] font-mono text-[11px] uppercase tracking-wider">
                    {exp.employmentType}
                  </span>
                )}
              </div>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                {exp.role} &middot; {exp.location}
              </p>
            </div>
          </div>

          {/* Card Headline (Mistral H4 28–30px medium) */}
          <h3 className="font-display font-medium tracking-[-0.015em] text-[24px] sm:text-[28px] lg:text-[30px] leading-[1.15] text-[var(--ink-primary)]">
            {exp.company}
          </h3>

          {/* Concise Role Impact Summary */}
          <p className="text-sm sm:text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
            {exp.roleSummary}
          </p>

          {/* Compact Stack Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {exp.stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Mistral-style soft neutral hover-swap CTA + optional Case Study link */}
        <div className="flex flex-wrap items-center gap-2.5">
          <MistralSwapButton href={ctaHref} label={ctaLabel} />
          {caseStudySlug && (
            <Link
              href={`/projects/${caseStudySlug}`}
              data-testid={`case-study-link-${caseStudySlug}`}
              className="group/cs inline-flex items-center gap-2 min-h-[48px] px-4 py-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-primary)] hover:bg-[var(--surface-orange-tint)] hover:border-[var(--accent-orange)] text-[var(--ink-primary)] font-display text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
            >
              <span>Case study</span>
              <PixelChevron
                direction="right"
                size={9}
                className="text-[var(--accent-orange)] transition-transform duration-200 group-hover/cs:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
              />
            </Link>
          )}
        </div>
      </div>

      {/* Visual Showcase Area (100% width below xl, generous 68% width on xl+) */}
      <div className="w-full xl:w-[68%] min-w-0">
        {activeApp ? (
          <div className="space-y-3">
            {/* Multi-App Pill Switcher when employer shipped multiple Play Store apps (e.g. Fata Organa Solusi) */}
            {apps.length > 1 && (
              <div
                role="group"
                aria-label={`Shipped apps at ${exp.company}`}
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)]"
              >
                {apps.map((app) => {
                  const isSelected = app.id === activeApp.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      data-testid={`formal-app-tab-${app.id}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedAppId(app.id)}
                      className={`min-h-[44px] sm:min-h-[40px] px-3 rounded-[4px] font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
                        isSelected
                          ? "bg-[var(--cta-bg)] text-[var(--cta-ink)] font-medium"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {app.name}
                    </button>
                  );
                })}
              </div>
            )}

            <PanelTransition transitionKey={activeApp.id} className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={activeApp.storeListing.iconPath}
                  alt={`${activeApp.name} app icon`}
                  width={40}
                  height={40}
                  className="w-10 h-10 shrink-0 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm sm:text-base font-medium text-[var(--ink-primary)] leading-tight">
                    {activeApp.name}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)] truncate">
                    {activeApp.subtitle}
                  </p>
                </div>
              </div>
              <AppVisualFrame app={activeApp} />
            </PanelTransition>
          </div>
        ) : exp.architectureVisual ? (
          <ExperienceArchitectureVisual spec={exp.architectureVisual} />
        ) : null}
      </div>
    </motion.article>
  );
}

export function FormalWorkSection() {
  const [activeId, setActiveId] = useState<string>(FORMAL_EXPERIENCES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const activeExp =
    FORMAL_EXPERIENCES.find((exp) => exp.id === activeId) ??
    FORMAL_EXPERIENCES[0];

  // Scroll-spy synced to the 5 stacked right-hand employment cards
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visible.length > 0) {
          const targetId = visible[0].target.getAttribute("data-exp-id");
          if (targetId) {
            setActiveId(targetId);
          }
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: 0.1,
      }
    );

    FORMAL_EXPERIENCES.forEach((exp) => {
      const node = cardRefs.current[exp.id];
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const handleSelectRole = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    setActiveId(id);
    setMobileMenuOpen(false);

    const target = cardRefs.current[id];
    if (target && typeof target.scrollIntoView === "function") {
      const reduced =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="formal-work"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] lg:min-h-[100svh]"
    >
      {/* Top Centered Editorial Headline Band (mirrors "Mistral lets you decide how AI works in your organization.") */}
      <div className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <DraftingArc
          corner="top-left"
          size={156}
          className="hidden md:block pointer-events-none select-none absolute top-0 left-0 opacity-80"
        />
        <DiagonalPixelCascade
          variant="warm"
          className="hidden lg:block absolute top-0 right-0 opacity-90"
        />
        <DraftingArc
          corner="bottom-right"
          size={136}
          className="hidden lg:block pointer-events-none select-none absolute bottom-0 right-0 opacity-70"
        />
        <RevealBand className="relative mx-auto max-w-7xl px-6 sm:px-10 pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-14 text-center">
          <div className="inline-flex items-center justify-center gap-2.5">
            <PixelBriefcaseSignalSprite size={18} />
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              01 · FORMAL EMPLOYMENT
            </p>
          </div>
          <h2 className="mt-4 mx-auto max-w-3xl font-display font-medium tracking-[-0.015em] text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.08] text-[var(--ink-primary)]">
            <MistralHeadlineReveal text="Full-time, part-time & remote engineering roles." />
          </h2>
          <RailPinDots position="bottom" />
        </RevealBand>
      </div>

      {/* Two-Column Sticky Split Layout: Sticky Left Rounded Nav Card (lg+) / Top Accordion (< lg) + Right Bordered Stack */}
      <div className="mx-auto max-w-[1400px] w-full flex flex-col lg:flex-row lg:gap-8 justify-between items-start px-4 sm:px-6 lg:px-8">
        {/* Sticky Left Navigation Card (lg+) / Sticky Top Accordion Dropdown (< lg) */}
        <aside
          aria-label="Work experience navigation"
          className="shrink-0 w-full lg:w-[232px] sticky top-[var(--sticky-rail-top,3rem)] z-20 bg-[var(--surface-primary)] border-b lg:border-b-0 border-[var(--border-hairline)] py-3 lg:py-10"
        >
          {/* Mobile & Tablet Sticky Accordion Trigger (< lg) */}
          <button
            type="button"
            data-testid="formal-mobile-trigger"
            aria-expanded={mobileMenuOpen}
            aria-controls="formal-nav-list"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`lg:hidden w-full min-h-[48px] px-4 py-3 flex items-center justify-between gap-3 border border-[var(--border-hairline)] rounded-[8px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
              mobileMenuOpen
                ? "bg-[var(--surface-secondary)] rounded-b-none"
                : "bg-[var(--surface-primary)]"
            }`}
          >
            <span className="font-display text-sm font-medium text-[var(--ink-primary)] truncate">
              {activeExp.company}
            </span>
            <PixelChevron
              direction="down"
              size={10}
              className={`text-[var(--ink-primary)] transition-transform duration-300 motion-reduce:transition-none ${
                mobileMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Rounded Mistral Summary Navigation Card (overlay on < lg to prevent scroll-jump layout shift) */}
          <nav
            id="formal-nav-list"
            aria-label="Formal employment roles"
            className={`${
              mobileMenuOpen ? "block" : "hidden"
            } lg:block absolute left-0 right-0 top-[calc(100%-0.75rem)] z-30 lg:static bg-[var(--surface-primary)] border border-t-0 lg:border-t border-[var(--border-hairline)] rounded-b-[12px] lg:rounded-[12px] overflow-hidden shadow-[0_12px_28px_rgba(24,24,27,0.12)] lg:shadow-[0_1px_2px_rgba(24,24,27,0.04)]`}
          >
            <ul className="divide-y divide-[var(--border-hairline)]">
              {FORMAL_EXPERIENCES.map((exp) => {
                const isActive = exp.id === activeId;
                return (
                  <li key={exp.id}>
                    <a
                      href={`#formal-card-${exp.id}`}
                      data-testid={`formal-nav-item-${exp.id}`}
                      data-active={isActive ? "true" : "false"}
                      aria-current={isActive ? "true" : undefined}
                      onClick={(e) => handleSelectRole(e, exp.id)}
                      className={`group w-full min-h-[48px] px-4 py-3 flex items-center justify-between gap-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                        isActive
                          ? "text-[var(--ink-primary)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block font-display text-[14px] font-medium leading-snug">
                          {exp.company}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                          {exp.employmentType}
                        </span>
                      </span>

                      <PixelArrowRight
                        className={`text-[var(--ink-primary)] transition-all duration-200 motion-reduce:transition-none ${
                          isActive
                            ? "opacity-100 translate-x-0 scale-100"
                            : "opacity-0 -translate-x-1 scale-75 pointer-events-none"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Compact Mistral step-progress telemetry bar below sticky nav (lg+) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center justify-between gap-2 mt-3 px-1.5 font-mono text-[11px] text-[var(--ink-muted)]"
          >
            <span>
              {activeExp.index} / {String(FORMAL_EXPERIENCES.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1">
              {FORMAL_EXPERIENCES.map((exp) => {
                const active = exp.id === activeId;
                return (
                  <span
                    key={exp.id}
                    className={`h-1.5 transition-all duration-300 motion-reduce:transition-none ${
                      active
                        ? "w-4 bg-[var(--accent-orange)]"
                        : "w-1.5 bg-[var(--border-secondary)]"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Stacked Editorial Bordered Cards (zero vertical gap, alternating zigzag on xl+) */}
        <div className="w-full flex-1 min-w-0 border-x lg:border-r border-[var(--border-hairline)]">
          <div className="-mb-px">
            {FORMAL_EXPERIENCES.map((exp, index) => (
              <FormalExperienceCard
                key={exp.id}
                exp={exp}
                isAlternated={index % 2 === 1}
                cardRef={(el) => {
                  cardRefs.current[exp.id] = el;
                }}
              />
            ))}
          </div>

          {/* Signature Mistral bottom structural rail spacer */}
          <div
            aria-hidden="true"
            className="hidden lg:block h-10 w-full bg-[var(--surface-primary)]"
          />
        </div>
      </div>
    </section>
  );
}

export default FormalWorkSection;
