import React from "react";
import Link from "next/link";
import { OPEN_SOURCE_LIBRARIES, PERSONAL_INDIE_APP } from "@/data/portfolio";
import {
  APP_ID_TO_CASE_STUDY_SLUG,
  OSS_ID_TO_CASE_STUDY_SLUG,
} from "@/data/case-studies";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import {
  DiagonalPixelCascade,
  DraftingArc,
  MistralSwapArrow,
  RailPinDots,
} from "@/components/layout/PixelMotifs";
import { PixelInlinePhoneSprite } from "@/components/layout/PixelSprites";
import {
  MistralHeadlineReveal,
  RevealBand,
  RevealItem,
} from "@/components/motion/MistralMotion";

const OSS_HOVER_STOPS = ["#ffaf01", "#ff8204", "#fa500f"] as const;

export function PersonalWorksSection() {
  const indieApp = PERSONAL_INDIE_APP;

  return (
    <section
      id="personal-works"
      className="bg-[var(--surface-primary)] border-b border-[var(--border-hairline)]"
    >
      {/* Part A: Indie Published App on Primary Surface (Full 100svh desktop showcase) */}
      <div className="lg:min-h-[100svh] flex flex-col">
        <div className="relative overflow-hidden border-b border-[var(--border-hairline)]">
        <div
          aria-hidden="true"
          className="mistral-bg-grid pointer-events-none absolute inset-0 opacity-35"
        />
        <DraftingArc
          corner="top-right"
          size={140}
          className="hidden md:block pointer-events-none select-none absolute top-0 right-0 opacity-75"
        />
        <RevealBand className="relative mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-12 sm:py-14 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              03 · PERSONAL WORKS &amp; OPEN SOURCE
            </p>
            <h2 className="mt-3 font-display font-medium tracking-[-0.015em] text-[30px] md:text-[44px] leading-[1.08] text-[var(--ink-primary)] max-w-3xl">
              <MistralHeadlineReveal text="Independent apps & developer libraries." />
            </h2>
          </div>
          <PixelInlinePhoneSprite
            size={36}
            className="hidden sm:inline-block shrink-0"
          />
          <RailPinDots position="bottom" />
        </RevealBand>
      </div>

      {/* Flagship Indie App Card — MuslimPath */}
      <div className="flex-1 flex flex-col justify-center">
        <RevealBand
          delay={0.05}
          data-testid="indie-app-showcase"
          className="w-full mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-8 sm:py-10 space-y-6"
        >
          {/* Identity Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <img
                src={indieApp.storeListing.iconPath}
                alt={`${indieApp.name} app icon`}
                width={56}
                height={56}
                className="w-14 h-14 shrink-0 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--surface-logo-plate)] object-cover"
              />
              <div className="min-w-0">
                <h3 className="font-display font-medium tracking-[-0.01em] text-xl sm:text-2xl text-[var(--ink-primary)]">
                  {indieApp.name}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {indieApp.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
              <a
                href={indieApp.storeListing.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-ink)] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
              >
                <span>{indieApp.storeListing.storeLabel}</span>
                <MistralSwapArrow direction="up-right" size={11} />
              </a>
              {APP_ID_TO_CASE_STUDY_SLUG[indieApp.id] && (
                <Link
                  href={`/projects/${APP_ID_TO_CASE_STUDY_SLUG[indieApp.id]}`}
                  data-testid={`case-study-link-${APP_ID_TO_CASE_STUDY_SLUG[indieApp.id]}`}
                  className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[6px] border border-[var(--border-secondary)] bg-[var(--surface-secondary)] hover:bg-[var(--surface-orange-tint)] hover:border-[var(--accent-orange)] text-[var(--ink-primary)] text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-primary)] focus-visible:ring-[var(--accent-orange)]"
                >
                  <span>Case study</span>
                  <MistralSwapArrow direction="right" size={10} />
                </Link>
              )}
            </div>
          </div>

          {/* Real Play Store Screenshots */}
          <AppVisualFrame app={indieApp} />

          {/* Concise Role Summary Stacked Above Compact Stack Pills */}
          <div className="flex flex-col gap-3">
            <p className="text-sm sm:text-[15px] leading-[1.55] font-normal text-[var(--ink-secondary)] max-w-2xl">
              {indieApp.roleSummary}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {indieApp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-secondary)] font-mono text-[11px] text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </RevealBand>
      </div>
      </div>

      {/* Part B: Inverted #151524 Dark Navy Band — Open Source Desktop & KMP (paired with Archive into cohesive viewport flow) */}
      <div
        data-testid="open-source-band"
        className="relative overflow-hidden border-y border-[var(--border-invert)] bg-[var(--surface-invert)] text-[var(--ink-invert)]"
      >
        <DiagonalPixelCascade
          variant="invert"
          className="hidden lg:block absolute top-0 right-0 opacity-85"
        />
        <DraftingArc
          corner="top-right"
          size={160}
          tone="invert"
          className="hidden lg:block pointer-events-none select-none absolute top-0 right-0 opacity-80"
        />
        <div className="border-b border-[var(--border-invert)]">
          <RevealBand className="relative mx-auto max-w-7xl xl:border-x xl:border-[var(--border-invert)] px-6 sm:px-10 py-5 flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-2 h-2 bg-[var(--accent-orange)] pixel-blink-step shrink-0"
            />
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-yellow)]">
              OPEN SOURCE · DESKTOP &amp; KMP
            </p>
            <RailPinDots position="bottom" tone="invert" />
          </RevealBand>
        </div>

        <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-invert)] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-invert)]">
          {OPEN_SOURCE_LIBRARIES.map((item, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const hoverBarColor = OSS_HOVER_STOPS[idx % OSS_HOVER_STOPS.length];
            const isVectorBanner = item.previewImage?.endsWith(".svg");

            return (
              <RevealItem key={item.id} delay={idx * 0.09} mode="pop" className="flex">
                <article
                  data-testid="oss-library-col"
                  className="group relative flex flex-col justify-between gap-4 px-6 sm:px-8 xl:px-10 py-5 sm:py-6 rounded-none w-full hover:bg-[var(--surface-invert-hover)] transition-colors"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: hoverBarColor }}
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                  <div className="space-y-4">
                    {/* Tier 1: Eyebrow + Official Project Icon & Title */}
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-2 h-2 bg-[var(--accent-orange)] shrink-0"
                        />
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-invert-muted)]">
                          {indexLabel} · {item.badge}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center gap-3.5">
                        {item.iconPath && (
                          <div
                            data-testid={`oss-icon-${item.id}`}
                            className="w-11 h-11 p-1 rounded-[10px] border border-[var(--border-invert)] bg-[var(--surface-invert-code)] flex items-center justify-center shrink-0 overflow-hidden"
                          >
                            <img
                              src={item.iconPath}
                              alt={`${item.title} icon`}
                              width={36}
                              height={36}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-contain rounded-[6px]"
                            />
                          </div>
                        )}
                        <h3 className="font-display font-medium tracking-[-0.01em] text-2xl text-[var(--ink-invert)]">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {/* Tier 2: 1 Crisp Sentence Description */}
                    <p className="text-sm leading-[1.55] font-normal text-[var(--ink-invert-muted)]">
                      {item.description}
                    </p>

                    {/* Optional Real App Preview Screenshot / Vector Banner (object-contain on SVG banners prevents 1024px cropping) */}
                    {item.previewImage && (
                      <div
                        data-testid={`oss-preview-${item.id}`}
                        className="border border-[var(--border-invert)] bg-[var(--surface-invert-code)] overflow-hidden rounded-none"
                      >
                        <img
                          src={item.previewImage}
                          alt={`${item.title} live UI preview`}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-36 ${
                            isVectorBanner
                              ? "object-contain p-1.5"
                              : "object-cover object-center"
                          }`}
                        />
                      </div>
                    )}

                    {/* Tier 3: Compact 4-5 Line Code Snippet */}
                    {item.codeSnippet && (
                      <div
                        data-testid="code-snippet-frame"
                        className="bg-[var(--surface-invert-code)] border border-[var(--border-invert)] rounded-none overflow-hidden"
                      >
                        <div className="px-3.5 py-2 border-b border-[var(--border-invert)] flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-[var(--ink-invert-secondary)]">
                            {item.codeSnippet.filename}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-yellow)]">
                            <span>{item.codeSnippet.language}</span>
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-3 bg-[var(--accent-yellow)] pixel-blink-step"
                            />
                          </span>
                        </div>
                        <pre className="p-3.5 font-code text-[11px] leading-relaxed text-[var(--ink-invert-secondary)] whitespace-pre-wrap break-words">
                          <code className="whitespace-pre-wrap break-words">
                            {item.codeSnippet.code}
                          </code>
                        </pre>
                      </div>
                    )}
                  </div>

                  {/* Tier 4: Case Study + View on GitHub CTAs */}
                  {(item.url || OSS_ID_TO_CASE_STUDY_SLUG[item.id]) && (
                    <div className="pt-3 border-t border-[var(--border-invert)] divide-y divide-[var(--border-invert)]">
                      {OSS_ID_TO_CASE_STUDY_SLUG[item.id] && (
                        <Link
                          href={`/projects/${OSS_ID_TO_CASE_STUDY_SLUG[item.id]}`}
                          data-testid={`case-study-link-${OSS_ID_TO_CASE_STUDY_SLUG[item.id]}`}
                          className="group inline-flex w-full min-h-[44px] items-center justify-between gap-2 text-sm font-medium text-[var(--accent-yellow)] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[4px]"
                        >
                          <span>Read case study</span>
                          <MistralSwapArrow
                            direction="right"
                            size={10}
                            tone="invert"
                          />
                        </Link>
                      )}
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex w-full min-h-[44px] pt-2 items-center justify-between gap-2 text-sm font-medium text-[var(--ink-invert)] hover:text-[var(--accent-yellow)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[4px]"
                        >
                          <span className="flex flex-col">
                            <span>View on GitHub</span>
                            {item.linkLabel && (
                              <span className="font-mono text-[11px] font-normal text-[var(--ink-invert-muted)] group-hover:text-[var(--ink-invert-secondary)]">
                                {item.linkLabel}
                              </span>
                            )}
                          </span>
                          <MistralSwapArrow
                            direction="up-right"
                            size={11}
                            tone="invert"
                          />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </RevealItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PersonalWorksSection;
