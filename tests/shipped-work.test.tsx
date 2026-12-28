import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { ShippedWorkSection } from "@/components/sections/ShippedWorkSection";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import { SHIPPED_APPS } from "@/data/portfolio";

describe("Shipped Apps Store Listing Showcase & AppVisualFrame", () => {
  afterEach(() => {
    cleanup();
  });

  describe("ShippedWorkSection", () => {
    it("renders section#work with concise header and all 5 apps in the selector rail with 01..05", () => {
      const { container } = render(<ShippedWorkSection />);

      const section = container.querySelector("section#work");
      expect(section).toBeInTheDocument();

      // Concise editorial header
      expect(screen.getByText("SHIPPED APPS")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          name: /Live on Google Play across ID & JP\./i,
        })
      ).toBeInTheDocument();

      // Selector rail contains all 5 apps with indices 01..05
      const tablist = screen.getByRole("tablist", {
        name: /shipped production apps/i,
      });
      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs).toHaveLength(5);

      SHIPPED_APPS.forEach((app, idx) => {
        expect(tabs[idx]).toHaveTextContent(app.index);
        expect(tabs[idx]).toHaveTextContent(app.name);
      });

      // Default active tab is 01 MuslimPath with Mistral orange tint
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[0].className).toContain("bg-[var(--surface-orange-tint)]");
      expect(tabs[1]).toHaveAttribute("aria-selected", "false");

      // Active detail panel shows icon, store gallery, MY ROLE, concise roleSummary, and 3 graphic contribution cards
      const panel = screen.getByRole("tabpanel");
      const muslimpath = SHIPPED_APPS[0];
      expect(
        within(panel).getByAltText(`${muslimpath.name} app icon`)
      ).toHaveAttribute("src", muslimpath.storeListing.iconPath);
      expect(
        within(panel).getByTestId("store-gallery-frame")
      ).toBeInTheDocument();
      expect(within(panel).getByText("MY ROLE")).toBeInTheDocument();
      expect(within(panel).getByText(muslimpath.roleSummary)).toBeInTheDocument();
      expect(
        within(panel).getAllByTestId("role-contribution-card")
      ).toHaveLength(3);

      // Zero dense informational highlight list or summary wall-of-text
      expect(
        within(panel).queryByText("TECHNICAL HIGHLIGHTS")
      ).not.toBeInTheDocument();
      expect(within(panel).queryByText(muslimpath.summary)).not.toBeInTheDocument();
    });

    it("switches across all 5 apps displaying verified Play Store CTA, icon, screenshots, and 3 graphic role contributions", () => {
      render(<ShippedWorkSection />);

      for (const app of SHIPPED_APPS) {
        const tab = screen.getByRole("tab", {
          name: new RegExp(app.index, "i"),
        });
        fireEvent.click(tab);
        expect(tab).toHaveAttribute("aria-selected", "true");

        const panel = screen.getByRole("tabpanel");

        // Official icon
        expect(
          within(panel).getByAltText(`${app.name} app icon`)
        ).toHaveAttribute("src", app.storeListing.iconPath);

        // Verified Google Play CTA link
        const storeLink = within(panel).getByRole("link", {
          name: /Google Play/i,
        });
        expect(storeLink).toHaveAttribute("href", app.storeListing.storeUrl);
        expect(storeLink).toHaveAttribute("target", "_blank");
        expect(storeLink).toHaveAttribute("rel", "noopener noreferrer");

        // Store gallery screenshots & package metadata
        const gallery = within(panel).getByTestId("store-gallery-frame");
        const imgs = gallery.querySelectorAll("img");
        expect(imgs).toHaveLength(app.storeListing.screenshots.length);
        app.storeListing.screenshots.forEach((src, i) => {
          expect(imgs[i]).toHaveAttribute("src", src);
        });
        expect(
          within(gallery).getByText(app.storeListing.packageId)
        ).toBeInTheDocument();
        expect(
          within(gallery).getByText(app.storeListing.publisher)
        ).toBeInTheDocument();

        // Concise role summary + 3 graphic contribution cards
        expect(within(panel).getByText(app.roleSummary)).toBeInTheDocument();
        const cards = within(panel).getAllByTestId("role-contribution-card");
        expect(cards).toHaveLength(3);
        app.roleContributions.forEach((contrib, i) => {
          expect(within(cards[i]).getByText(contrib.title)).toBeInTheDocument();
          expect(within(cards[i]).getByText(contrib.tag)).toBeInTheDocument();
        });
      }
    });

    it("supports WAI-ARIA roving tabindex and Arrow/Home/End keyboard navigation with full-height aside border", () => {
      const { container } = render(<ShippedWorkSection />);

      const aside = container.querySelector("aside");
      expect(aside?.className).not.toContain("lg:self-start");
      const tablist = screen.getByRole("tablist", {
        name: /shipped production apps/i,
      });
      expect(tablist.className).toContain("lg:sticky");
      expect(tablist.className).toContain("lg:top-12");

      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs[0]).toHaveAttribute("tabindex", "0");
      expect(tabs[1]).toHaveAttribute("tabindex", "-1");

      // ArrowDown moves to 02 Kachimen
      fireEvent.keyDown(tabs[0], { key: "ArrowDown" });
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(tabs[1]).toHaveAttribute("tabindex", "0");
      expect(document.activeElement).toBe(tabs[1]);

      // End jumps to 05 QLola Mobile
      fireEvent.keyDown(tabs[1], { key: "End" });
      expect(tabs[4]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[4]);

      // Home jumps back to 01 MuslimPath
      fireEvent.keyDown(tabs[4], { key: "Home" });
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[0]);

      // ArrowUp wraps to last tab (05 QLola Mobile)
      fireEvent.keyDown(tabs[0], { key: "ArrowUp" });
      expect(tabs[4]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[4]);
    });

    it("never uses Tailwind v3 invalid /opacity modifiers on CSS variable backgrounds", () => {
      const { container } = render(<ShippedWorkSection />);
      expect(container.innerHTML).not.toMatch(/bg-\[var\([^\]]+\)\]\//);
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
        expect(within(strip).getByText(app.storeListing.packageId)).toBeInTheDocument();
        expect(within(strip).getByText(app.storeListing.publisher)).toBeInTheDocument();
        cleanup();
      }
    });
  });
});
