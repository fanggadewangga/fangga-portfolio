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
    it("renders Mistral 'Mistral lets you decide' sticky-nav + stacked zigzag cards layout with BRI QLola showcase and PT Otak Kanan architecture visual", () => {
      const { container } = render(<FormalWorkSection />);

      const section = container.querySelector("section#formal-work");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-primary)]");

      const eyebrow = screen.getByText("01 · WORK EXPERIENCE");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");

      const h2 = screen.getByRole("heading", {
        level: 2,
        name: /Formal work across enterprise banking & product teams\./i,
      });
      expect(h2).toBeInTheDocument();

      // Sticky left rounded navigation card
      const aside = container.querySelector("aside");
      expect(aside).toBeInTheDocument();
      expect(aside?.className).toContain("sticky");
      expect(aside?.className).toContain("top-[var(--sticky-rail-top,3rem)]");

      const nav = screen.getByRole("navigation", {
        name: /formal employment roles/i,
      });
      const briNavItem = screen.getByTestId("formal-nav-item-bri");
      const otakNavItem = screen.getByTestId("formal-nav-item-pt-otak-kanan");
      expect(within(nav).getAllByRole("link")).toHaveLength(2);
      expect(briNavItem).toHaveAttribute("data-active", "true");
      expect(otakNavItem).toHaveAttribute("data-active", "false");

      // Both stacked cards visible simultaneously on right with alternating lg:order-last on 2nd card
      const briCard = screen.getByTestId("formal-card-bri");
      const otakCard = screen.getByTestId("formal-card-pt-otak-kanan");
      expect(briCard).toBeInTheDocument();
      expect(otakCard).toBeInTheDocument();
      expect(otakCard.innerHTML).toContain("lg:order-last");

      // Card 1: BRI + QLola Mobile showcase + >= 48px Mistral swap button
      expect(
        within(briCard).getByRole("heading", {
          level: 3,
          name: "Bank Rakyat Indonesia (BRI)",
        })
      ).toBeInTheDocument();
      expect(within(briCard).getByText("CURRENT")).toBeInTheDocument();
      expect(within(briCard).getByText("QLola Mobile")).toBeInTheDocument();
      const appIcon = within(briCard).getByAltText("QLola Mobile app icon");
      expect(appIcon).toHaveAttribute("src", "/assets/store/qlola/icon.png");
      expect(
        within(briCard).getByTestId("store-gallery-frame")
      ).toBeInTheDocument();
      expect(
        within(briCard).getByText(FORMAL_EXPERIENCES[0].roleSummary)
      ).toBeInTheDocument();

      const storeLink = within(briCard).getByRole("link", {
        name: /Google Play/i,
      });
      expect(storeLink).toHaveAttribute(
        "href",
        "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token"
      );
      expect(storeLink.className).toContain("min-h-[48px]");

      // Card 2: PT Otak Kanan + Architectural visual panel + Website CTA
      expect(
        within(otakCard).getByRole("heading", {
          level: 3,
          name: "PT Otak Kanan",
        })
      ).toBeInTheDocument();
      expect(
        within(otakCard).getByTestId("formal-architecture-visual")
      ).toBeInTheDocument();
      expect(
        within(otakCard).getByText(FORMAL_EXPERIENCES[1].roleSummary)
      ).toBeInTheDocument();
      const websiteLink = within(otakCard).getByRole("link", {
        name: /Visit Website/i,
      });
      expect(websiteLink).toHaveAttribute("href", "https://otakkanan.co.id/");
      expect(websiteLink).toHaveAttribute("target", "_blank");
      expect(websiteLink).toHaveAttribute("rel", "noopener noreferrer");
      expect(websiteLink.className).toContain("min-h-[48px]");

      // Logo plates use semantic --surface-logo-plate token
      const plates = container.querySelectorAll("[data-testid='logo-plate']");
      expect(plates.length).toBeGreaterThanOrEqual(2);
      plates.forEach((plate) => {
        expect(plate.className).toContain("bg-[var(--surface-logo-plate)]");
      });

      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);
    });

    it("updates active sticky nav item on click and toggles the mobile accordion trigger cleanly", () => {
      render(<FormalWorkSection />);

      const mobileTrigger = screen.getByTestId("formal-mobile-trigger");
      expect(mobileTrigger).toHaveAttribute("aria-expanded", "false");
      expect(mobileTrigger).toHaveTextContent("Bank Rakyat Indonesia (BRI)");

      fireEvent.click(mobileTrigger);
      expect(mobileTrigger).toHaveAttribute("aria-expanded", "true");

      const otakNavItem = screen.getByTestId("formal-nav-item-pt-otak-kanan");
      fireEvent.click(otakNavItem);
      expect(otakNavItem).toHaveAttribute("data-active", "true");
      expect(screen.getByTestId("formal-nav-item-bri")).toHaveAttribute(
        "data-active",
        "false"
      );
      expect(mobileTrigger).toHaveAttribute("aria-expanded", "false");
      expect(mobileTrigger).toHaveTextContent("PT Otak Kanan");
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
