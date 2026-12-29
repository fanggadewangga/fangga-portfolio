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
    it("renders Mistral sticky-nav + 5 stacked zigzag formal roles including Fata Organa Solusi multi-app Play Store switcher", () => {
      const { container } = render(<FormalWorkSection />);

      const section = container.querySelector("section#formal-work");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-primary)]");

      const eyebrow = screen.getByText("01 · FORMAL EMPLOYMENT");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");

      const h2 = screen.getByRole("heading", {
        level: 2,
        name: /Full-time, part-time & remote engineering roles\./i,
      });
      expect(h2).toBeInTheDocument();

      // Sticky left rounded navigation card with all 5 formal employers
      const aside = container.querySelector("aside");
      expect(aside).toBeInTheDocument();
      expect(aside?.className).toContain("sticky");
      expect(aside?.className).toContain("top-[var(--sticky-rail-top,3rem)]");

      const nav = screen.getByRole("navigation", {
        name: /formal employment roles/i,
      });
      expect(within(nav).getAllByRole("link")).toHaveLength(5);
      expect(screen.getByTestId("formal-nav-item-bri")).toHaveAttribute(
        "data-active",
        "true"
      );
      expect(
        screen.getByTestId("formal-nav-item-fata-organa-solusi")
      ).toHaveAttribute("data-active", "false");

      // All 5 stacked cards visible simultaneously with alternating zigzag xl:order-last
      const briCard = screen.getByTestId("formal-card-bri");
      const fosCard = screen.getByTestId("formal-card-fata-organa-solusi");
      const stealthCard = screen.getByTestId("formal-card-stealth");
      const otakCard = screen.getByTestId("formal-card-pt-otak-kanan");
      const lbbCard = screen.getByTestId("formal-card-little-brain-boosters");
      expect(fosCard.innerHTML).toContain("xl:order-last");
      expect(otakCard.innerHTML).toContain("xl:order-last");

      // Card 1: BRI + QLola Mobile showcase
      expect(
        within(briCard).getByRole("heading", {
          level: 3,
          name: "Bank Rakyat Indonesia (BRI)",
        })
      ).toBeInTheDocument();
      expect(within(briCard).getByText("CURRENT")).toBeInTheDocument();
      expect(within(briCard).getByText("QLola Mobile")).toBeInTheDocument();
      expect(
        within(briCard).getByTestId("store-gallery-frame")
      ).toBeInTheDocument();

      // Card 2: Fata Organa Solusi (Part-Time · Remote) switches cleanly between Kachimen, KokoroSensor & OpeLab
      expect(
        within(fosCard).getByRole("heading", {
          level: 3,
          name: "Fata Organa Solusi",
        })
      ).toBeInTheDocument();
      expect(within(fosCard).getByText("Part-Time · Remote")).toBeInTheDocument();
      const kcmBtn = within(fosCard).getByTestId("formal-app-tab-kachimen");
      const kokoroBtn = within(fosCard).getByTestId(
        "formal-app-tab-kokorosensor"
      );
      const opelabBtn = within(fosCard).getByTestId("formal-app-tab-opelab");
      expect(kcmBtn).toHaveAttribute("aria-pressed", "true");
      fireEvent.click(kokoroBtn);
      expect(kokoroBtn).toHaveAttribute("aria-pressed", "true");
      expect(
        within(fosCard).getByAltText("KokoroSensor app icon")
      ).toHaveAttribute("src", "/assets/store/kokorosensor/icon.png");
      fireEvent.click(opelabBtn);
      expect(opelabBtn).toHaveAttribute("aria-pressed", "true");
      expect(
        within(fosCard).getByRole("link", { name: /OpeLab.*on Play/i })
      ).toHaveAttribute(
        "href",
        "https://play.google.com/store/apps/details?id=jp.co.cac.ope_shokken_lab"
      );

      // Cards 3, 4, 5: Stealth, PT Otak Kanan, Little Brain Boosters architectural visuals
      expect(
        within(stealthCard).getByTestId("formal-architecture-visual")
      ).toBeInTheDocument();
      expect(
        within(otakCard).getByTestId("formal-architecture-visual")
      ).toBeInTheDocument();
      expect(
        within(lbbCard).getByTestId("formal-architecture-visual")
      ).toBeInTheDocument();
      expect(
        within(lbbCard).getByRole("link", { name: /Visit Dopalearn/i })
      ).toHaveAttribute("href", "https://www.dopalearn.com/");

      // Logo plates use semantic --surface-logo-plate token
      const plates = container.querySelectorAll("[data-testid='logo-plate']");
      expect(plates).toHaveLength(5);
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

      const fosNavItem = screen.getByTestId(
        "formal-nav-item-fata-organa-solusi"
      );
      fireEvent.click(fosNavItem);
      expect(fosNavItem).toHaveAttribute("data-active", "true");
      expect(screen.getByTestId("formal-nav-item-bri")).toHaveAttribute(
        "data-active",
        "false"
      );
      expect(mobileTrigger).toHaveAttribute("aria-expanded", "false");
      expect(mobileTrigger).toHaveTextContent("Fata Organa Solusi");
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<FormalWorkSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });

  describe("FreelanceSection (#freelance — Techie Labs Client Projects)", () => {
    it("renders all 5 Techie Labs client projects (MinDTain default, Favorite Gadget, Bananalyze, E-Wak, Nifia last) cleanly", () => {
      const { container } = render(<FreelanceSection />);

      const section = container.querySelector("section#freelance");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-sand)]");
      expect(container.innerHTML).toContain("xl:border-x");

      const eyebrow = screen.getByText("02 · CLIENT PROJECTS · TECHIE LABS");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");

      // Mobile counter strip (< lg)
      const mobileCounter = screen.getByTestId("freelance-mobile-counter");
      expect(mobileCounter.className).toContain("lg:hidden");
      expect(mobileCounter).toHaveTextContent("01 / 05");

      const tablist = screen.getByRole("tablist", {
        name: /techie labs client projects/i,
      });
      expect(tablist.className).toContain("lg:sticky");
      expect(tablist.className).toContain("lg:top-[var(--sticky-rail-top,3rem)]");

      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs).toHaveLength(5);
      expect(tabs[0]).toHaveTextContent("MinDTain");
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[1]).toHaveTextContent("Favorite Gadget");
      expect(tabs[2]).toHaveTextContent("Bananalyze");
      expect(tabs[3]).toHaveTextContent("E-Wak");
      expect(tabs[4]).toHaveTextContent("Nifia");
      expect(tabs[4]).toHaveTextContent("Health-Tech AI · Ongoing");

      // Iterate all 5 Techie Labs client project tabs
      FREELANCE_PROJECTS.forEach((project, idx) => {
        const tab = tabs[idx];
        fireEvent.click(tab);
        expect(tab).toHaveAttribute("aria-selected", "true");
        expect(mobileCounter).toHaveTextContent(`${project.index} / 05`);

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

        if (project.visualPreview) {
          const previewFrame = within(panel).getByTestId(
            "project-preview-frame"
          );
          expect(previewFrame.className).toContain("rounded-none");
          const previewImg = previewFrame.querySelector("img");
          expect(previewImg).toHaveAttribute(
            "src",
            project.visualPreview.imagePath
          );

          // Test multi-screen switcher on MinDTain and Nifia
          if (project.visualPreview.screens && project.visualPreview.screens.length > 1) {
            const secondScreen = project.visualPreview.screens[1];
            const screenTab = within(previewFrame).getByTestId(
              `preview-screen-tab-${secondScreen.id}`
            );
            fireEvent.click(screenTab);
            expect(screenTab).toHaveAttribute("aria-pressed", "true");
            expect(previewFrame.querySelector("img")).toHaveAttribute(
              "src",
              secondScreen.imagePath
            );
          }
        }

        expect(within(panel).getByText(project.roleSummary)).toBeInTheDocument();
        expect(
          within(panel).queryByTestId("role-contribution-card")
        ).not.toBeInTheDocument();
      });

      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);

      // Keyboard navigation: End -> Nifia, Home -> MinDTain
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

  it("ensures formal experiences array holds all 5 formal roles", () => {
    expect(FORMAL_EXPERIENCES).toHaveLength(5);
  });
});
