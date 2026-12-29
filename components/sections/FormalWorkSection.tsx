"use client";

import React, { useEffect, useRef, useState } from "react";
import { FORMAL_EXPERIENCES } from "@/data/portfolio";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import { RevealBand } from "@/components/motion/MistralMotion";

/** Crisp 15x15 pixelated right-arrow matching Mistral's sticky nav active indicator */
function PixelArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="2" y="7" width="9" height="1.5" fill="currentColor" />
      <rect x="8" y="4" width="1.5" height="1.5" fill="currentColor" />
      <rect x="9.5" y="5.5" width="1.5" height="1.5" fill="currentColor" />
      <rect x="11" y="7" width="1.5" height="1.5" fill="currentColor" />
      <rect x="9.5" y="8.5" width="1.5" height="1.5" fill="currentColor" />
      <rect x="8" y="10" width="1.5" height="1.5" fill="currentColor" />
    </svg>
  );
}

/** Mistral-style editorial blueprint visual panel for agency / multi-client mobile work */
function AgencyArchitectureVisual() {
  const modules = [
    {
      id: "ui",
      title: "Compose & Flutter",
      meta: "CROSS-PLATFORM UI",
      icon: (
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
      ),
    },
    {
      id: "jobs",
      title: "WorkManager & Push",
      meta: "BACKGROUND SYNC",
      icon: (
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
      ),
    },
    {
      id: "links",
      title: "Deep Links & Cloud",
      meta: "FIREBASE ROUTING",
      icon: (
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
      ),
    },
  ];

  return (
    <div
      data-testid="formal-architecture-visual"
      className="w-full h-full min-h-[280px] sm:min-h-[320px] bg-[var(--surface-showcase)] border border-[var(--border-hairline)] rounded-none p-5 sm:p-7 flex flex-col justify-between gap-6"
    >
      {/* Top architectural bar */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)] truncate">
            CLIENT &amp; INTERNAL DELIVERY
          </p>
          <p className="mt-0.5 font-display text-sm font-medium text-[var(--ink-primary)] truncate">
            Mobile Engineering Architecture
          </p>
        </div>
        <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 bg-[var(--accent-yellow)]" />
          <span className="w-2 h-2 bg-[var(--accent-amber)]" />
          <span className="w-2 h-2 bg-[var(--accent-orange)]" />
        </div>
      </div>

      {/* 3 Pixel-craft delivery pillars inside crisp 1px architectural cells */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
        {modules.map((mod) => (
          <div
            key={mod.id}
            className="bg-[var(--surface-primary)] border border-[var(--border-hairline)] p-4 flex flex-col justify-between gap-4"
          >
            <div className="w-10 h-10 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-center">
              {mod.icon}
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {mod.meta}
              </p>
              <p className="mt-1 font-display text-sm font-medium text-[var(--ink-primary)] leading-snug">
                {mod.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom status hairline */}
      <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        <span>ANDROID · FLUTTER · FIREBASE</span>
        <span className="text-[var(--ink-primary)]">PRODUCTION</span>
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

export function FormalWorkSection() {
  const [activeId, setActiveId] = useState<string>(FORMAL_EXPERIENCES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const activeExp =
    FORMAL_EXPERIENCES.find((exp) => exp.id === activeId) ??
    FORMAL_EXPERIENCES[0];

  // Scroll-spy synced to the stacked right-hand cards (matches Mistral's "Mistral lets you decide" section)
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
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Top Centered Editorial Headline Band (mirrors "Mistral lets you decide how AI works in your organization.") */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl px-6 sm:px-10 pt-16 sm:pt-20 lg:pt-28 pb-12 sm:pb-16 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            01 · WORK EXPERIENCE
          </p>
          <h2 className="mt-4 mx-auto max-w-3xl font-display font-medium tracking-[-0.015em] text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.08] text-[var(--ink-primary)]">
            Formal work across enterprise banking &amp; product teams.
          </h2>
        </RevealBand>
      </div>

      {/* Two-Column Sticky Split Layout: Sticky Left Rounded Nav Card + Right Bordered Zigzag Stack */}
      <div className="mx-auto max-w-7xl w-full flex flex-col md:flex-row md:gap-8 lg:gap-12 justify-between items-start px-4 sm:px-6 lg:px-10">
        {/* Sticky Left Navigation Card (Desktop) / Sticky Top Accordion Dropdown (Mobile) */}
        <aside
          aria-label="Work experience navigation"
          className="shrink-0 w-full md:w-1/4 md:max-w-[248px] sticky top-[var(--sticky-rail-top,3rem)] z-20 bg-[var(--surface-primary)] border-b md:border-b-0 border-[var(--border-hairline)] py-3 md:py-10"
        >
          {/* Mobile Sticky Accordion Trigger (< md) */}
          <button
            type="button"
            data-testid="formal-mobile-trigger"
            aria-expanded={mobileMenuOpen}
            aria-controls="formal-nav-list"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`md:hidden w-full min-h-[48px] px-4 py-3 flex items-center justify-between gap-3 border border-[var(--border-hairline)] rounded-[8px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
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

          {/* Rounded Mistral Summary Navigation Card */}
          <nav
            id="formal-nav-list"
            aria-label="Formal employment roles"
            className={`${
              mobileMenuOpen ? "block" : "hidden"
            } md:block bg-[var(--surface-primary)] border border-t-0 md:border-t border-[var(--border-hairline)] rounded-b-[12px] md:rounded-[12px] overflow-hidden shadow-[0_1px_2px_rgba(24,24,27,0.04)]`}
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
                      className={`group w-full min-h-[48px] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                        isActive
                          ? "text-[var(--ink-primary)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block font-display text-[15px] font-medium leading-snug">
                          {exp.company}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                          {exp.isCurrent ? "Current · " : ""}
                          {exp.periodLabel}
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
        </aside>

        {/* Right Stacked Editorial Bordered Cards (zero vertical gap, alternating zigzag on lg+) */}
        <div className="w-full md:w-3/4 border-x md:border-r border-[var(--border-hairline)]">
          <div className="-mb-px">
            {FORMAL_EXPERIENCES.map((exp, index) => {
              const isAlternated = index % 2 === 1;
              return (
                <article
                  key={exp.id}
                  id={`formal-card-${exp.id}`}
                  ref={(el) => {
                    cardRefs.current[exp.id] = el;
                  }}
                  data-exp-id={exp.id}
                  data-testid={`formal-card-${exp.id}`}
                  className="scroll-mt-20 border-b border-[var(--border-hairline)] p-5 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10 bg-[var(--surface-primary)]"
                >
                  {/* Text + Metadata + CTA Column (alternates to right on even-index cards at lg+) */}
                  <div
                    className={`flex flex-col items-start justify-between gap-6 lg:w-[38%] shrink-0 ${
                      isAlternated ? "lg:order-last" : ""
                    }`}
                  >
                    <div className="space-y-3.5 w-full">
                      {/* Company identity + period meta */}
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
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                              {exp.periodLabel}
                            </span>
                            {exp.isCurrent && (
                              <span className="inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider">
                                CURRENT
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                            {exp.role} &middot; {exp.location}
                          </p>
                        </div>
                      </div>

                      {/* Card Headline (Mistral H4 28–32px medium) */}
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

                    {/* Mistral-style soft neutral hover-swap CTA */}
                    <MistralSwapButton href={exp.url} label={exp.ctaLabel} />
                  </div>

                  {/* Visual Showcase Area (~62% width on lg+) */}
                  <div className="w-full lg:w-[62%] min-w-0">
                    {exp.shippedApp ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={exp.shippedApp.storeListing.iconPath}
                            alt={`${exp.shippedApp.name} app icon`}
                            width={40}
                            height={40}
                            className="w-10 h-10 shrink-0 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover"
                          />
                          <div className="min-w-0">
                            <p className="font-display text-sm sm:text-base font-medium text-[var(--ink-primary)] leading-tight">
                              {exp.shippedApp.name}
                            </p>
                            <p className="font-mono text-[11px] text-[var(--ink-muted)] truncate">
                              {exp.shippedApp.subtitle}
                            </p>
                          </div>
                        </div>
                        <AppVisualFrame app={exp.shippedApp} />
                      </div>
                    ) : (
                      <AgencyArchitectureVisual />
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Signature Mistral bottom structural rail spacer */}
          <div
            aria-hidden="true"
            className="hidden md:block h-10 w-full bg-[var(--surface-primary)]"
          />
        </div>
      </div>
    </section>
  );
}

export default FormalWorkSection;
