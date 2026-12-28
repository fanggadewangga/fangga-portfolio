import React from "react";
import { Award, Trophy, Users, type LucideIcon } from "lucide-react";
import { EDUCATION_DATA } from "@/data/portfolio";
import type { EducationAwardIcon } from "@/types";
import { RevealBand, RevealItem } from "@/components/motion/MistralMotion";

const AWARD_ICON_MAP: Record<EducationAwardIcon, LucideIcon> = {
  trophy: Trophy,
  award: Award,
  users: Users,
};

export function EducationSection() {
  return (
    <section
      id="education"
      className="bg-[var(--surface-sand)] border-b border-[var(--border-hairline)]"
    >
      {/* Editorial Header Band */}
      <div className="border-b border-[var(--border-hairline)]">
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-12 sm:py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            05 · EDUCATION &amp; RECOGNITION
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
            Academic foundation, community &amp; awards.
          </h2>
        </RevealBand>
      </div>

      {/* 2-Column 1px-Divided Architectural Grid */}
      <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        {/* Left Column: 3 Crisp Flush Compartments */}
        <RevealBand
          data-testid="education-left-column"
          className="lg:col-span-6 bg-[var(--surface-primary)] flex flex-col divide-y divide-[var(--border-hairline)]"
        >
          {/* Compartment 1: Universitas Brawijaya Degree */}
          <div
            data-testid="education-degree-card"
            className="px-6 sm:px-10 py-6 bg-[var(--surface-primary)] space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                {EDUCATION_DATA.period}
              </span>
              <span
                data-testid="education-gpa-badge"
                className="inline-flex items-center px-2 py-0.5 rounded-[4px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider"
              >
                {EDUCATION_DATA.gpaBadge}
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

            <p className="text-sm leading-[1.55] font-normal text-[var(--ink-secondary)]">
              {EDUCATION_DATA.highlight}
            </p>
          </div>

          {/* Compartment 2: Informal Education — IDCamp 2023 */}
          <div
            data-testid="informal-education-strip"
            className="px-6 sm:px-10 py-5 flex flex-col gap-1.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-accent)]">
                {EDUCATION_DATA.informalEducation.badge}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {EDUCATION_DATA.informalEducation.organizer}
              </span>
            </div>
            <p className="font-display text-sm sm:text-base font-medium text-[var(--ink-primary)]">
              {EDUCATION_DATA.informalEducation.program}
            </p>
            <p className="text-sm leading-[1.55] font-normal text-[var(--ink-secondary)]">
              {EDUCATION_DATA.informalEducation.summary}
            </p>
          </div>

          {/* Compartment 3: Honors & Leadership */}
          <div className="px-6 sm:px-10 py-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
              HONORS &amp; LEADERSHIP
            </p>
            <ul
              data-testid="education-achievements-list"
              className="mt-2.5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]"
            >
              {EDUCATION_DATA.achievements.map((item) => {
                const Icon = AWARD_ICON_MAP[item.icon];
                return (
                  <li
                    key={item.id}
                    data-testid="education-achievement-row"
                    className="py-3 last:pb-0 flex items-center gap-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 shrink-0 border border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-center text-[var(--accent-orange)]"
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-medium text-[var(--ink-primary)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                        {item.tag}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </RevealBand>

        {/* Right Column: Capped-Height Captioned Photo Grid (Zero Vertical Stretching) */}
        <div className="lg:col-span-6 bg-[var(--surface-primary)]">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {EDUCATION_DATA.photos.map((photo, idx) => (
              <RevealItem
                key={photo.src}
                delay={idx * 0.08}
                className={`flex flex-col bg-[var(--surface-primary)] rounded-none ${
                  photo.wide
                    ? "sm:col-span-2 border-t border-[var(--border-hairline)]"
                    : idx === 0
                    ? "border-b sm:border-b-0 sm:border-r border-[var(--border-hairline)]"
                    : ""
                }`}
              >
                <figure className="group flex flex-col rounded-none">
                  <div
                    className={`relative w-full overflow-hidden bg-[var(--surface-tertiary)] ${
                      photo.wide
                        ? "aspect-[16/9] max-h-[260px]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none ${
                        idx === 1 ? "object-top" : "object-[center_20%]"
                      }`}
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-primary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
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
