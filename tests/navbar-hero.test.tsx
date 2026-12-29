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
    document.documentElement.style.removeProperty("--sticky-rail-top");
  });

  describe("SiteNavbar", () => {
    const EXPECTED_LINKS = [
      { label: "Work", href: "#formal-work" },
      { label: "Techie Labs", href: "#freelance" },
      { label: "Personal", href: "#personal-works" },
      { label: "Stack", href: "#tech-stack" },
      { label: "Education", href: "#education" },
    ];

    it("renders minimal 48px hairline navbar with scoped transitions, brand, 4 core links, and Get in touch CTA", () => {
      const { container } = render(<SiteNavbar />);

      const header = container.querySelector("header");
      expect(header).toBeInTheDocument();
      expect(header?.className).toContain("h-12");
      expect(header?.className).toContain("bg-[var(--surface-secondary)]");
      expect(header?.className).toContain(
        "transition-[transform,opacity,border-color]"
      );
      expect(header?.className).not.toContain("transition-all");
      expect(header?.className).not.toContain("bg-[var(--surface-secondary)]/95");

      // Brand wordmark with editorial tracking
      const brandWordmark = screen.getByText("FANGGA");
      expect(brandWordmark).toBeInTheDocument();
      expect(brandWordmark.className).toContain("tracking-[0.04em]");

      // Continuous xl vertical rail alignment on inner navbar container
      expect(container.innerHTML).toContain("max-w-7xl");
      expect(container.innerHTML).toContain("xl:border-x");

      // Desktop nav links activate cleanly at md (768px+)
      const desktopNav = screen.getByRole("navigation", { name: /primary navigation/i });
      expect(desktopNav.className).toContain("hidden md:flex");
      for (const item of EXPECTED_LINKS) {
        const link = within(desktopNav).getByRole("link", { name: item.label });
        expect(link).toHaveAttribute("href", item.href);
        expect(link.className).toContain("whitespace-nowrap");
      }

      // Single clean right CTA + 48px navbar theme toggle button
      const ctaLink = screen.getByRole("link", { name: /get in touch/i });
      expect(ctaLink).toHaveAttribute("href", "#contact");
      expect(ctaLink.className).toContain("whitespace-nowrap");

      const themeBtn = screen.getByTestId("navbar-theme-toggle");
      expect(themeBtn).toHaveAttribute("aria-label", "Switch to dark theme");
      expect(themeBtn.className).toContain("w-12");
      fireEvent.click(themeBtn);
      expect(themeBtn).toHaveAttribute("aria-label", "Switch to light theme");
      expect(document.documentElement.classList.contains("dark")).toBe(true);
      fireEvent.click(themeBtn);
      expect(document.documentElement.classList.contains("dark")).toBe(false);
    });

    it("renders accessible high-contrast mobile hamburger and toggles drawer cleanly", () => {
      render(<SiteNavbar />);

      const toggleBtn = screen.getByRole("button", {
        name: "Toggle navigation menu",
      });
      expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
      expect(toggleBtn.className).toContain("md:hidden");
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
      expect(mobileNav.className).toContain("md:hidden");
      expect(mobileNav.className).toContain("absolute");
      expect(mobileNav.className).toContain("top-full");
      for (const item of EXPECTED_LINKS) {
        const link = within(mobileNav).getByRole("link", { name: item.label });
        expect(link).toHaveAttribute("href", item.href);
        expect(link.className).toContain("min-h-[44px]");
        expect(link.className).toContain("focus-visible:ring-2");
      }
      const mobileCta = within(mobileNav).getByRole("link", { name: /get in touch/i });
      expect(mobileCta).toHaveAttribute("href", "#contact");
      expect(mobileCta.className).toContain("min-h-[44px]");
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

    it("hides smoothly on scroll down, reveals on scroll up, and syncs --sticky-rail-top CSS variable", () => {
      const { container } = render(<SiteNavbar />);
      const header = container.querySelector("header");
      expect(header).toHaveAttribute("data-nav-visible", "true");
      expect(
        document.documentElement.style.getPropertyValue("--sticky-rail-top")
      ).toBe("3rem");
      expect(screen.getByTestId("navbar-scroll-progress")).toBeInTheDocument();

      // Scroll down past threshold -> hides and syncs sticky rail top to 0rem
      Object.defineProperty(window, "scrollY", { value: 240, writable: true, configurable: true });
      fireEvent.scroll(window);
      expect(header).toHaveAttribute("data-nav-visible", "false");
      expect(header?.className).toContain("-translate-y-full");
      expect(
        document.documentElement.style.getPropertyValue("--sticky-rail-top")
      ).toBe("0rem");

      // Scroll up -> reveals smoothly and restores sticky rail top to 3rem
      Object.defineProperty(window, "scrollY", { value: 180, writable: true, configurable: true });
      fireEvent.scroll(window);
      expect(header).toHaveAttribute("data-nav-visible", "true");
      expect(header?.className).toContain("translate-y-0");
      expect(
        document.documentElement.style.getPropertyValue("--sticky-rail-top")
      ).toBe("3rem");

      // Reset scrollY
      Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
    });

    it("opens morphing Mistral desktop submenu on hover, supports nested Shipped Apps flyout, and toggles split CTA menu", () => {
      render(<SiteNavbar />);

      const desktopNav = screen.getByRole("navigation", {
        name: /primary navigation/i,
      });

      // Initially dropdown is closed
      expect(screen.queryByTestId("nav-dropdown")).not.toBeInTheDocument();

      // Hover Work -> opens morphing dropdown with all 5 formal employers + nested Shipped Apps flyout + orange slide hover cards
      fireEvent.mouseEnter(within(desktopNav).getByRole("link", { name: "Work" }));
      expect(screen.getByTestId("nav-tab-slide-work").className).toContain(
        "bg-[var(--surface-brand)]"
      );
      const dropdown = screen.getByTestId("nav-dropdown");
      expect(dropdown).toHaveAttribute("data-active-nav", "work");
      expect(within(dropdown).getByText("Bank Rakyat Indonesia")).toBeInTheDocument();
      expect(
        within(dropdown).getByTestId("nav-item-slide-bri").className
      ).toContain("bg-[var(--surface-brand)]");
      expect(
        within(dropdown).getByTestId("nav-item-slide-bri").className
      ).toContain("group-hover/item:translate-x-0");
      expect(within(dropdown).getByText("Fata Organa Solusi")).toBeInTheDocument();
      expect(within(dropdown).getByText("PT Otak Kanan")).toBeInTheDocument();

      const nestedTrigger = screen.getByTestId("nav-nested-trigger");
      expect(nestedTrigger).toHaveTextContent("Shipped Apps");
      expect(
        within(nestedTrigger).getByTestId("nav-nested-slide-bg").className
      ).toContain("bg-[var(--surface-brand)]");
      expect(screen.getByTestId("nav-nested-flyout")).toHaveAttribute(
        "data-drawer-open",
        "false"
      );

      // Hover nested trigger -> opens right-expanding Shipped Apps flyout
      fireEvent.mouseEnter(nestedTrigger);
      expect(screen.getByTestId("nav-nested-flyout")).toHaveAttribute(
        "data-drawer-open",
        "true"
      );
      expect(
        within(screen.getByTestId("nav-nested-flyout")).getByText("QLola Mobile")
      ).toBeInTheDocument();
      expect(
        within(screen.getByTestId("nav-nested-flyout")).getByText("Kachimen (KCM)")
      ).toBeInTheDocument();

      // Hover Techie Labs -> morphs smoothly to Techie Labs client projects
      fireEvent.mouseEnter(within(desktopNav).getByRole("link", { name: "Techie Labs" }));
      expect(screen.getByTestId("nav-dropdown")).toHaveAttribute(
        "data-active-nav",
        "techie-labs"
      );
      expect(
        within(screen.getByTestId("nav-dropdown")).getByText("MinDTain")
      ).toBeInTheDocument();
      expect(
        within(screen.getByTestId("nav-dropdown")).getByText("Favorite Gadget")
      ).toBeInTheDocument();

      // Hover direct link Stack -> closes dropdown
      fireEvent.mouseEnter(within(desktopNav).getByRole("link", { name: "Stack" }));
      expect(screen.queryByTestId("nav-dropdown")).not.toBeInTheDocument();

      // Split CTA chevron opens quick links menu
      const splitTrigger = screen.getByTestId("navbar-cta-split-trigger");
      expect(splitTrigger).toHaveAttribute("aria-expanded", "false");
      fireEvent.click(splitTrigger);
      expect(splitTrigger).toHaveAttribute("aria-expanded", "true");
      const quickMenu = screen.getByTestId("quick-actions-menu");
      expect(within(quickMenu).getByText("Resume PDF")).toBeInTheDocument();
      expect(within(quickMenu).getByText("GitHub")).toBeInTheDocument();

      // Escape closes open menus
      fireEvent.keyDown(window, { key: "Escape" });
      expect(splitTrigger).toHaveAttribute("aria-expanded", "false");
    });

    it("supports mobile drill-down submenu panel and back navigation", () => {
      render(<SiteNavbar />);

      fireEvent.click(
        screen.getByRole("button", { name: "Toggle navigation menu" })
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Open Techie Labs submenu" })
      );

      const subPanel = screen.getByTestId("mobile-submenu-panel");
      expect(within(subPanel).getByText("MinDTain")).toBeInTheDocument();
      expect(within(subPanel).getByText("Favorite Gadget")).toBeInTheDocument();

      fireEvent.click(screen.getByTestId("mobile-submenu-back"));
      expect(
        screen.queryByTestId("mobile-submenu-panel")
      ).not.toBeInTheDocument();
    });
  });

  describe("HeroSection", () => {
    it("renders restrained Mistral #home hero without competing HUD chrome or top DraftingArcs, with centered availability pill", () => {
      const { container } = render(<HeroSection />);

      const section = container.querySelector("section#home");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("min-h-[560px]");

      // Personal greeting & editorial studio portrait badge + monumental H1 with inline animated pixel flag sprite
      expect(screen.queryByText(HERO_DATA.eyebrow)).not.toBeInTheDocument();
      const portraitBadge = screen.getByTestId("hero-portrait-badge");
      expect(portraitBadge).toBeInTheDocument();
      expect(
        within(portraitBadge).getByAltText("Fa'iq Arya Dewangga portrait")
      ).toHaveAttribute("src", "/assets/images/user-avatar.jpg");
      expect(screen.getByText(/Hi, I'm/i)).toBeInTheDocument();
      expect(screen.getByText(HERO_DATA.name)).toBeInTheDocument();
      const h1 = screen.getByRole("heading", { level: 1 });
      expect(h1).toHaveTextContent(/Software\s*Engineer\s*building mobile & web\s*products\./i);
      expect(within(h1).getByTestId("pixel-inline-phone-sprite")).toHaveAttribute(
        "shape-rendering",
        "crispEdges"
      );

      // Restrained Hero graphic art: crane claw + top cluster + sunset monoliths, zero HUD clutter or overlapping arcs
      const graphicArt = screen.getByTestId("hero-graphic-art");
      expect(graphicArt).toBeInTheDocument();
      const crane = screen.getByTestId("pixel-crane-claw-scene");
      expect(crane).toBeInTheDocument();
      expect(crane.getAttribute("class")).toContain("lg:w-[112px]");
      expect(crane.getAttribute("class")).toContain("lg:h-[136px]");
      expect(screen.getByTestId("pixel-top-cluster-scene")).toBeInTheDocument();
      expect(screen.getByTestId("sunset-hero-blocks")).toBeInTheDocument();
      expect(screen.getByTestId("pixel-launchpad-scene")).toBeInTheDocument();
      expect(screen.getByTestId("pixel-device-orbit-scene")).toBeInTheDocument();

      expect(container.innerHTML).not.toContain("hero-bar-wave");
      expect(container.innerHTML).not.toContain("hero-reticle-spin");
      expect(container.innerHTML).not.toContain("hero-node-glide");
      expect(container.innerHTML).not.toContain("arc-vertex-pulse");

      // Centered availability pill + above-the-fold Resume PDF CTA (both >= 44px touch targets)
      const announcementCard = screen.getByTestId("hero-announcement-card");
      expect(announcementCard).toHaveAttribute("href", "#contact");
      expect(announcementCard.className).toContain("min-h-[44px]");
      expect(announcementCard.parentElement?.className).toContain("justify-center");
      expect(announcementCard.parentElement?.className).not.toContain("lg:justify-end");
      expect(announcementCard.className).toContain(
        "focus-visible:ring-offset-[var(--surface-primary)]"
      );
      expect(within(announcementCard).getByText(/Open to collaborate/i)).toBeInTheDocument();
      expect(within(announcementCard).queryByText(/MuslimPath/i)).not.toBeInTheDocument();
      const statusBadge = within(announcementCard).getByText("AVAILABLE");
      expect(statusBadge.parentElement?.className).toContain("bg-[var(--accent-yellow)]");
      expect(statusBadge.parentElement?.className).toContain("text-[var(--ink-on-accent)]");
      expect(statusBadge.parentElement?.className).toContain("text-[11px]");

      const resumeCta = screen.getByTestId("hero-resume-cta");
      expect(resumeCta).toHaveAttribute("href", RESUME_URL);
      expect(resumeCta).toHaveAttribute("target", "_blank");
      expect(resumeCta).toHaveAttribute("rel", "noopener noreferrer");
      expect(resumeCta.className).toContain("min-h-[44px]");
      expect(resumeCta).toHaveTextContent(/Resume PDF/i);

      // Zero Mistral trademark M/cat branding text
      const fullText = container.textContent ?? "";
      expect(fullText).not.toMatch(/\bMistral\b/i);
      expect(fullText).not.toMatch(/\bLe Chat\b/i);
    });
  });

  describe("TrustLogoStrip", () => {
    it("renders Mistral-style animated marquee with accessible primary track and aria-hidden visual duplicate", () => {
      const { container } = render(<TrustLogoStrip />);

      const section = container.querySelector("section");
      expect(section?.className).toContain("bg-[var(--surface-sand)]");

      const primaryTrack = screen.getByTestId("trust-marquee-primary");
      const cloneTrack = screen.getByTestId("trust-marquee-clone");
      expect(cloneTrack).toHaveAttribute("aria-hidden", "true");

      for (const logo of TRUST_LOGOS) {
        expect(screen.getAllByText(logo.name).length).toBeGreaterThanOrEqual(2);
        expect(screen.getAllByText(logo.market).length).toBeGreaterThanOrEqual(2);
        expect(within(primaryTrack).getByText(logo.name)).toBeInTheDocument();

        const overlay = within(primaryTrack).getByTestId(
          `trust-hover-overlay-${logo.id}`
        );
        expect(overlay.className).toContain("bg-[var(--surface-brand)]");
        expect(overlay.className).toContain("translate-y-full");
        expect(overlay.className).toContain("group-hover:translate-y-0");
        expect(within(overlay).getByText(logo.countryName)).toBeInTheDocument();
        expect(within(overlay).getByText(logo.roleSummary)).toBeInTheDocument();
        expect(
          within(overlay).getByTestId(
            `country-flag-${logo.countryCode.toLowerCase()}`
          )
        ).toBeInTheDocument();

        if (logo.url) {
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
    it("renders crossing diagonal hairline strings, non-distorting HTML square anchors, and 4 crisp Space Mono tags clear of H2", () => {
      const { container } = render(<KineticStatementBand />);

      const band = screen.getByTestId("kinetic-statement-band");
      expect(band).toBeInTheDocument();
      expect(band.className).toContain("bg-[var(--surface-warm-tint)]");
      expect(band.className).toContain("lg:py-0");

      const h2 = screen.getByRole("heading", {
        level: 2,
        name: "Built for production. Engineered to scale.",
      });
      expect(h2).toBeInTheDocument();
      expect(h2.className).toContain("max-w-2xl");

      const lines = container.querySelectorAll("svg line");
      expect(lines.length).toBeGreaterThanOrEqual(4);
      // Zero stretched <rect> elements inside preserveAspectRatio="none" SVG
      expect(container.querySelectorAll("svg rect")).toHaveLength(0);
      // 3 crisp non-distorting HTML square anchors
      const anchors = screen.getAllByTestId("kinetic-anchor");
      expect(anchors).toHaveLength(3);

      const expectedTags = [
        "Android · Kotlin",
        "KMP · Compose",
        "Flutter · iOS",
        "ID & JP Markets",
      ];
      const tagNodes = screen.getAllByTestId("kinetic-tag");
      expect(tagNodes).toHaveLength(4);
      for (const tagNode of tagNodes) {
        expect(tagNode.className).toContain("bg-[var(--surface-primary)]");
        expect(tagNode.className).toContain("border-[var(--border-secondary)]");
      }
      for (const label of expectedTags) {
        expect(screen.getByText(label)).toBeInTheDocument();
      }
    });
  });

  describe("PixelMotifs, PixelSprites, MistralMotion & SunsetBand", () => {
    it("renders integer-snapped crispEdges PixelFMark (0 0 16 20 & flush 2 2 12 16), PixelChevron, DraftingArc, and PixelBadgeIcon", () => {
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
      expect(svgs[0]).toHaveAttribute("viewBox", "0 0 16 20");
      expect(svgs[0]).toHaveAttribute("shape-rendering", "crispEdges");
      expect(svgs[1]).toHaveAttribute("viewBox", "2 2 12 16");
      expect(svgs[1]).toHaveAttribute("shape-rendering", "crispEdges");
      expect(svgs[2]).toHaveAttribute("shape-rendering", "crispEdges");
      expect(svgs[5]).toHaveAttribute("shape-rendering", "crispEdges");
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

    it("renders original Fangga workbench hero-blocks (blueprint plinth, multi-platform telemetry stack) and segmented horizontal footer mosaic", () => {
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

      const launchpad = within(heroBlocks as HTMLElement).getByTestId(
        "pixel-launchpad-scene"
      );
      const orbit = within(heroBlocks as HTMLElement).getByTestId(
        "pixel-device-orbit-scene"
      );
      expect(launchpad).toBeInTheDocument();
      expect(orbit).toBeInTheDocument();

      const plinth = within(heroBlocks as HTMLElement).getByTestId(
        "hero-blueprint-plinth"
      );
      expect(plinth).toHaveTextContent(/ID · JP SHIP/i);

      const platformStack = within(heroBlocks as HTMLElement).getByTestId(
        "hero-platform-stack"
      );
      expect(platformStack).toHaveTextContent("ANDROID");
      expect(platformStack).toHaveTextContent("KMP · iOS");
      expect(platformStack).toHaveTextContent("WEB · AI");

      expect(footerStripes).toBeInTheDocument();
      expect(footerStripes?.className).toContain("flex-row");

      // Verify horizontal segmented architectural mosaic (distinct from stacked 5-band rainbow stripes)
      const segments = Array.from(footerStripes?.children ?? []);
      expect(segments).toHaveLength(6);
      expect(segments[0]).toHaveStyle({ backgroundColor: "#151524" });
      expect(segments[1]).toHaveStyle({ backgroundColor: "#ffaf01" });
      expect(segments[2]).toHaveStyle({ backgroundColor: "#fa500f" });
      expect(segments[3]).toHaveStyle({ backgroundColor: "#2a9afb" });
      expect(segments[4]).toHaveStyle({ backgroundColor: "#10b981" });
      expect(segments[5]).toHaveStyle({ backgroundColor: "#151524" });
    });
  });
});
