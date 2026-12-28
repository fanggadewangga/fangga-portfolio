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
    it("renders section#formal-work with xl:border-x rail, synced sticky offset, BRI active by default, QLola Mobile showcase, and stacked contribution cards", () => {
      const { container } = render(<FormalWorkSection />);

      const section = container.querySelector("section#formal-work");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-primary)]");
      expect(container.innerHTML).toContain("xl:border-x");

      expect(screen.getByText("01 · FORMAL EMPLOYMENT")).toBeInTheDocument();
      const h2 = screen.getByRole("heading", {
        name: /Full-time enterprise mobile engineering\./i,
      });
      expect(h2.className).toContain("text-[30px]");
      expect(h2.className).toContain("md:text-[44px]");

      const aside = container.querySelector("aside");
      expect(aside?.className).not.toContain("lg:self-start");
      const tablist = screen.getByRole("tablist", {
        name: /formal employment roles/i,
      });
      expect(tablist.className).toContain("lg:sticky");
      expect(tablist.className).toContain("lg:top-[var(--sticky-rail-top,3rem)]");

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

      // Accessible --ink-accent small label
      expect(
        within(panel).getByText("MY CONTRIBUTION").className
      ).toContain("text-[var(--ink-accent)]");

      // Stacked vertical contribution cards (zero truncation at 1024px)
      const cards = within(panel).getAllByTestId("role-contribution-card");
      expect(cards).toHaveLength(3);
      cards.forEach((card) => {
        expect(card.className).toContain("flex-col");
        expect(card.innerHTML).not.toContain("truncate");
      });
      expect(within(panel).getByText("TOTP & Approval")).toBeInTheDocument();
      expect(within(panel).getByText("Multi-Platform")).toBeInTheDocument();
      expect(within(panel).getByText("Dual-Store Releases")).toBeInTheDocument();

      // Logo plates use semantic --surface-logo-plate token
      const plates = container.querySelectorAll("[data-testid='logo-plate']");
      expect(plates.length).toBeGreaterThanOrEqual(3);
      plates.forEach((plate) => {
        expect(plate.className).toContain("bg-[var(--surface-logo-plate)]");
      });

      // Strict 11px monospace floor (zero 9px/10px micro-text)
      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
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
    it("renders section#freelance on sand surface with xl:border-x, 7 active-first client projects, semantic logo plates & bordered dark chips", () => {
      const { container } = render(<FreelanceSection />);

      const section = container.querySelector("section#freelance");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-sand)]");
      expect(container.innerHTML).toContain("xl:border-x");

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
      expect(tablist.className).toContain("lg:top-[var(--sticky-rail-top,3rem)]");
      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs).toHaveLength(7);
      expect(tabs[0]).toHaveTextContent("Nifia");
      expect(tabs[0]).toHaveTextContent("ONGOING");
      expect(tabs[1]).toHaveTextContent("MinDTain");
      expect(tabs[2]).toHaveTextContent("Kachimen (KCM)");
      expect(tabs[3]).toHaveTextContent("KokoroSensor");
      expect(tabs[4]).toHaveTextContent("OpeLab (OPE職見Lab)");
      expect(tabs[5]).toHaveTextContent("Stealth Dating App");
      expect(tabs[6]).toHaveTextContent("Dopalearn");

      // Iterate all 7 freelance tabs and verify Nifia, MinDTain, Play Store apps & client engagements
      FREELANCE_PROJECTS.forEach((project, idx) => {
        const tab = tabs[idx];
        fireEvent.click(tab);
        expect(tab).toHaveAttribute("aria-selected", "true");

        const panel = screen.getByRole("tabpanel");
        expect(panel.className).toContain("bg-[var(--surface-primary)]");
        expect(within(panel).getByText("MY ROLE").className).toContain(
          "text-[var(--ink-accent)]"
        );

        if (project.url && project.ctaLabel) {
          const cta = within(panel).getByRole("link", {
            name: new RegExp(project.ctaLabel, "i"),
          });
          expect(cta).toHaveAttribute("href", project.url);
          expect(cta).toHaveAttribute("target", "_blank");
          expect(cta).toHaveAttribute("rel", "noopener noreferrer");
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
          if (project.statusBadge) {
            const chip = within(panel).getByText(project.statusBadge);
            expect(chip.className).toContain("border-[var(--border-invert)]");
          }
          const previewFrame = within(panel).getByTestId(
            "project-preview-frame"
          );
          expect(previewFrame.querySelector("img")).toHaveAttribute(
            "src",
            project.visualPreview.imagePath
          );
          expect(
            within(panel).getByTestId("project-preview-metadata")
          ).toHaveTextContent(project.visualPreview.metadataLeft);
        } else if (project.ongoingSpec) {
          expect(
            within(panel).getByTestId("detail-ongoing-badge")
          ).toHaveTextContent("ONGOING");
          expect(
            within(panel).getByTestId("ongoing-status-frame")
          ).toHaveTextContent("IN ACTIVE DEVELOPMENT");
        } else {
          expect(
            within(panel).getByTestId("logo-plate").className
          ).toContain("bg-[var(--surface-logo-plate)]");
        }

        expect(within(panel).getByText(project.roleSummary)).toBeInTheDocument();
        expect(
          within(panel).getAllByTestId("role-contribution-card")
        ).toHaveLength(3);
      });

      // Strict 11px floor
      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);

      // Keyboard navigation: End -> Dopalearn (with Google Play Billing), Home -> Nifia
      fireEvent.keyDown(tabs[0], { key: "End" });
      expect(tabs[6]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[6]);
      const contributionsGrid = within(screen.getByRole("tabpanel")).getByTestId(
        "role-contributions-grid"
      );
      expect(
        within(contributionsGrid).getByText("Google Play Billing")
      ).toBeInTheDocument();
      expect(within(contributionsGrid).getByText("IAP & Subs")).toBeInTheDocument();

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
