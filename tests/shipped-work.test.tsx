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
    it("renders section#formal-work with BRI active by default, QLola Mobile Play Store showcase, and PT Otak Kanan", () => {
      const { container } = render(<FormalWorkSection />);

      const section = container.querySelector("section#formal-work");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-primary)]");

      expect(screen.getByText("01 · FORMAL EMPLOYMENT")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          name: /Full-time enterprise mobile engineering\./i,
        })
      ).toBeInTheDocument();

      const aside = container.querySelector("aside");
      expect(aside?.className).not.toContain("lg:self-start");
      const tablist = screen.getByRole("tablist", {
        name: /formal employment roles/i,
      });
      expect(tablist.className).toContain("lg:sticky");
      expect(tablist.className).toContain("lg:top-12");

      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs).toHaveLength(2);
      expect(tabs[0]).toHaveTextContent("Bank Rakyat Indonesia (BRI)");
      expect(tabs[1]).toHaveTextContent("PT Otak Kanan");

      // BRI is active by default with orange tint & CURRENT badge
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[0].className).toContain("bg-[var(--surface-orange-tint)]");

      const panel = screen.getByRole("tabpanel");
      expect(within(panel).getByText("CURRENT")).toBeInTheDocument();
      expect(within(panel).getByText("QLola Mobile")).toBeInTheDocument();
      expect(
        within(panel).getByAltText("QLola Mobile app icon")
      ).toHaveAttribute("src", "/assets/store/qlola/icon.png");

      const storeLink = within(panel).getByRole("link", {
        name: /Google Play/i,
      });
      expect(storeLink).toHaveAttribute(
        "href",
        "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token"
      );
      expect(
        within(panel).getByTestId("store-gallery-frame")
      ).toBeInTheDocument();
      expect(
        within(panel).getAllByTestId("role-contribution-card")
      ).toHaveLength(3);
      expect(within(panel).getByText("TOTP & Approval")).toBeInTheDocument();
      expect(within(panel).getByText("Multi-Platform")).toBeInTheDocument();
      expect(within(panel).getByText("Dual-Store Releases")).toBeInTheDocument();

      // Logo plates use fixed #fafaf4 light background
      const plates = container.querySelectorAll("[data-testid='logo-plate']");
      expect(plates.length).toBeGreaterThanOrEqual(3);
      plates.forEach((plate) => {
        expect(plate.className).toContain("bg-[#fafaf4]");
      });
    });

    it("switches to PT Otak Kanan with explicit website CTA and 3 graphic contribution cards, supporting WAI-ARIA keyboard nav", () => {
      render(<FormalWorkSection />);

      const tablist = screen.getByRole("tablist", {
        name: /formal employment roles/i,
      });
      const tabs = within(tablist).getAllByRole("tab");

      fireEvent.keyDown(tabs[0], { key: "ArrowDown" });
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[1]);

      const panel = screen.getByRole("tabpanel");
      expect(within(panel).getByText("PT Otak Kanan")).toBeInTheDocument();
      const websiteLink = within(panel).getByRole("link", {
        name: /Visit Website/i,
      });
      expect(websiteLink).toHaveAttribute("href", "https://otakkanan.co.id/");
      expect(websiteLink).toHaveAttribute("target", "_blank");
      expect(websiteLink).toHaveAttribute("rel", "noopener noreferrer");

      expect(
        within(panel).getAllByTestId("role-contribution-card")
      ).toHaveLength(3);
      expect(within(panel).getByText("Flutter & Kotlin Apps")).toBeInTheDocument();
      expect(within(panel).getByText("WorkManager & Push")).toBeInTheDocument();
      expect(
        within(panel).getByText("Deep Linking & Firebase")
      ).toBeInTheDocument();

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
    it("renders section#freelance on sand surface with 5 newest-first client projects and switches across all 5 cleanly", () => {
      const { container } = render(<FreelanceSection />);

      const section = container.querySelector("section#freelance");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-sand)]");

      expect(
        screen.getByText("02 · FREELANCE & CLIENT PROJECTS")
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          name: /Production delivery for international teams\./i,
        })
      ).toBeInTheDocument();

      const tablist = screen.getByRole("tablist", {
        name: /freelance and international client projects/i,
      });
      expect(tablist.className).toContain("lg:sticky");
      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs).toHaveLength(5);
      expect(tabs[0]).toHaveTextContent("Kachimen (KCM)");
      expect(tabs[1]).toHaveTextContent("KokoroSensor");
      expect(tabs[2]).toHaveTextContent("OpeLab (OPE職見Lab)");
      expect(tabs[3]).toHaveTextContent("Stealth Dating App");
      expect(tabs[4]).toHaveTextContent("Dopalearn");

      // Iterate all 5 freelance tabs and verify Play Store apps vs client engagements
      FREELANCE_PROJECTS.forEach((project, idx) => {
        const tab = tabs[idx];
        fireEvent.click(tab);
        expect(tab).toHaveAttribute("aria-selected", "true");

        const panel = screen.getByRole("tabpanel");
        expect(panel.className).toContain("bg-[var(--surface-primary)]");

        const cta = within(panel).getByRole("link", {
          name: new RegExp(project.ctaLabel, "i"),
        });
        expect(cta).toHaveAttribute("href", project.url);
        expect(cta).toHaveAttribute("target", "_blank");
        expect(cta).toHaveAttribute("rel", "noopener noreferrer");

        if (project.shippedApp) {
          expect(
            within(panel).getByAltText(`${project.name} app icon`)
          ).toHaveAttribute("src", project.shippedApp.storeListing.iconPath);
          expect(
            within(panel).getByTestId("store-gallery-frame")
          ).toBeInTheDocument();
        } else {
          expect(
            within(panel).getByTestId("logo-plate").className
          ).toContain("bg-[#fafaf4]");
        }

        expect(within(panel).getByText(project.roleSummary)).toBeInTheDocument();
        expect(
          within(panel).getAllByTestId("role-contribution-card")
        ).toHaveLength(3);
      });

      // Keyboard navigation: End -> Dopalearn, Home -> Kachimen
      fireEvent.keyDown(tabs[0], { key: "End" });
      expect(tabs[4]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[4]);

      fireEvent.keyDown(tabs[4], { key: "Home" });
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[0]);
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<FreelanceSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });

  describe("AppVisualFrame", () => {
    it("renders real Play Store screenshots and metadata strip inside sharp 0px Mistral frame for all 5 apps", () => {
      for (const app of SHIPPED_APPS) {
        render(<AppVisualFrame app={app} />);
        const frame = screen.getByTestId("store-gallery-frame");
        expect(frame).toBeInTheDocument();
        expect(frame.className).toContain("rounded-none");
        expect(frame.className).toContain("bg-[var(--surface-showcase)]");

        const imgs = frame.querySelectorAll("img");
        expect(imgs).toHaveLength(app.storeListing.screenshots.length);
        app.storeListing.screenshots.forEach((src, i) => {
          expect(imgs[i]).toHaveAttribute("src", src);
        });

        const strip = within(frame).getByTestId("store-metadata-strip");
        expect(
          within(strip).getByText(app.storeListing.packageId)
        ).toBeInTheDocument();
        expect(
          within(strip).getByText(app.storeListing.publisher)
        ).toBeInTheDocument();
        cleanup();
      }
    });
  });

  it("ensures formal experiences array stays cleanly typed and non-empty", () => {
    expect(FORMAL_EXPERIENCES).toHaveLength(2);
  });
});
