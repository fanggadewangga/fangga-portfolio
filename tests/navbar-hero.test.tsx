import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustLogoStrip } from "@/components/sections/TrustLogoStrip";
import {
  DraftingArc,
  PixelBadgeIcon,
  PixelChevron,
  PixelFMark,
} from "@/components/layout/PixelMotifs";
import { SunsetBand } from "@/components/layout/SunsetBand";
import { HERO_DATA, RESUME_URL, TRUST_LOGOS } from "@/data/portfolio";

describe("Task 3: Mistral Architectural Primitives, Navbar, Hero & Trust Strip", () => {
  afterEach(() => {
    cleanup();
  });

  describe("SiteNavbar", () => {
    const EXPECTED_LINKS = [
      { label: "Work", href: "#work" },
      { label: "Experience", href: "#experience" },
      { label: "Open Source", href: "#open-source" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ];

    it("renders desktop 48px hairline navbar with brand, 5 nav links, Resume, and CTA", () => {
      const { container } = render(<SiteNavbar />);

      const header = container.querySelector("header");
      expect(header).toBeInTheDocument();
      expect(header?.className).toContain("h-12");
      expect(header?.className).toContain("bg-[var(--surface-primary)]");
      expect(header?.className).not.toContain("bg-[var(--surface-primary)]/95");

      // Brand wordmark with editorial tracking
      const brandWordmark = screen.getByText(/FANGGA/i);
      expect(brandWordmark).toBeInTheDocument();
      expect(brandWordmark.className).toContain("tracking-[0.04em]");

      // Desktop nav links collapse cleanly below lg (avoiding 768px tablet wrap)
      const desktopNav = screen.getByRole("navigation", { name: /primary navigation/i });
      expect(desktopNav.className).toContain("hidden lg:flex");
      for (const item of EXPECTED_LINKS) {
        const link = within(desktopNav).getByRole("link", { name: item.label });
        expect(link).toHaveAttribute("href", item.href);
        expect(link.className).toContain("whitespace-nowrap");
      }

      // Resume & CTA
      const resumeLink = screen.getByRole("link", { name: /resume/i });
      expect(resumeLink).toHaveAttribute("href", RESUME_URL);
      expect(resumeLink.className).toContain("whitespace-nowrap");

      const ctaLink = screen.getByRole("link", { name: /get in touch/i });
      expect(ctaLink).toHaveAttribute("href", "#contact");
      expect(ctaLink.className).toContain("whitespace-nowrap");
    });

    it("renders accessible high-contrast mobile hamburger and toggles drawer cleanly", () => {
      render(<SiteNavbar />);

      const toggleBtn = screen.getByRole("button", {
        name: "Toggle navigation menu",
      });
      expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
      expect(toggleBtn.className).toContain("lg:hidden");
      expect(toggleBtn.className).toContain("text-[var(--ink-primary)]");
      expect(toggleBtn.className).not.toContain("text-black");

      // Drawer is closed initially
      expect(
        screen.queryByRole("navigation", { name: /mobile navigation/i })
      ).not.toBeInTheDocument();

      // Open drawer
      fireEvent.click(toggleBtn);
      expect(toggleBtn).toHaveAttribute("aria-expanded", "true");

      const mobileNav = screen.getByRole("navigation", { name: /mobile navigation/i });
      expect(mobileNav.className).toContain("lg:hidden");
      expect(mobileNav.className).toContain("absolute");
      expect(mobileNav.className).toContain("top-full");
      for (const item of EXPECTED_LINKS) {
        const link = within(mobileNav).getByRole("link", { name: item.label });
        expect(link).toHaveAttribute("href", item.href);
        expect(link.className).toContain("focus-visible:ring-2");
      }
      const mobileResume = within(mobileNav).getByRole("link", { name: /resume/i });
      expect(mobileResume).toHaveAttribute("href", RESUME_URL);
      expect(mobileResume.className).toContain("focus-visible:ring-2");
      const mobileCta = within(mobileNav).getByRole("link", { name: /get in touch/i });
      expect(mobileCta).toHaveAttribute("href", "#contact");
      expect(mobileCta.className).toContain("focus-visible:ring-2");

      // Clicking a mobile nav link closes the drawer
      fireEvent.click(within(mobileNav).getByRole("link", { name: "Work" }));
      expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
      expect(
        screen.queryByRole("navigation", { name: /mobile navigation/i })
      ).not.toBeInTheDocument();

      // Re-open and close via button
      fireEvent.click(toggleBtn);
      expect(toggleBtn).toHaveAttribute("aria-expanded", "true");
      fireEvent.click(toggleBtn);
      expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("HeroSection", () => {
    it("renders #home editorial hero with headline, announcement pill, CTAs, and zero Mistral trademarks", () => {
      const { container } = render(<HeroSection />);

      const section = container.querySelector("section#home");
      expect(section).toBeInTheDocument();

      // Eyebrow & headline
      expect(screen.getByText(HERO_DATA.eyebrow)).toBeInTheDocument();
      const h1 = screen.getByRole("heading", { level: 1 });
      expect(h1).toHaveTextContent(HERO_DATA.headline);
      expect(screen.getByText(HERO_DATA.subheadline)).toBeInTheDocument();

      // Compact announcement pill highlighting MuslimPath with WCAG-compliant LIVE badge
      expect(screen.getByText(/MuslimPath/i)).toBeInTheDocument();
      const liveBadge = screen.getByText("LIVE");
      expect(liveBadge.className).toContain("bg-[var(--accent-yellow)]");
      expect(liveBadge.className).toContain("text-[#18181b]");
      expect(liveBadge.className).not.toContain("bg-[var(--accent-orange)]");

      // Primary CTAs with dark-mode-safe ring offset
      const viewWorkLink = screen.getByRole("link", {
        name: /view shipped work/i,
      });
      expect(viewWorkLink).toHaveAttribute("href", "#work");
      expect(viewWorkLink.className).toContain(
        "focus-visible:ring-offset-[var(--surface-primary)]"
      );
      const downloadCvLink = screen.getByRole("link", { name: /download cv/i });
      expect(downloadCvLink).toHaveAttribute("href", RESUME_URL);
      expect(downloadCvLink.className).toContain(
        "focus-visible:ring-offset-[var(--surface-primary)]"
      );

      // Zero Mistral trademark M/cat branding text
      const fullText = container.textContent ?? "";
      expect(fullText).not.toMatch(/\bMistral\b/i);
      expect(fullText).not.toMatch(/\bLe Chat\b/i);
    });
  });

  describe("TrustLogoStrip", () => {
    it("renders every TRUST_LOGOS entry with market eyebrow, name, descriptive aria-label, and external arrow affordance", () => {
      render(<TrustLogoStrip />);

      for (const logo of TRUST_LOGOS) {
        expect(screen.getByText(logo.name)).toBeInTheDocument();
        expect(screen.getByText(logo.market)).toBeInTheDocument();
        if (logo.url) {
          const cardLink = screen.getByRole("link", {
            name: `${logo.name} — ${logo.market} (opens in new tab)`,
          });
          expect(cardLink).toHaveAttribute("href", logo.url);
          expect(cardLink.querySelector("svg")).toBeInTheDocument();
          expect(cardLink.className).toContain("sm:last:col-span-2");
          expect(cardLink.className).toContain("lg:last:col-span-1");
        }
      }
    });
  });

  describe("PixelMotifs & SunsetBand", () => {
    it("renders PixelFMark (default & flush viewBox), PixelChevron, DraftingArc, and PixelBadgeIcon", () => {
      const { container } = render(
        <div>
          <PixelFMark />
          <PixelFMark flush />
          <PixelChevron direction="right" />
          <PixelChevron direction="down" />
          <DraftingArc corner="top-left" />
          <PixelBadgeIcon name="spark" />
        </div>
      );

      const html = container.innerHTML;
      expect(html).toContain("#ffaf01");
      expect(html).toContain("#ff8204");
      expect(html).toContain("#fa500f");
      expect(html).toContain("#e51300");
      const svgs = container.querySelectorAll("svg");
      expect(svgs.length).toBeGreaterThanOrEqual(6);
      expect(svgs[0]).toHaveAttribute("viewBox", "0 0 20 20");
      expect(svgs[1]).toHaveAttribute("viewBox", "2 2 16 16");
    });

    it("renders SunsetBand hero-blocks and 5-band footer-stripes", () => {
      const { container } = render(
        <div>
          <SunsetBand variant="hero-blocks" />
          <SunsetBand variant="footer-stripes" />
        </div>
      );

      const heroBlocks = container.querySelector(
        "[data-testid='sunset-hero-blocks']"
      );
      const footerStripes = container.querySelector(
        "[data-testid='sunset-footer-stripes']"
      );
      expect(heroBlocks).toBeInTheDocument();
      expect(footerStripes).toBeInTheDocument();

      // Verify all 5 sunset stops (#ffaf01 -> #ff8204 -> #fa500f -> #e51300 -> #c4001d)
      const bands = Array.from(footerStripes?.children ?? []);
      expect(bands).toHaveLength(5);
      expect(bands[0]).toHaveStyle({ backgroundColor: "#ffaf01" });
      expect(bands[1]).toHaveStyle({ backgroundColor: "#ff8204" });
      expect(bands[2]).toHaveStyle({ backgroundColor: "#fa500f" });
      expect(bands[3]).toHaveStyle({ backgroundColor: "#e51300" });
      expect(bands[4]).toHaveStyle({ backgroundColor: "#c4001d" });
    });
  });
});
