import React from "react";
import {
  ArrowUpRight,
  Award,
  GraduationCap,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  EDUCATION_DATA,
  HERO_DATA,
  RESUME_DRIVE_URL,
  RESUME_URL,
} from "@/data/portfolio";
import type { EducationAwardIcon } from "@/types";
import {
  AnimatedDownloadArrow,
  RevealBand,
  RevealItem,
} from "@/components/motion/MistralMotion";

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
        <RevealBand className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-14 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
            05 · EDUCATION &amp; RECOGNITION
          </p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
            Academic foundation, community &amp; awards.
          </h2>
        </RevealBand>
      </div>

      {/* 2-Column 1px-Divided Architectural Grid */}
      <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        {/* Left Column: Flush Editorial Compartments (no floating nested cards) */}
        <RevealBand
          data-testid="education-left-column"
          className="lg:col-span-6 bg-[var(--surface-primary)] flex flex-col divide-y divide-[var(--border-hairline)]"
        >
          {/* Compartment 1: Universitas Brawijaya Degree */}
          <div
            data-testid="education-degree-card"
            className="px-6 sm:px-10 py-6 sm:py-7 bg-[var(--surface-primary)] space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-[3px] bg-[var(--surface-invert)] text-[var(--ink-invert)] border border-[var(--border-invert)] font-mono text-[11px] uppercase tracking-wider">
                  {EDUCATION_DATA.badge}
                </span>
                <span
                  data-testid="education-gpa-badge"
                  className="inline-flex items-center px-2 py-0.5 rounded-[3px] bg-[var(--accent-yellow)] text-[var(--ink-on-accent)] font-mono text-[11px] font-bold uppercase tracking-wider"
                >
                  {EDUCATION_DATA.gpaBadge}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="w-8 h-8 border border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-center text-[var(--accent-orange)]"
              >
                <GraduationCap className="w-4 h-4" />
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)]">
                  {EDUCATION_DATA.institution}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)]">
                  {EDUCATION_DATA.period}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                {EDUCATION_DATA.degree}
              </p>
            </div>

            <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)]">
              {EDUCATION_DATA.highlight}
            </p>
          </div>

          {/* Compartment 2: Informal Education — IDCamp 2023 */}
          <div
            data-testid="informal-education-strip"
            className="px-6 sm:px-10 py-5 sm:py-6 flex flex-col gap-1.5"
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
            <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)]">
              {EDUCATION_DATA.informalEducation.summary}
            </p>
          </div>

          {/* Compartment 3: Honors & Leadership */}
          <div className="px-6 sm:px-10 py-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-secondary)]">
              HONORS &amp; LEADERSHIP
            </p>
            <ul
              data-testid="education-achievements-list"
              className="mt-3 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]"
            >
              {EDUCATION_DATA.achievements.map((item) => {
                const Icon = AWARD_ICON_MAP[item.icon];
                return (
                  <li
                    key={item.id}
                    data-testid="education-achievement-row"
                    className="py-3.5 last:pb-0 flex items-center gap-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 shrink-0 border border-[var(--border-hairline)] bg-[var(--surface-secondary)] flex items-center justify-center text-[var(--accent-orange)]"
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

          {/* Compartment 4: Compact Profile Metadata */}
          <dl className="px-6 sm:px-10 divide-y divide-[var(--border-hairline)] text-xs">
            <div className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <dt className="font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                Base
              </dt>
              <dd className="font-mono text-[var(--ink-primary)]">
                {HERO_DATA.location}
              </dd>
            </div>
            <div className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <dt className="font-mono uppercase tracking-wider text-[var(--ink-secondary)]">
                Availability
              </dt>
              <dd className="font-mono text-[var(--ink-primary)]">
                {HERO_DATA.availability}
              </dd>
            </div>
          </dl>

          {/* Compartment 5: Dual Resume CTA Buttons */}
          <div className="px-6 sm:px-10 py-6 mt-auto flex flex-wrap items-center gap-3 bg-[var(--surface-cream)]">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-cream)] focus-visible:ring-[var(--accent-orange)]"
            >
              <AnimatedDownloadArrow />
              <span>Download Resume PDF</span>
            </a>

            <a
              href={RESUME_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-cream)] focus-visible:ring-[var(--accent-orange)]"
            >
              <span>View on Google Drive</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                aria-hidden="true"
              />
            </a>
          </div>
        </RevealBand>

        {/* Right Column: Zero-Whitespace 1px-Bordered Captioned Photo Grid */}
        <div className="lg:col-span-6 bg-[var(--surface-sand)] flex flex-col">
          <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
            {EDUCATION_DATA.photos.map((photo, idx) => {
              const indexLabel = String(idx + 1).padStart(2, "0");
              return (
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
                  <figure className="group flex flex-col flex-1 rounded-none">
                    <div
                      className={`relative w-full overflow-hidden bg-[var(--surface-tertiary)] ${
                        photo.wide
                          ? "aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[220px]"
                          : "aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[190px]"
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
                    <figcaption className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-primary)] font-mono text-[11px] uppercase tracking-wider text-[var(--ink-secondary)] flex items-center gap-2.5">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-[3px] bg-[var(--surface-invert)] text-[var(--ink-invert)] border border-[var(--border-invert)] font-medium shrink-0">
                        {indexLabel}
                      </span>
                      <span className="leading-snug">{photo.caption}</span>
                    </figcaption>
                  </figure>
                </RevealItem>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EducationSection;
