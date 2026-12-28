import React from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { HERO_DATA, RESUME_DRIVE_URL, RESUME_URL } from "@/data/portfolio";

interface CaptionedPhoto {
  src: string;
  alt: string;
  index: string;
  caption: string;
  wide?: boolean;
}

const ABOUT_PHOTOS: CaptionedPhoto[] = [
  {
    src: "/assets/images/about1.jpeg",
    alt: "Fa'iq Arya Dewangga — Mobile Engineer portrait",
    index: "01",
    caption: "FA'IQ ARYA DEWANGGA — MOBILE ENGINEER PORTRAIT",
  },
  {
    src: "/assets/images/about2.jpg",
    alt: "Fa'iq Arya Dewangga — Engineering session",
    index: "02",
    caption: "ENGINEERING & ARCHITECTURE WORKFLOW",
  },
  {
    src: "/assets/images/gscprep2.jpg",
    alt: "Google HackFest 3rd Place award moment with the Stuntion Android team at Universitas Brawijaya",
    index: "03",
    caption:
      "GOOGLE HACKFEST 3RD PLACE — STUNTION ANDROID TEAM · UNIVERSITAS BRAWIJAYA",
    wide: true,
  },
];

export function AboutEditorialSection() {
  return (
    <section
      id="about"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* 2-Column 1px-Bordered Editorial Band */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        {/* Left Column: Bio Narrative & Dual Resume CTAs */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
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
                I&apos;m a Computer Science graduate from{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Universitas Brawijaya
                </strong>{" "}
                focused on shipping reliable, high-trust mobile software. At{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Bank Rakyat Indonesia (BRI)
                </strong>
                , I engineer{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  QLola Mobile
                </strong>{" "}
                corporate banking approval and TOTP authentication flows across
                Android, Flutter, and iOS.
              </p>

              <p>
                Alongside enterprise banking, I build production Android apps
                for the Japanese market at{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Fata Organa Solusi
                </strong>{" "}
                in partnership with{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  CAC
                </strong>{" "}
                (Kachimen, KokoroSensor, and OpeLab), and independently ship{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  MuslimPath
                </strong>{" "}
                on Google Play.
              </p>

              <p>
                My technical focus centers on{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Kotlin Multiplatform (KMP)
                </strong>
                ,{" "}
                <strong className="font-medium text-[var(--ink-primary)]">
                  Compose Multiplatform
                </strong>
                , clean architecture, and thoughtful developer experience (DX)
                — turning complex native and cross-platform requirements into
                maintainable systems.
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-orange)]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>

            <a
              href={RESUME_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-primary)] text-[var(--ink-primary)] hover:bg-[var(--surface-secondary)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-orange)]"
            >
              <span>View on Google Drive</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Structured 1px-Bordered Captioned Photo Grid */}
        <div className="lg:col-span-6 bg-[var(--surface-secondary)] flex flex-col">
          <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
            {ABOUT_PHOTOS.map((photo, idx) => (
              <figure
                key={photo.src}
                className={`flex flex-col bg-[var(--surface-primary)] rounded-none ${
                  photo.wide
                    ? "sm:col-span-2 border-t border-[var(--border-hairline)]"
                    : idx === 0
                    ? "border-b sm:border-b-0 sm:border-r border-[var(--border-hairline)]"
                    : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[var(--surface-tertiary)] ${
                    photo.wide ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full h-full object-cover ${
                      idx === 0 ? "object-top" : "object-center"
                    }`}
                  />
                </div>
                <figcaption className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--surface-cream)] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--ink-secondary)] flex items-center gap-2">
                  <span className="text-[var(--accent-orange)] font-medium shrink-0">
                    {photo.index}
                  </span>
                  <span className="leading-snug">{photo.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutEditorialSection;
