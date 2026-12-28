import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { FormalWorkSection } from "@/components/sections/FormalWorkSection";
import { FreelanceSection } from "@/components/sections/FreelanceSection";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import {
  FORMAL_EXPERIENCES,
  FREELANCE_PROJECTS,
  SHIPPED_APPS,
} from "@/data/portfolio";

describe("Priority Sections 01 & 02: FormalWorkSection, FreelanceSection & AppVisualFrame", () => {
  afterEach(() => {
    cleanup();
  });

  describe("FormalWorkSection (#formal-work)", () => {
    it("renders full-width 2-col horizontal switcher with zero duplicate company headers, valid w-14 QLola icon, and no RoleContributionsGrid echo", () => {
      const { container } = render(<FormalWorkSection />);

      const section = container.querySelector("section#formal-work");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-primary)]");
      expect(container.innerHTML).toContain("xl:border-x");

      const eyebrow = screen.getByText("01 · FORMAL EMPLOYMENT");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");

      const h2 = screen.getByRole("heading", {
        name: /Formal employment\./i,
      });
      expect(h2.className).toContain("text-[30px]");
      expect(h2.className).toContain("md:text-[44px]");

      // Full-width 2-column horizontal switcher (no left sidebar)
      expect(container.querySelector("aside")).toBeNull();
      const tablist = screen.getByRole("tablist", {
        name: /formal employment roles/i,
      });
      expect(tablist.className).toContain("grid-cols-1");
      expect(tablist.className).toContain("sm:grid-cols-2");
      expect(tablist).toHaveAttribute("aria-orientation", "horizontal");

      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs).toHaveLength(2);
      expect(tabs[0]).toHaveTextContent("Bank Rakyat Indonesia (BRI)");
      expect(tabs[0]).toHaveTextContent("CURRENT");
      expect(tabs[1]).toHaveTextContent("PT Otak Kanan");

      // BRI is active by default with orange tint
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[0].className).toContain("bg-[var(--surface-orange-tint)]");

      // Company name appears ONCE (in switcher tab, NOT duplicated inside detail panel)
      const panel = screen.getByRole("tabpanel");
      expect(
        within(panel).queryByText("Bank Rakyat Indonesia (BRI)")
      ).not.toBeInTheDocument();
      expect(within(panel).queryByText("CURRENT")).not.toBeInTheDocument();

      // Unified QLola Mobile header with valid w-14 h-14 icon & >= 44px CTA
      const appHeading = within(panel).getByRole("heading", {
        level: 3,
        name: "QLola Mobile",
      });
      expect(appHeading).toBeInTheDocument();
      const appIcon = within(panel).getByAltText("QLola Mobile app icon");
      expect(appIcon).toHaveAttribute("src", "/assets/store/qlola/icon.png");
      expect(appIcon.className).toContain("w-14 h-14");
      expect(appIcon.className).not.toContain("w-13");

      const storeLink = within(panel).getByRole("link", {
        name: /Google Play/i,
      });
      expect(storeLink).toHaveAttribute(
        "href",
        "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token"
      );
      expect(storeLink.className).toContain("min-h-[44px]");
      expect(
        within(panel).getByTestId("store-gallery-frame")
      ).toBeInTheDocument();

      // Concise roleSummary + stack pills, zero RoleContributionsGrid duplication
      expect(
        within(panel).getByText(FORMAL_EXPERIENCES[0].roleSummary)
      ).toBeInTheDocument();
      expect(
        within(panel).queryByTestId("role-contribution-card")
      ).not.toBeInTheDocument();

      // Logo plates use semantic --surface-logo-plate token & standardized rounded-[4px]
      const plates = container.querySelectorAll("[data-testid='logo-plate']");
      expect(plates).toHaveLength(2);
      plates.forEach((plate) => {
        expect(plate.className).toContain("bg-[var(--surface-logo-plate)]");
      });

      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);
    });

    it("switches to PT Otak Kanan cleanly via ArrowRight/Home without duplicate company header", () => {
      render(<FormalWorkSection />);

      const tablist = screen.getByRole("tablist", {
        name: /formal employment roles/i,
      });
      const tabs = within(tablist).getAllByRole("tab");

      fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[1]);

      const panel = screen.getByRole("tabpanel");
      expect(
        within(panel).queryByText("PT Otak Kanan")
      ).not.toBeInTheDocument();
      expect(
        within(panel).getByText(FORMAL_EXPERIENCES[1].roleSummary)
      ).toBeInTheDocument();

      const websiteLink = within(panel).getByRole("link", {
        name: /Visit Website/i,
      });
      expect(websiteLink).toHaveAttribute("href", "https://otakkanan.co.id/");
      expect(websiteLink).toHaveAttribute("target", "_blank");
      expect(websiteLink).toHaveAttribute("rel", "noopener noreferrer");
      expect(websiteLink.className).toContain("min-h-[44px]");

      expect(
        within(panel).queryByTestId("role-contribution-card")
      ).not.toBeInTheDocument();

      // Home returns to BRI
      fireEvent.keyDown(tabs[1], { key: "Home" });
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[0]);
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<FormalWorkSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });

  describe("FreelanceSection (#freelance)", () => {
    it("renders shipped-work-first (Kachimen default, Nifia last), simplified rail, mobile counter, sticky right panel, and zero RoleContributionsGrid echo", () => {
      const { container } = render(<FreelanceSection />);

      const section = container.querySelector("section#freelance");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-sand)]");
      expect(container.innerHTML).toContain("xl:border-x");

      const eyebrow = screen.getByText("02 · FREELANCE & CLIENT PROJECTS");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");

      // Mobile counter strip (< lg)
      const mobileCounter = screen.getByTestId("freelance-mobile-counter");
      expect(mobileCounter.className).toContain("lg:hidden");
      expect(mobileCounter).toHaveTextContent("01 / 07");

      const tablist = screen.getByRole("tablist", {
        name: /freelance and international client projects/i,
      });
      expect(tablist.className).toContain("lg:sticky");
      expect(tablist.className).toContain("lg:top-[var(--sticky-rail-top,3rem)]");

      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs).toHaveLength(7);
      expect(tabs[0]).toHaveTextContent("Kachimen (KCM)");
      expect(tabs[0]).toHaveTextContent("Japan · 2025–Now");
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[1]).toHaveTextContent("KokoroSensor");
      expect(tabs[2]).toHaveTextContent("OpeLab (OPE職見Lab)");
      expect(tabs[3]).toHaveTextContent("MinDTain");
      expect(tabs[3]).toHaveTextContent("Health-Tech · 2025");
      expect(tabs[4]).toHaveTextContent("Stealth Dating App");
      expect(tabs[4]).toHaveTextContent("Russia · 2025");
      expect(tabs[5]).toHaveTextContent("Dopalearn");
      expect(tabs[5]).toHaveTextContent("Amsterdam · 2023–24");
      expect(tabs[6]).toHaveTextContent("Nifia");
      expect(tabs[6]).toHaveTextContent("In Progress");

      // Rail must NOT repeat verbose client labels or truncate ellipses
      expect(tablist.textContent).not.toContain("Fata Organa Solusi");

      // Sticky right detail panel
      const initialPanel = screen.getByRole("tabpanel");
      expect(initialPanel.className).toContain("lg:sticky");
      expect(initialPanel.className).toContain(
        "lg:top-[var(--sticky-rail-top,3rem)]"
      );
      expect(initialPanel.className).toContain("lg:self-start");

      // Iterate all 7 freelance tabs
      FREELANCE_PROJECTS.forEach((project, idx) => {
        const tab = tabs[idx];
        fireEvent.click(tab);
        expect(tab).toHaveAttribute("aria-selected", "true");
        expect(mobileCounter).toHaveTextContent(`${project.index} / 07`);

        const panel = screen.getByRole("tabpanel");
        expect(
          within(panel).getByRole("heading", { level: 3, name: project.name })
        ).toBeInTheDocument();

        if (project.url && project.ctaLabel) {
          const cta = within(panel).getByRole("link", {
            name: new RegExp(project.ctaLabel, "i"),
          });
          expect(cta).toHaveAttribute("href", project.url);
          expect(cta).toHaveAttribute("target", "_blank");
          expect(cta).toHaveAttribute("rel", "noopener noreferrer");
          expect(cta.className).toContain("min-h-[44px]");
        }

        if (project.shippedApp) {
          expect(
            within(panel).getByAltText(`${project.name} app icon`)
          ).toHaveAttribute("src", project.shippedApp.storeListing.iconPath);
          expect(
            within(panel).getByTestId("store-gallery-frame")
          ).toBeInTheDocument();
        } else if (project.visualPreview) {
          expect(
            within(panel).getByTestId("logo-plate").className
          ).toContain("bg-[var(--surface-logo-plate)]");
          const previewFrame = within(panel).getByTestId(
            "project-preview-frame"
          );
          expect(previewFrame.className).toContain("rounded-none");
          const previewImg = previewFrame.querySelector("img");
          expect(previewImg).toHaveAttribute(
            "src",
            project.visualPreview.imagePath
          );
          expect(previewImg?.className).toContain("rounded-[4px]");
        } else if (project.ongoingSpec) {
          expect(
            within(panel).getByTestId("detail-ongoing-badge")
          ).toHaveTextContent("ONGOING");
          const ongoingFrame = within(panel).getByTestId("ongoing-status-frame");
          expect(ongoingFrame).toHaveTextContent("IN ACTIVE DEVELOPMENT");
          // No duplicate ONGOING text or redundant 3 pillars inside card
          expect(ongoingFrame.textContent).not.toContain("STATUS: ONGOING");
          expect(ongoingFrame.textContent).not.toContain("Active Build");
        } else {
          expect(
            within(panel).getByTestId("logo-plate").className
          ).toContain("bg-[var(--surface-logo-plate)]");
        }

        expect(within(panel).getByText(project.roleSummary)).toBeInTheDocument();
        expect(
          within(panel).queryByTestId("role-contribution-card")
        ).not.toBeInTheDocument();
      });

      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);

      // Keyboard navigation: End -> Nifia, Home -> Kachimen
      fireEvent.keyDown(tabs[0], { key: "End" });
      expect(tabs[6]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[6]);

      fireEvent.keyDown(tabs[6], { key: "Home" });
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[0]);
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<FreelanceSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });

  describe("AppVisualFrame", () => {
    it("renders sharp 0px outer showcase well with sleek rounded-[22px] phone mockups and zero packageId clutter for all 5 apps", () => {
      for (const app of SHIPPED_APPS) {
        render(<AppVisualFrame app={app} />);
        const frame = screen.getByTestId("store-gallery-frame");
        expect(frame).toBeInTheDocument();
        expect(frame.className).toContain("rounded-none");
        expect(frame.className).toContain("bg-[var(--surface-showcase)]");

        const mockups = within(frame).getAllByTestId("store-phone-mockup");
        expect(mockups).toHaveLength(app.storeListing.screenshots.length);
        mockups.forEach((m) => {
          expect(m.className).toContain("rounded-[22px]");
        });

        const imgs = frame.querySelectorAll("img");
        expect(imgs).toHaveLength(app.storeListing.screenshots.length);
        app.storeListing.screenshots.forEach((src, i) => {
          expect(imgs[i]).toHaveAttribute("src", src);
        });

        expect(
          within(frame).queryByTestId("store-metadata-strip")
        ).not.toBeInTheDocument();
        expect(frame.textContent ?? "").not.toContain(
          app.storeListing.packageId
        );
        cleanup();
      }
    });
  });

  it("ensures formal experiences array stays cleanly typed and non-empty", () => {
    expect(FORMAL_EXPERIENCES).toHaveLength(2);
  });
});
