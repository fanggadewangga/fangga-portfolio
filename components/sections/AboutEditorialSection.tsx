import React from "react";
import { ArrowUpRight } from "lucide-react";
import { HERO_DATA, RESUME_DRIVE_URL, RESUME_URL } from "@/data/portfolio";
import {
  AnimatedDownloadArrow,
  RevealBand,
  RevealItem,
} from "@/components/motion/MistralMotion";

export function AboutEditorialSection() {
  return (
    <section
      id="about"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* 2-Column 1px-Bordered Editorial Band */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        {/* Left Column: Bio Narrative & Dual Resume CTAs */}
        <RevealBand className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                ABOUT · ENGINEERING PROFILE
              </p>
              <h2 className="mt-3 font-display font-medium tracking-[-0.01em] text-[28px] md:text-[40px] leading-[1.1] text-[var(--ink-primary)]">
                Fa&apos;iq Arya Dewangga
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              <p>
                At{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Bank Rakyat Indonesia (BRI)
                </strong>
                , I build{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  QLola Mobile
                </strong>{" "}
                corporate approvals and TOTP security across Android, Flutter,
                and iOS. Alongside banking, I ship Japan-market Android apps
                with{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Fata Organa Solusi × CAC
                </strong>{" "}
                (Kachimen, KokoroSensor, OpeLab) and maintain{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  MuslimPath
                </strong>{" "}
                on Google Play.
              </p>

              <p>
                A Computer Science graduate from{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Universitas Brawijaya
                </strong>
                , I focus on{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Kotlin Multiplatform (KMP)
                </strong>
                ,{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Compose Multiplatform
                </strong>
                , clean architecture, and developer experience — turning complex
                mobile specs into reliable production systems.
              </p>
            </div>

            {/* Structured 1px Metadata Strip */}
            <dl className="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] text-xs">
              <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                  Base
                </dt>
                <dd className="font-mono text-[var(--ink-primary)]">
                  {HERO_DATA.location}
                </dd>
              </div>
              <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                  Education
                </dt>
                <dd className="font-mono text-[var(--ink-primary)]">
                  {HERO_DATA.education}
                </dd>
              </div>
              <div className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <dt className="font-mono uppercase tracking-wider text-[var(--ink-muted)]">
                  Availability
                </dt>
                <dd className="font-mono text-[var(--ink-primary)]">
                  {HERO_DATA.availability}
                </dd>
              </div>
            </dl>
          </div>

          {/* Dual Resume CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
            >
              <AnimatedDownloadArrow />
              <span>Download Resume PDF</span>
            </a>

            <a
              href={RESUME_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
            >
              <span>View on Google Drive</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </RevealBand>

        {/* Right Column: Structured 1px-Bordered Captioned Photo Grid */}
        <div className="lg:col-span-6 bg-[var(--surface-secondary)] flex flex-col">
          <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
            {HERO_DATA.aboutPhotos.map((photo, idx) => {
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
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02] ${
                          idx === 0 ? "object-top" : "object-[center_20%]"
                        }`}
                      />
                    </div>
                    <figcaption className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-cream)] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--ink-secondary)] flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 shrink-0 bg-[var(--accent-orange)]"
                      />
                      <span className="text-[var(--ink-primary)] font-medium shrink-0">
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

export default AboutEditorialSection;
