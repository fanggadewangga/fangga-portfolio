import React from "react";
import { Mail } from "lucide-react";
import { HERO_DATA, RESUME_URL, SOCIAL_LINKS } from "@/data/portfolio";
import {
  DiagonalPixelCascade,
  DraftingArc,
  MistralSwapArrow,
  PixelChevron,
  PixelFMark,
  RailPinDots,
} from "@/components/layout/PixelMotifs";
import { PixelFooterCompassSprite } from "@/components/layout/PixelSprites";
import { SunsetBand } from "@/components/layout/SunsetBand";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import {
  AnimatedDownloadArrow,
  MistralHeadlineReveal,
  RevealBand,
} from "@/components/motion/MistralMotion";

const FOOTER_NAV_LINKS = [
  { label: "Work", href: "#formal-work" },
  { label: "Techie Labs", href: "#freelance" },
  { label: "Personal", href: "#personal-works" },
  { label: "Stack", href: "#tech-stack" },
  { label: "Education", href: "#education" },
] as const;

export interface SiteFooterProps {
  homeHrefPrefix?: string;
}

export function SiteFooter({ homeHrefPrefix = "" }: SiteFooterProps = {}) {
  const currentYear = new Date().getFullYear();

  const emailLink =
    SOCIAL_LINKS.find((link) => link.kind === "email")?.url ??
    "mailto:faiqarya.dev@gmail.com";

  return (
    <footer
      id="contact"
      className="relative overflow-x-clip bg-[var(--surface-primary)] text-[var(--ink-primary)] lg:min-h-[100svh] flex flex-col"
    >
      {/* Top Contact CTA Band — Full-Bleed WCAG AA Mistral Brand Orange with Film-Grain Texture */}
      <div
        data-testid="footer-brand-cta"
        className="relative flex-1 flex flex-col justify-center overflow-hidden bg-[var(--surface-brand)] text-white border-b border-[var(--surface-brand-border)]"
      >
        {/* Subtle inline SVG film-grain noise + architectural grid + diagonal pixel stairs */}
        <div
          data-testid="footer-brand-grain"
          aria-hidden="true"
          className="brand-grain-overlay pointer-events-none select-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        />
        <div
          aria-hidden="true"
          className="mistral-bg-grid-brand pointer-events-none select-none absolute inset-0 opacity-70"
        />
        <DiagonalPixelCascade
          variant="brand"
          className="hidden md:block absolute top-0 right-0 opacity-95"
        />
        <DiagonalPixelCascade
          variant="brand"
          flip
          className="hidden lg:block absolute bottom-0 left-0 opacity-75"
        />

        <DraftingArc
          corner="top-right"
          size={180}
          tone="brand"
          className="hidden md:block pointer-events-none select-none absolute top-0 right-0"
        />
        <DraftingArc
          corner="bottom-left"
          size={140}
          tone="brand"
          className="hidden lg:block pointer-events-none select-none absolute bottom-0 left-0"
        />

        <RevealBand className="relative z-10 flex-1 flex flex-col justify-center w-full mx-auto max-w-7xl xl:border-x xl:border-[var(--surface-brand-border)] px-6 sm:px-10 py-14 sm:py-16">
          <p className="inline-flex items-center px-2.5 py-1 rounded-[4px] bg-[#09090b] text-[#ffffff] font-mono text-xs uppercase tracking-widest">
            GET IN TOUCH
          </p>
          <h2 className="mt-4 font-display font-medium tracking-[-0.015em] text-[30px] sm:text-[42px] lg:text-[48px] leading-[1.08] text-white max-w-3xl">
            <MistralHeadlineReveal text="Let's build something reliable together." />
          </h2>
          <p className="mt-4 text-[18px] sm:text-[19px] font-medium text-white max-w-2xl">
            {HERO_DATA.availability}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={emailLink}
              className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[6px] bg-[var(--surface-logo-plate)] text-[var(--ink-on-accent)] hover:bg-[#f2f1e8] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-brand)] focus-visible:ring-white"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email Fa&apos;iq</span>
              <MistralSwapArrow direction="right" size={9} />
            </a>

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[6px] bg-[#09090b] text-[#ffffff] hover:bg-[#18181b] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-brand)] focus-visible:ring-white"
            >
              <AnimatedDownloadArrow />
              <span>Download Resume PDF</span>
            </a>
          </div>
          <RailPinDots position="bottom" tone="brand" />
        </RevealBand>
      </div>

      {/* 2-Column 1px-Divided Link Directory */}
      <div className="relative border-b border-[var(--border-hairline)]">
        <DraftingArc
          corner="bottom-left"
          size={160}
          className="hidden lg:block pointer-events-none select-none absolute bottom-0 left-0"
        />

        <div className="relative z-10 mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)]">
          <RailPinDots position="bottom" />
          {/* Column 1: Navigation */}
          <div className="px-6 sm:px-10 py-8">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              Navigation
            </h3>
            <ul className="mt-4">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={`${homeHrefPrefix}${item.href}`}
                    className="group flex w-full items-center justify-between min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[4px]"
                  >
                    <span>{item.label}</span>
                    <PixelChevron
                      direction="right"
                      size={8}
                      className="text-[var(--accent-orange)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Connect */}
          <div className="px-6 sm:px-10 py-8">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              Connect
            </h3>
            <ul className="mt-4">
              {SOCIAL_LINKS.map((social) => {
                const isExternal = social.url.startsWith("http");
                return (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target={isExternal ? "_blank" : undefined}
                      rel={
                        isExternal ? "me noopener noreferrer" : undefined
                      }
                      className="group flex items-center justify-between gap-3 min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)] rounded-[4px]"
                    >
                      <span>{social.label}</span>
                      <span className="font-mono text-xs text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5">
                        <span>{social.handle}</span>
                        {isExternal && (
                          <MistralSwapArrow direction="up-right" size={9} />
                        )}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Utility Bar: Dynamic Copyright, Location & Theme Toggle */}
      <div className="mx-auto max-w-7xl xl:border-x xl:border-[var(--border-hairline)] px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-mono text-xs text-[var(--ink-secondary)]">
          <span>
            &copy; {currentYear} {HERO_DATA.name}
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline text-[var(--border-secondary)]"
          >
            /
          </span>
          <span className="text-[var(--ink-muted)]">
            Indonesia &middot; Available Worldwide
          </span>
        </div>

        <ThemeToggle />
      </div>

      {/* Signature Bottom Anchor: Oversized Pixel-F sitting flush on 5-band Sunset Stripes */}
      <div className="border-t border-[var(--border-hairline)] bg-[var(--surface-cream)]">
        <div
          data-testid="footer-pixel-f"
          className="pt-8 pb-0 flex items-end justify-center gap-3 leading-none"
        >
          <PixelFMark size={64} flush className="block" />
          <PixelFooterCompassSprite size={32} className="block mb-1" />
        </div>
        <SunsetBand variant="footer-stripes" />
      </div>
    </footer>
  );
}

export default SiteFooter;
