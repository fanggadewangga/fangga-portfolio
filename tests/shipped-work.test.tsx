import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { ShippedWorkSection } from "@/components/sections/ShippedWorkSection";
import { AppVisualFrame } from "@/components/sections/AppVisualFrame";
import { SHIPPED_APPS } from "@/data/portfolio";

describe("Task 4: Sticky-Rail Shipped Apps Showcase & AppVisualFrame", () => {
  afterEach(() => {
    cleanup();
  });

  describe("ShippedWorkSection", () => {
    it("renders section#work with editorial header and all 5 apps in the selector rail with 01..05", () => {
      const { container } = render(<ShippedWorkSection />);

      const section = container.querySelector("section#work");
      expect(section).toBeInTheDocument();

      // Editorial header
      expect(screen.getByText("SHIPPED PRODUCTION APPS")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          name: /Production apps shipped across Indonesia & Japan\./i,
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

      // Default active tab is 01 MuslimPath
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[1]).toHaveAttribute("aria-selected", "false");

      // Active detail panel shows MuslimPath details and device frame
      const panel = screen.getByRole("tabpanel");
      expect(within(panel).getByText(SHIPPED_APPS[0].summary)).toBeInTheDocument();
      expect(within(panel).getByTestId("device-frame")).toBeInTheDocument();
      expect(
        within(panel).queryByTestId("schematic-frame")
      ).not.toBeInTheDocument();
    });

    it("switches to OpeLab (OPE職見Lab) and renders NDA-safe schematic-frame with zero <img> tags", () => {
      render(<ShippedWorkSection />);

      const opeLabApp = SHIPPED_APPS.find((a) => a.id === "opelab")!;
      const opeLabTab = screen.getByRole("tab", {
        name: /OpeLab \(OPE職見Lab\)/i,
      });

      fireEvent.click(opeLabTab);

      expect(opeLabTab).toHaveAttribute("aria-selected", "true");

      const panel = screen.getByRole("tabpanel");
      expect(within(panel).getByText(opeLabApp.summary)).toBeInTheDocument();

      const schematic = within(panel).getByTestId("schematic-frame");
      expect(schematic).toBeInTheDocument();
      expect(within(panel).queryByTestId("device-frame")).not.toBeInTheDocument();

      // Zero <img> elements inside schematic frame (NDA-safe & zero broken images)
      expect(schematic.querySelectorAll("img")).toHaveLength(0);

      // Verifies schematic modules, dataFlow, constraints, and NDA badge
      expect(
        within(schematic).getByText(
          /RESTRICTED ENTERPRISE APP · ARCHITECTURE OVERVIEW/i
        )
      ).toBeInTheDocument();
      for (const mod of opeLabApp.schematicSpec!.modules) {
        expect(within(schematic).getByText(mod.name)).toBeInTheDocument();
      }
      for (const step of opeLabApp.schematicSpec!.dataFlow) {
        expect(within(schematic).getByText(step)).toBeInTheDocument();
      }
      for (const constraint of opeLabApp.schematicSpec!.constraints) {
        expect(within(schematic).getByText(constraint)).toBeInTheDocument();
      }
      if (opeLabApp.ndaNote) {
        expect(within(panel).getByText(opeLabApp.ndaNote)).toBeInTheDocument();
      }
    });

    it("renders external links with visible labels, target=_blank, and rel=noopener noreferrer", () => {
      render(<ShippedWorkSection />);

      const appsWithLinks = SHIPPED_APPS.filter((a) => a.links.length > 0);
      expect(appsWithLinks.length).toBeGreaterThanOrEqual(3);

      for (const app of appsWithLinks) {
        const tab = screen.getByRole("tab", {
          name: new RegExp(app.index, "i"),
        });
        fireEvent.click(tab);

        const panel = screen.getByRole("tabpanel");
        for (const extLink of app.links) {
          const anchor = within(panel).getByRole("link", {
            name: new RegExp(extLink.label, "i"),
          });
          expect(anchor).toHaveAttribute("href", extLink.url);
          expect(anchor).toHaveAttribute("target", "_blank");
          expect(anchor).toHaveAttribute("rel", "noopener noreferrer");
        }
      }
    });

    it("supports switching across all 5 apps including KokoroSensor and QLola Mobile", () => {
      render(<ShippedWorkSection />);

      const kokoro = SHIPPED_APPS.find((a) => a.id === "kokorosensor")!;
      fireEvent.click(screen.getByRole("tab", { name: /KokoroSensor/i }));
      const kokoroPanel = screen.getByRole("tabpanel");
      expect(within(kokoroPanel).getByText(kokoro.summary)).toBeInTheDocument();
      expect(within(kokoroPanel).getByTestId("device-frame")).toBeInTheDocument();

      const qlola = SHIPPED_APPS.find((a) => a.id === "qlola")!;
      fireEvent.click(screen.getByRole("tab", { name: /QLola Mobile/i }));
      const qlolaPanel = screen.getByRole("tabpanel");
      expect(within(qlolaPanel).getByText(qlola.summary)).toBeInTheDocument();
      expect(within(qlolaPanel).getByTestId("device-frame")).toBeInTheDocument();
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
    it("renders tailored vector/UI device previews with zero <img> tags and zero legacy violet hexes", () => {
      const deviceApps = SHIPPED_APPS.filter((a) => a.visualMode === "device");
      expect(deviceApps).toHaveLength(4);

      for (const app of deviceApps) {
        const { container } = render(<AppVisualFrame app={app} />);
        const frame = screen.getByTestId("device-frame");
        expect(frame).toBeInTheDocument();
        expect(container.querySelectorAll("img")).toHaveLength(0);
        expect(container.innerHTML).not.toContain("#181324");
        expect(container.innerHTML).not.toContain("#2f2645");
        expect(container.innerHTML).not.toContain("#100d18");
        expect(container.innerHTML).not.toContain("#272038");
        expect(
          within(frame).getByText(app.deviceSpec!.screenTitle)
        ).toBeInTheDocument();
        expect(
          within(frame).getByText(app.deviceSpec!.statusBadge)
        ).toBeInTheDocument();
        cleanup();
      }
    });

    it("renders NDA-safe architectural schematic for schematic-mode apps", () => {
      const schematicApp = SHIPPED_APPS.find(
        (a) => a.visualMode === "schematic"
      )!;
      const { container } = render(<AppVisualFrame app={schematicApp} />);
      const frame = screen.getByTestId("schematic-frame");
      expect(frame).toBeInTheDocument();
      expect(container.querySelectorAll("img")).toHaveLength(0);
      expect(
        within(frame).getByText(schematicApp.schematicSpec!.architectureTitle)
      ).toBeInTheDocument();
    });
  });
});
