"use client";

import React, { useState } from "react";
import { Lock } from "lucide-react";
import { ARCHIVE_ITEMS } from "@/data/portfolio";
import {
  DiagonalPixelCascade,
  DraftingArc,
  MistralSwapArrow,
  PixelChevron,
  RailPinDots,
} from "@/components/layout/PixelMotifs";
import { PixelArchiveDrawerSprite } from "@/components/layout/PixelSprites";
import {
  MISTRAL_EASE,
  MistralHeadlineReveal,
  RevealBand,
  isEnvironmentWithoutIO,
} from "@/components/motion/MistralMotion";
import { motion } from "framer-motion";

const DEFAULT_VISIBLE_COUNT = 4;

export function ArchiveSection() {
  const [showAll, setShowAll] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const visibleItems = showAll
    ? ARCHIVE_ITEMS
    : ARCHIVE_ITEMS.slice(0, DEFAULT_VISIBLE_COUNT);
  const hiddenCount = Math.max(0, ARCHIVE_ITEMS.length - DEFAULT_VISIBLE_COUNT);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="archive"
      className="bg-[var(--surface-secondary)] border-b border-[var(--border-hairline)]"
    >
      {/* Editorial Header Band */}
      <div className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <DiagonalPixelCascade
          variant="warm"
          flip
          className="hidden lg:block absolute top-0 left-0 opacity-75"
        />
        <DraftingArc
          corner="top-left"
          size={128}
          className="hidden lg:block pointer-events-none select-none absolute top-0 left-0 opacity-70"
        />
        <RevealBand className="relative mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-10 sm:py-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <PixelArchiveDrawerSprite size={18} />
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                EARLIER PERSONAL &amp; COMPETITION BUILDS
              </p>
            </div>
            <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[24px] md:text-[34px] leading-[1.1] text-[var(--ink-primary)]">
              <MistralHeadlineReveal text="Selected earlier builds." />
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-0.5" aria-hidden="true">
              <span className="w-1.5 h-1.5 bg-[#ffaf01]" />
              <span className="w-1.5 h-1.5 bg-[#ff8204]" />
              <span className="w-1.5 h-1.5 bg-[#fa500f]" />
              <span className="w-1.5 h-1.5 bg-[#e51300]" />
            </span>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
              {String(ARCHIVE_ITEMS.length).padStart(2, "0")} ARCHIVED &middot; CLICK TO EXPAND
            </p>
          </div>
          <RailPinDots position="bottom" />
        </RevealBand>
      </div>

      {/* Compact 1-Line Expandable Accordion Rows (Zero Text Clutter by Default) */}
      <RevealBand
        delay={0.05}
        className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]"
      >
        {visibleItems.map((item, idx) => {
          const indexLabel = String(idx + 1).padStart(2, "0");
          const isOpen = openId === item.id;
          const panelId = `archive-panel-${item.id}`;

          const noIO = isEnvironmentWithoutIO();

          return (
            <motion.div
              key={item.id}
              data-testid="archive-row"
              data-expanded={isOpen ? "true" : "false"}
              {...(noIO
                ? {}
                : {
                    initial: { opacity: 0, y: 18 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.15 },
                    transition: {
                      duration: 0.48,
                      delay: Math.min(idx, 5) * 0.055,
                      ease: MISTRAL_EASE,
                    },
                  })}
              className={`group relative transition-colors ${
                isOpen
                  ? "bg-[var(--surface-primary)]"
                  : "bg-[var(--surface-secondary)] hover:bg-[var(--surface-primary)]"
              }`}
            >
              {/* Mistral 2px left edge active/hover bar */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[var(--accent-orange)] origin-top transition-transform duration-200 motion-reduce:transition-none ${
                  isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                }`}
              />
              {/* Crisp Single-Line Accordion Trigger */}
              <button
                type="button"
                data-testid={`archive-trigger-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full min-h-[56px] px-6 sm:px-10 py-3.5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-orange)]"
              >
                <span className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <span className="font-mono text-xs text-[var(--ink-muted)] shrink-0">
                    {indexLabel}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
                    {item.year}
                  </span>
                  <span className="font-display font-medium text-sm sm:text-base text-[var(--ink-primary)] truncate">
                    {item.title}
                  </span>
                </span>

                <span className="flex items-center gap-3 shrink-0">
                  <span className="hidden md:inline-flex px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-primary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                    {item.category}
                  </span>
                  <PixelChevron
                    direction="down"
                    size={9}
                    className={`text-[var(--ink-secondary)] transition-transform duration-300 motion-reduce:transition-none ${
                      isOpen ? "rotate-180 text-[var(--accent-orange)]" : ""
                    }`}
                  />
                </span>
              </button>

              {/* Smooth CSS Grid Accordion Details Panel */}
              <div
                id={panelId}
                data-testid={`archive-panel-${item.id}`}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="px-6 sm:px-10 pb-6 pt-1 sm:pl-[88px] flex flex-col md:flex-row md:items-center gap-5 border-t border-[var(--border-hairline)] bg-[var(--surface-primary)]">
                    {item.thumbnailUrl && (
                      <div className="w-full md:w-56 shrink-0 rounded-[6px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-showcase)] mt-3 md:mt-3">
                        <img
                          src={item.thumbnailUrl}
                          alt={`${item.title} preview`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-32 object-cover object-top"
                        />
                      </div>
                    )}

                    <div className="flex-1 min-w-0 space-y-3 pt-3">
                      <div className="flex flex-wrap items-center gap-2 md:hidden">
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                          {item.year}
                        </span>
                        <span className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                          {item.category}
                        </span>
                      </div>

                      <p className="text-sm leading-[1.6] text-[var(--ink-secondary)] max-w-2xl">
                        {item.summary}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {item.githubUrl ? (
                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={isOpen ? undefined : -1}
                            className="group inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-secondary)] hover:bg-[var(--surface-tertiary)] font-mono text-xs text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
                          >
                            <span>View on GitHub</span>
                            <MistralSwapArrow direction="up-right" size={10} />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 min-h-[44px] font-mono text-[11px] text-[var(--ink-muted)]">
                            <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>Private / Archive</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {hiddenCount > 0 && (
          <div className="px-6 sm:px-10 py-3 bg-[var(--surface-primary)] flex justify-center">
            <button
              type="button"
              data-testid="archive-toggle-btn"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
              className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-secondary)] hover:bg-[var(--surface-tertiary)] font-mono text-xs text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
            >
              <span>
                {showAll
                  ? "Show fewer"
                  : `Show ${hiddenCount} more archived builds`}
              </span>
              {showAll ? (
                <PixelChevron
                  direction="down"
                  size={9}
                  className="text-[var(--ink-primary)] rotate-180 transition-transform duration-300 motion-reduce:transition-none"
                />
              ) : (
                <MistralSwapArrow direction="plus" size={10} />
              )}
            </button>
          </div>
        )}
      </RevealBand>
    </section>
  );
}

export default ArchiveSection;
