"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  CloudUpload,
  Compass,
  Cpu,
  KeyRound,
  Layers,
  Lock,
  Rocket,
  ScanFace,
  ShieldCheck,
  Smartphone,
  Smile,
  Video,
  type LucideIcon,
} from "lucide-react";
import { SHIPPED_APPS } from "@/data/portfolio";
import type { RoleContributionIcon } from "@/types";
import { PixelChevron } from "@/components/layout/PixelMotifs";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import { PanelTransition, RevealBand } from "@/components/motion/MistralMotion";

const CONTRIBUTION_ICON_MAP: Record<RoleContributionIcon, LucideIcon> = {
  book: BookOpen,
  compass: Compass,
  rocket: Rocket,
  video: Video,
  smile: Smile,
  shield: ShieldCheck,
  scan: ScanFace,
  activity: Activity,
  layers: Layers,
  lock: Lock,
  cpu: Cpu,
  check: CheckCircle2,
  key: KeyRound,
  smartphone: Smartphone,
  cloud: CloudUpload,
};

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
        <RevealBand className="mx-auto max-w-7xl px-6 sm:px-10 py-12 sm:py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            SHIPPED APPS
          </p>
          <h2 className="mt-2.5 font-display font-medium tracking-[-0.01em] text-[28px] md:text-[42px] leading-[1.1] text-[var(--ink-primary)] max-w-3xl">
            Live on Google Play across ID &amp; JP.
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
            className="flex lg:flex-col overflow-x-auto lg:overflow-visible lg:sticky lg:top-12 border-b border-[var(--border-hairline)] lg:-mb-px divide-x lg:divide-x-0 lg:divide-y divide-[var(--border-hairline)]"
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
                      ? "bg-[var(--surface-orange-tint)] text-[var(--ink-primary)]"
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
          <PanelTransition transitionKey={activeApp.id} className="space-y-6">
            {/* 1. Store Listing Identity Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={activeApp.storeListing.iconPath}
                  alt={`${activeApp.name} app icon`}
                  width={56}
                  height={56}
                  className="w-14 h-14 shrink-0 rounded-[12px] border border-[var(--border-hairline)] bg-[#fafaf4] object-cover"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    <span>{activeApp.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeApp.marketTag}</span>
                  </div>
                  <h3 className="mt-0.5 font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)] truncate">
                    {activeApp.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] truncate">
                    {activeApp.subtitle}
                  </p>
                </div>
              </div>

              <a
                href={activeApp.storeListing.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
              >
                <span>{activeApp.storeListing.storeLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* 2. Real Store Listing Screenshots Gallery */}
            <AppVisualFrame app={activeApp} />

            {/* 3. My Role — Graphic Contribution Strip */}
            <div className="space-y-4 pt-1">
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
                      {activeApp.role}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    {activeApp.roleSummary}
                  </p>
                </div>

                {/* Compact Stack Pills (max 4) */}
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {activeApp.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[10px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3-Column 1px-Bordered Graphic Contribution Grid */}
              <div
                data-testid="role-contributions-grid"
                className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--surface-primary)]"
              >
                {activeApp.roleContributions.map((item) => {
                  const Icon = CONTRIBUTION_ICON_MAP[item.icon];
                  return (
                    <div
                      key={item.title}
                      data-testid="role-contribution-card"
                      className="p-4 flex items-center gap-3.5 bg-[var(--surface-primary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 shrink-0 border border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-center text-[var(--accent-orange)]"
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-medium text-[var(--ink-primary)] truncate">
                          {item.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)] truncate">
                          {item.tag}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </PanelTransition>
        </div>
      </RevealBand>
    </section>
  );
}

export default ShippedWorkSection;
