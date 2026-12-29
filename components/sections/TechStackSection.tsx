"use client";

import React, { useState } from "react";
import { TECH_STACK_ITEMS } from "@/data/portfolio";
import type { TechStackCategory } from "@/types";
import { RevealBand } from "@/components/motion/MistralMotion";

type FilterValue = "all" | TechStackCategory;

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: "all", label: "All" },
  { value: "mobile", label: "Mobile" },
  { value: "web-backend", label: "Web & Backend" },
];

export function TechStackSection() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const items =
    filter === "all"
      ? TECH_STACK_ITEMS
      : TECH_STACK_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="tech-stack"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Editorial Header Band + Clean Mistral Mono Filter Tabs */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-14 sm:py-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              04 · TECH STACK
            </p>
            <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)]">
              Tech stack.
            </h2>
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
                  onClick={() => setFilter(tab.value)}
                  className={`min-h-[40px] sm:min-h-[36px] px-3.5 rounded-[4px] font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] ${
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

      {/* Mistral /brand/-style 4-Column Square-Well Architectural Icon Grid */}
      <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] bg-[var(--border-hairline)]">
        <div
          data-testid="tech-stack-grid"
          className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--border-hairline)]"
        >
          {items.map((tech) => (
            <div
              key={tech.id}
              data-testid="tech-stack-cell"
              className="flex flex-col items-center justify-center gap-4 px-4 py-8 sm:py-10 bg-[var(--surface-primary)]"
            >
              <div
                data-testid="tech-icon-plate"
                className="w-16 h-16 sm:w-20 sm:h-20 p-3.5 sm:p-4 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] flex items-center justify-center"
              >
                <img
                  src={tech.icon}
                  alt={tech.name}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[var(--ink-primary)] text-center leading-snug">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStackSection;
