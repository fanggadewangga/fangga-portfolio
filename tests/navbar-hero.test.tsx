import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustLogoStrip } from "@/components/sections/TrustLogoStrip";
import { KineticStatementBand } from "@/components/sections/KineticStatementBand";
import {
  DraftingArc,
  PixelBadgeIcon,
  PixelChevron,
  PixelFMark,
} from "@/components/layout/PixelMotifs";
import {
  PixelDeviceOrbitScene,
  PixelFooterCompassSprite,
  PixelInlinePhoneSprite,
  PixelLaunchpadScene,
} from "@/components/layout/PixelSprites";
import { SunsetBand } from "@/components/layout/SunsetBand";
import {
  AnimatedDownloadArrow,
  PanelTransition,
  RevealBand,
  RevealItem,
} from "@/components/motion/MistralMotion";
import { HERO_DATA, RESUME_URL, TRUST_LOGOS } from "@/data/portfolio";

describe("Task 3: Mistral Architectural Primitives, Navbar, Hero, Trust Marquee & Kinetic Band", () => {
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
    it("renders architectural #home hero with inline pixel phone sprite, stepped rooftop scenes, announcement card, CTAs, and zero Mistral trademarks", () => {
      const { container } = render(<HeroSection />);

      const section = container.querySelector("section#home");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("min-h-[540px]");

      // Personal greeting, eyebrow & monumental H1 with inline animated pixel phone sprite
      expect(screen.getByText(HERO_DATA.eyebrow)).toBeInTheDocument();
      expect(screen.getByText(/Hi, I'm/i)).toBeInTheDocument();
      expect(screen.getByText(HERO_DATA.name)).toBeInTheDocument();
      const h1 = screen.getByRole("heading", { level: 1 });
      expect(h1).toHaveTextContent(/Mobile\s*Developer\s*building scalable apps\./i);
      expect(within(h1).getByTestId("pixel-inline-phone-sprite")).toBeInTheDocument();

      // Single crisp supporting line
      expect(screen.getByText(HERO_DATA.subheadline)).toBeInTheDocument();

      // Stepped warm monoliths with animated rooftop scenes
      expect(screen.getByTestId("sunset-hero-blocks")).toBeInTheDocument();
      expect(screen.getByTestId("pixel-launchpad-scene")).toBeInTheDocument();
      expect(screen.getByTestId("pixel-device-orbit-scene")).toBeInTheDocument();

      // Mistral-style offset announcement card highlighting MuslimPath with WCAG AAA LIVE badge
      const announcementCard = screen.getByTestId("hero-announcement-card");
      expect(announcementCard).toHaveAttribute("href", "#work");
      expect(within(announcementCard).getByText(/MuslimPath/i)).toBeInTheDocument();
      const liveBadge = within(announcementCard).getByText("LIVE");
      expect(liveBadge.className).toContain("bg-[var(--accent-yellow)]");
      expect(liveBadge.className).toContain("text-[#18181b]");
      expect(liveBadge.className).not.toContain("bg-[var(--accent-orange)]");

      // Primary CTAs with dark-mode-safe ring offset & animated download arrow
      const viewWorkLink = screen.getByRole("link", {
        name: /view shipped work/i,
      });
      expect(viewWorkLink).toHaveAttribute("href", "#work");
      expect(viewWorkLink.className).toContain(
        "focus-visible:ring-offset-[var(--surface-primary)]"
      );
      const resumePdfLink = screen.getByRole("link", { name: /resume pdf/i });
      expect(resumePdfLink).toHaveAttribute("href", RESUME_URL);
      expect(resumePdfLink.className).toContain(
        "focus-visible:ring-offset-[var(--surface-primary)]"
      );
      expect(resumePdfLink.querySelector(".download-arrow-bounce")).toBeInTheDocument();

      // Zero Mistral trademark M/cat branding text
      const fullText = container.textContent ?? "";
      expect(fullText).not.toMatch(/\bMistral\b/i);
      expect(fullText).not.toMatch(/\bLe Chat\b/i);
    });
  });

  describe("TrustLogoStrip", () => {
    it("renders Mistral-style animated marquee with accessible primary track and aria-hidden visual duplicate", () => {
      render(<TrustLogoStrip />);

      const primaryTrack = screen.getByTestId("trust-marquee-primary");
      const cloneTrack = screen.getByTestId("trust-marquee-clone");
      expect(cloneTrack).toHaveAttribute("aria-hidden", "true");

      for (const logo of TRUST_LOGOS) {
        expect(screen.getAllByText(logo.name).length).toBeGreaterThanOrEqual(2);
        expect(screen.getAllByText(logo.market).length).toBeGreaterThanOrEqual(2);
        expect(within(primaryTrack).getByText(logo.name)).toBeInTheDocument();

        if (logo.url) {
          // Only primary track exposes accessible links to assistive tech
          const cardLink = screen.getByRole("link", {
            name: `${logo.name} — ${logo.market} (opens in new tab)`,
          });
          expect(cardLink).toHaveAttribute("href", logo.url);
          expect(cardLink.querySelector("svg")).toBeInTheDocument();
        }
      }
    });
  });

  describe("KineticStatementBand", () => {
    it("renders crossing diagonal hairline strings, editorial statement, and 4 floating DM Mono architectural tags", () => {
      const { container } = render(<KineticStatementBand />);

      const band = screen.getByTestId("kinetic-statement-band");
      expect(band).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Built for production. Engineered to scale.",
        })
      ).toBeInTheDocument();

      const lines = container.querySelectorAll("svg line");
      expect(lines.length).toBeGreaterThanOrEqual(4);

      const expectedTags = [
        "Android · Kotlin",
        "KMP · Compose",
        "Flutter · iOS",
        "ID & JP Markets",
      ];
      const tagNodes = screen.getAllByTestId("kinetic-tag");
      expect(tagNodes).toHaveLength(4);
      for (const label of expectedTags) {
        expect(screen.getByText(label)).toBeInTheDocument();
      }
    });
  });

  describe("PixelMotifs, PixelSprites, MistralMotion & SunsetBand", () => {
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
      expect(html).toContain("arc-vertex-pulse");
      const svgs = container.querySelectorAll("svg");
      expect(svgs.length).toBeGreaterThanOrEqual(6);
      expect(svgs[0]).toHaveAttribute("viewBox", "0 0 20 20");
      expect(svgs[1]).toHaveAttribute("viewBox", "2 2 16 16");
    });

    it("renders all 4 original animated 8-bit PixelSprites with crispEdges and stepped animation classes", () => {
      const { container } = render(
        <div>
          <PixelInlinePhoneSprite />
          <PixelLaunchpadScene />
          <PixelDeviceOrbitScene />
          <PixelFooterCompassSprite />
        </div>
      );

      expect(screen.getByTestId("pixel-inline-phone-sprite")).toHaveAttribute(
        "shape-rendering",
        "crispEdges"
      );
      expect(screen.getByTestId("pixel-launchpad-scene")).toHaveAttribute(
        "shape-rendering",
        "crispEdges"
      );
      expect(screen.getByTestId("pixel-device-orbit-scene")).toHaveAttribute(
        "shape-rendering",
        "crispEdges"
      );
      expect(screen.getByTestId("pixel-footer-compass-sprite")).toHaveAttribute(
        "shape-rendering",
        "crispEdges"
      );

      const html = container.innerHTML;
      expect(html).toContain("pixel-bob-step");
      expect(html).toContain("pixel-blink-step");
      expect(html).toContain("pixel-pulse-step");
    });

    it("renders MistralMotion primitives safely without hiding content in jsdom", () => {
      render(
        <div>
          <RevealBand data-testid="reveal-band">
            <RevealItem data-testid="reveal-item">Visible Content</RevealItem>
          </RevealBand>
          <PanelTransition panelKey="tab-1">
            <span>Panel Body</span>
          </PanelTransition>
          <AnimatedDownloadArrow />
        </div>
      );

      expect(screen.getByTestId("reveal-band")).toBeVisible();
      expect(screen.getByText("Visible Content")).toBeVisible();
      expect(screen.getByText("Panel Body")).toBeVisible();
    });

    it("renders SunsetBand hero-blocks with rooftop scenes and 5-band footer-stripes", () => {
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
      expect(
        within(heroBlocks as HTMLElement).getByTestId("pixel-launchpad-scene")
      ).toBeInTheDocument();
      expect(
        within(heroBlocks as HTMLElement).getByTestId("pixel-device-orbit-scene")
      ).toBeInTheDocument();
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
