"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { SHIPPED_APPS } from "@/data/portfolio";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import { PanelTransition, RevealBand } from "@/components/motion/MistralMotion";

export function ShippedWorkSection() {
  const [activeId, setActiveId] = useState<string>(SHIPPED_APPS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeApp =
    SHIPPED_APPS.find((app) => app.id === activeId) ?? SHIPPED_APPS[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const count = SHIPPED_APPS.length;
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
      setActiveId(SHIPPED_APPS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="work"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Top Editorial Header Band */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl px-6 sm:px-10 py-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            SHIPPED PRODUCTION APPS
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.01em] text-[28px] md:text-[44px] leading-[1.1] text-[var(--ink-primary)] max-w-3xl">
            Production apps shipped across Indonesia &amp; Japan.
          </h2>
        </RevealBand>
      </div>

      {/* 2-Column Architectural Grid */}
      <RevealBand
        delay={0.06}
        className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Left Column: Full-Height Border Rail with Sticky Inner Tablist */}
        <aside className="lg:col-span-4 lg:border-r lg:border-[var(--border-hairline)] bg-[var(--surface-primary)]">
          <div
            role="tablist"
            aria-label="Shipped production apps"
            className="flex lg:flex-col overflow-x-auto lg:overflow-visible lg:sticky lg:top-12 border-b border-[var(--border-hairline)] lg:border-b lg:border-[var(--border-hairline)] lg:-mb-px divide-x lg:divide-x-0 lg:divide-y divide-[var(--border-hairline)]"
          >
            {SHIPPED_APPS.map((app, index) => {
              const isActive = app.id === activeApp.id;
              return (
                <button
                  key={app.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`app-tab-${app.id}`}
                  type="button"
                  role="tab"
                  tabIndex={isActive ? 0 : -1}
                  aria-selected={isActive}
                  aria-controls={`app-panel-${app.id}`}
                  onClick={() => setActiveId(app.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`group shrink-0 lg:shrink w-auto lg:w-full text-left px-5 py-4 lg:px-7 lg:py-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)] ${
                    isActive
                      ? "bg-[var(--surface-secondary)] text-[var(--ink-primary)]"
                      : "bg-[var(--surface-primary)] text-[var(--ink-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="relative w-2 h-2 shrink-0 flex items-center justify-center">
                        {isActive ? (
                          <motion.span
                            layoutId="work-rail-indicator"
                            aria-hidden="true"
                            className="w-2 h-2 bg-[var(--accent-orange)]"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 bg-[var(--border-secondary)] group-hover:bg-[var(--ink-muted)] transition-colors"
                          />
                        )}
                      </span>
                      <span className="font-mono text-xs text-[var(--ink-secondary)]">
                        {app.index}
                      </span>
                      <span className="font-display text-sm sm:text-base font-medium truncate">
                        {app.name}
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
                  <p className="mt-1.5 pl-4 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-secondary)] whitespace-nowrap lg:whitespace-normal">
                    {app.marketTag}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Column: Active App Detail Panel */}
        <div
          id={`app-panel-${activeApp.id}`}
          role="tabpanel"
          aria-labelledby={`app-tab-${activeApp.id}`}
          className="lg:col-span-8 p-6 sm:p-10 bg-[var(--surface-primary)]"
        >
          <PanelTransition transitionKey={activeApp.id} className="space-y-8">
            {/* Top Metadata Strip */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span className="px-2 py-0.5 rounded-[4px] bg-[var(--surface-secondary)] border border-[var(--border-hairline)] text-[var(--ink-primary)]">
                {activeApp.index} · {activeApp.marketTag}
              </span>
              <span className="px-2 py-0.5 rounded-[4px] bg-[var(--surface-primary)] border border-[var(--border-hairline)] text-[var(--ink-secondary)]">
                {activeApp.role}
              </span>
              <span className="text-[var(--ink-muted)]">
                {activeApp.organization}
              </span>
            </div>

            <div>
              <h3 className="font-display font-medium tracking-[-0.01em] text-2xl sm:text-3xl text-[var(--ink-primary)]">
                {activeApp.name}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-[var(--ink-muted)]">
                {activeApp.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-3xl">
              {activeApp.summary}
            </p>

            {/* Platform / Tech Stack Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {activeApp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Visual Showcase Frame (Mobile Device Preview or NDA-Safe Schematic) */}
          <AppVisualFrame app={activeApp} />

          {/* Technical Highlights */}
          <div className="border-t border-[var(--border-hairline)] pt-6">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)] mb-4">
              TECHNICAL HIGHLIGHTS
            </h4>
            <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {activeApp.highlights.map((item) => (
                <li
                  key={item}
                  className="py-3 flex items-start gap-3 text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 shrink-0 bg-[var(--accent-orange)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* External Links or NDA Notice */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            {activeApp.links.length > 0 ? (
              <div className="flex flex-wrap items-center gap-3">
                {activeApp.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-xs text-[var(--ink-secondary)]">
                <Lock
                  className="w-3.5 h-3.5 text-[var(--accent-orange)] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {activeApp.ndaNote ??
                    "Enterprise / Private Distribution — Live in Japanese production"}
                </span>
              </div>
            )}
          </div>
          </PanelTransition>
        </div>
      </RevealBand>
    </section>
  );
}

export default ShippedWorkSection;
