"use client";

import React, { useState } from "react";
import { EDUCATION_DATA } from "@/data/portfolio";
import {
  DiagonalPixelCascade,
  DraftingArc,
  PinnedBlueprintCorners,
  PixelChevron,
  RailPinDots,
} from "@/components/layout/PixelMotifs";
import {
  PixelAwardRowIcon,
  PixelLaurelAwardSprite,
} from "@/components/layout/PixelSprites";
import { WarmSunsetHairline } from "@/components/sections/AppVisualFrame";
import {
  MistralHeadlineReveal,
  RevealBand,
  RevealItem,
} from "@/components/motion/MistralMotion";

const RECOGNITION_SUMMARIES: Record<
  string,
  { shortTitle: string; shortTag: string }
> = {
  "gsc-hackfest": {
    shortTitle: "Top 100 · Google Solution Challenge",
    shortTag: "3rd HackFest",
  },
  "national-hackathons": {
    shortTitle: "1st Winner · MAGE 8 ITS",
    shortTag: "+2 Awards",
  },
  "community-leadership": {
    shortTitle: "Mobile Lead · Raion & GDSC UB",
    shortTag: "420+ Devs",
  },
};

export function EducationSection() {
  const [openAwardId, setOpenAwardId] = useState<string | null>(null);

  const toggleAward = (id: string) => {
    setOpenAwardId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="education"
      className="bg-[var(--surface-sand)] border-b border-[var(--border-hairline)] lg:min-h-[100svh] flex flex-col"
    >
      {/* Editorial Header Band with Mistral Drafting Arc, Diagonal Cascade & Pixel Crest */}
      <div className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <DiagonalPixelCascade
          variant="warm"
          className="hidden lg:block absolute top-0 right-0 opacity-85"
        />
        <DraftingArc
          corner="top-right"
          size={156}
          className="hidden md:block pointer-events-none select-none absolute top-0 right-0 opacity-80"
        />
        <RevealBand className="relative mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-12 sm:py-14">
          <div className="flex items-center gap-2.5">
            <PixelLaurelAwardSprite size={18} />
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              05 · EDUCATION &amp; RECOGNITION
            </p>
          </div>
          <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-2xl">
            <MistralHeadlineReveal text="Education & awards." />
          </h2>
          <RailPinDots position="bottom" />
        </RevealBand>
      </div>

      {/* 2-Column 1px-Divided Architectural Grid */}
      <div className="relative flex-1 w-full mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        {/* Left Column: 3 Compact, Scannable Compartments (~50% less default text) */}
        <RevealBand
          data-testid="education-left-column"
          className="lg:col-span-6 bg-[var(--surface-primary)] flex flex-col divide-y divide-[var(--border-hairline)]"
        >
          {/* Compartment 1: Universitas Brawijaya Degree */}
          <div
            data-testid="education-degree-card"
            className="relative bg-[var(--surface-primary)]"
          >
            <WarmSunsetHairline />
            <div className="px-6 sm:px-10 py-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                  {EDUCATION_DATA.period}
                </span>
                <span
                  data-testid="education-gpa-badge"
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 bg-[var(--ink-on-accent)]"
                  />
                  <span>{EDUCATION_DATA.gpaBadge}</span>
                </span>
              </div>

              <div>
                <h3 className="font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)]">
                  {EDUCATION_DATA.institution}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                  {EDUCATION_DATA.degree}
                </p>
              </div>

              {/* Compact 1-line credential pill instead of verbose paragraph */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                <span className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]">
                  Lab TA · Algorithms &amp; Data Structures (40 students)
                </span>
              </div>
            </div>
          </div>

          {/* Compartment 2: Compact Scholarship Spec Row — IDCamp 2023 */}
          <div
            data-testid="informal-education-strip"
            className="px-6 sm:px-10 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <div>
              <p className="font-display text-sm sm:text-base font-medium text-[var(--ink-primary)]">
                {EDUCATION_DATA.informalEducation.program}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {EDUCATION_DATA.informalEducation.organizer}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-primary)]">
                Top of 3,000+ applicants
              </span>
              <span className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]">
                6 Certifications
              </span>
            </div>
          </div>

          {/* Compartment 3: Compact 1-Line Expandable Recognition Rows */}
          <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 py-6">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                RECOGNITION &amp; LEADERSHIP
              </p>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                EXPAND
              </span>
            </div>

            <ul
              data-testid="education-achievements-list"
              className="mt-3 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]"
            >
              {EDUCATION_DATA.achievements.map((item) => {
                const isOpen = openAwardId === item.id;
                const compact = RECOGNITION_SUMMARIES[item.id] ?? {
                  shortTitle: item.title,
                  shortTag: item.tag,
                };
                const panelId = `education-award-panel-${item.id}`;

                return (
                  <li
                    key={item.id}
                    data-testid="education-achievement-row"
                    data-expanded={isOpen ? "true" : "false"}
                    className="group"
                  >
                    <button
                      type="button"
                      data-testid={`education-award-trigger-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleAward(item.id)}
                      className="w-full min-h-[48px] py-3 flex items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[4px]"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          aria-hidden="true"
                          className="w-8 h-8 shrink-0 border border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                        >
                          <PixelAwardRowIcon kind={item.icon} />
                        </span>
                        <span className="font-display text-sm font-medium text-[var(--ink-primary)] truncate">
                          {compact.shortTitle}
                        </span>
                      </span>

                      <span className="flex items-center gap-2.5 shrink-0">
                        <span className="hidden sm:inline-flex px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]">
                          {compact.shortTag}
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

                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="pl-11 pb-3.5 pr-2 space-y-1">
                          <p className="text-xs sm:text-sm font-medium text-[var(--ink-primary)]">
                            {item.title}
                          </p>
                          <p className="font-mono text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                            {item.tag}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </RevealBand>

        {/* Right Column: Face-Safe Captioned Photo Grid with Mistral Accent Hover & Pin */}
        <div className="relative lg:col-span-6 bg-[var(--surface-primary)] flex flex-col justify-center">
          <PinnedBlueprintCorners />
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {EDUCATION_DATA.photos.map((photo, idx) => (
              <RevealItem
                key={photo.src}
                delay={idx * 0.09}
                mode="curtain"
                className={`relative flex flex-col bg-[var(--surface-primary)] rounded-none ${
                  photo.wide
                    ? "sm:col-span-2 border-t border-[var(--border-hairline)]"
                    : idx === 0
                    ? "border-b sm:border-b-0 sm:border-r border-[var(--border-hairline)]"
                    : ""
                }`}
              >
                {/* Mistral 4x4px intersection pin at seam where top 2 photos meet wide photo */}
                {photo.wide && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute -top-[2px] left-1/2 -translate-x-1/2 w-1 h-1 bg-[var(--ink-primary)] z-10"
                  />
                )}

                <figure className="group flex flex-col rounded-none">
                  <div
                    className={`relative w-full overflow-hidden bg-[var(--surface-tertiary)] ${
                      photo.wide
                        ? "aspect-[4/3] sm:aspect-[16/9] sm:max-h-[260px]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none ${
                        photo.wide
                          ? "object-[50%_60%]"
                          : idx === 1
                            ? "object-top"
                            : "object-[center_20%]"
                      }`}
                    />
                  </div>
                  <figcaption className="relative px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-primary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent-orange)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                    {photo.caption}
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EducationSection;
