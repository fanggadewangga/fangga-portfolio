"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TECH_STACK_ITEMS } from "@/data/portfolio";
import type { TechStackCategory } from "@/types";
import {
  DiagonalPixelCascade,
  DraftingArc,
  PixelArrowTrail,
  RailPinDots,
} from "@/components/layout/PixelMotifs";
import { PixelMatrixGridSprite } from "@/components/layout/PixelSprites";
import {
  MISTRAL_POP_EASE,
  MistralHeadlineReveal,
  RevealBand,
  isEnvironmentWithoutIO,
} from "@/components/motion/MistralMotion";

type FilterValue = "all" | TechStackCategory;

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: "all", label: "All" },
  { value: "mobile", label: "Mobile" },
  { value: "web-backend", label: "Web & Backend" },
];

export function TechStackSection() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const noIO = isEnvironmentWithoutIO();
  const [gridVisible, setGridVisible] = useState<boolean>(noIO);

  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      setGridVisible(true);
      return;
    }
    const el = gridRef.current;
    if (!el) {
      setGridVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setGridVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const items =
    filter === "all"
      ? TECH_STACK_ITEMS
      : TECH_STACK_ITEMS.filter((item) => item.category === filter);

  const togglePin = (id: string) => {
    setPinnedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="tech-stack"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)] lg:min-h-[100svh] flex flex-col"
    >
      {/* Editorial Header Band + Clean Mistral Mono Filter Tabs */}
      <div className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <div
          aria-hidden="true"
          className="mistral-bg-dots pointer-events-none absolute inset-0 opacity-30"
        />
        <DiagonalPixelCascade
          variant="warm"
          className="hidden lg:block absolute top-0 right-0 opacity-85"
        />
        <DraftingArc
          corner="top-right"
          size={144}
          className="hidden lg:block pointer-events-none select-none absolute top-0 right-0 opacity-70"
        />
        <RevealBand className="relative z-10 mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-14 sm:py-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <PixelMatrixGridSprite size={18} />
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                04 · TECH STACK
              </p>
            </div>
            <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)]">
              <MistralHeadlineReveal text="Tech stack." />
            </h2>
            <p className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <PixelArrowTrail direction="right" size={7} />
              <span>Hover or tap any card to see where it shipped</span>
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter tech stack by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] self-start md:self-auto"
          >
            {FILTERS.map((tab) => {
              const isActive = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setFilter(tab.value);
                    setPinnedId(null);
                  }}
                  className={`min-h-[44px] lg:min-h-[38px] px-3.5 rounded-[4px] font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
                    isActive
                      ? "bg-[var(--cta-bg)] text-[var(--cta-ink)] font-medium"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </RevealBand>
      </div>

      {/* Mistral /brand/-style 4-Column Square-Well Grid with Orange Curtain Usage Reveal */}
      <div className="relative flex-1 flex flex-col w-full mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] bg-[var(--border-hairline)]">
        <RailPinDots position="top" />
        <RailPinDots position="bottom" />
        <div
          ref={gridRef}
          data-testid="tech-stack-grid"
          className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--border-hairline)]"
        >
          {items.map((tech, idx) => {
            const isPinned = pinnedId === tech.id;
            // Diagonal wave stagger across the 4-column grid (mirrors Mistral /brand/ icon matrix)
            const waveDelay = ((Math.floor(idx / 4) + (idx % 4)) % 7) * 0.04;
            return (
              <motion.div
                key={tech.id}
                role="button"
                tabIndex={0}
                aria-pressed={isPinned}
                aria-label={`${tech.name} — used in ${tech.usedIn.join(", ")}`}
                data-testid="tech-stack-cell"
                data-pinned={isPinned ? "true" : "false"}
                initial={noIO ? false : { opacity: 0, y: 16, scale: 0.94 }}
                animate={
                  gridVisible
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 16, scale: 0.94 }
                }
                transition={{
                  duration: 0.44,
                  delay: waveDelay,
                  ease: MISTRAL_POP_EASE,
                }}
                onClick={() => togglePin(tech.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    togglePin(tech.id);
                  } else if (event.key === "Escape") {
                    setPinnedId(null);
                  }
                }}
                className="group relative overflow-hidden min-h-[172px] sm:min-h-[192px] flex flex-col items-center justify-center gap-4 px-4 py-8 sm:py-10 bg-[var(--surface-primary)] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
              >
                {/* Quiet corner orange pixel dot hinting at hover/tap reveal */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 w-1.5 h-1.5 bg-[var(--accent-orange)] opacity-45 group-hover:opacity-0 transition-opacity duration-200 motion-reduce:transition-none"
                />

                {/* Resting Icon + Label */}
                <div
                  data-testid="tech-icon-plate"
                  className="w-16 h-16 sm:w-20 sm:h-20 p-3.5 sm:p-4 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-95 motion-reduce:transition-none motion-reduce:transform-none"
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    width={48}
                    height={48}
                    loading="eager"
                    decoding="async"
                    className="block w-11 h-11 sm:w-12 sm:h-12 object-contain"
                  />
                </div>
                <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[var(--ink-primary)] text-center leading-snug">
                  {tech.name}
                </span>

                {/* Signature Mistral Orange Curtain Reveal Overlay (Hover / Focus / Mobile Tap) */}
                <div
                  data-testid={`tech-usage-overlay-${tech.id}`}
                  className={`absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-5 bg-[var(--surface-brand)] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isPinned
                      ? "translate-y-0"
                      : "translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0"
                  }`}
                >
                  {/* Subtle Mistral brand film-grain texture */}
                  <span
                    aria-hidden="true"
                    className="brand-grain-overlay pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
                  />

                  {/* Top Eyebrow Bar (wraps cleanly on narrow mobile/tablet cells — zero title clipping) */}
                  <div className="relative z-10 flex items-start justify-between gap-2 pb-2 border-b border-white/25">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white leading-snug">
                      {tech.name}
                    </span>
                    <span className="hidden lg:inline-flex px-1.5 py-0.5 rounded-[4px] bg-[#09090b] text-white font-mono text-[11px] uppercase tracking-wider shrink-0">
                      USED IN
                    </span>
                  </div>

                  {/* Verified Real Usage List */}
                  <ul className="relative z-10 my-auto pt-2 space-y-1.5 text-left">
                    {tech.usedIn.map((project) => (
                      <li
                        key={project}
                        className="flex items-start gap-2 text-xs sm:text-[13px] font-medium leading-snug text-white"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 bg-[var(--accent-yellow)] shrink-0"
                        />
                        <span>{project}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TechStackSection;
