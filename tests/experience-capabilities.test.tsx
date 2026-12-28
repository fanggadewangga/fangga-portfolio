import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { AboutEditorialSection } from "@/components/sections/AboutEditorialSection";
import {
  CAPABILITY_GROUPS,
  EXPERIENCES,
  RESUME_DRIVE_URL,
  RESUME_URL,
} from "@/data/portfolio";

describe("Task 5: Tabbed Work Experience, Capabilities Matrix & About Editorial Band", () => {
  afterEach(() => {
    cleanup();
  });

  describe("ExperienceSection", () => {
    it("renders section#experience with editorial header and all 5 experiences newest-first (BRI first, Fata Organa Solusi second)", () => {
      const { container } = render(<ExperienceSection />);

      const section = container.querySelector("section#experience");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-sand)]");

      expect(screen.getByText("WORK EXPERIENCE")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          name: /Production engineering across enterprise banking & international teams\./i,
        })
      ).toBeInTheDocument();

      const tablist = screen.getByRole("tablist", {
        name: /work experience/i,
      });
      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs).toHaveLength(5);

      // Strictly newest-first order
      expect(tabs[0]).toHaveTextContent("Bank Rakyat Indonesia");
      expect(tabs[1]).toHaveTextContent("Fata Organa Solusi");
      expect(tabs[2]).toHaveTextContent("Stealth");
      expect(tabs[3]).toHaveTextContent("PT Otak Kanan");
      expect(tabs[4]).toHaveTextContent("Little Brain Boosters");

      // Tabs must be buttons, never hidden full-card <a> wrappers
      for (const tab of tabs) {
        expect(tab.tagName).toBe("BUTTON");
        expect(tab.querySelector("a")).toBeNull();
      }

      // Default active tab is BRI with warm Mistral orange tint & elevated primary detail card
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[0].className).toContain("bg-[var(--surface-orange-tint)]");
      const panel = screen.getByRole("tabpanel");
      expect(panel.className).toContain("bg-[var(--surface-primary)]");
      expect(within(panel).getByText(EXPERIENCES[0].summary)).toBeInTheDocument();
    });

    it("renders high-contrast fixed light logo plates (bg-[#fafaf4]) in both rail and detail panel", () => {
      const { container } = render(<ExperienceSection />);

      const logoPlates = container.querySelectorAll("[data-testid='logo-plate']");
      // 5 in rail + 1 in active detail panel
      expect(logoPlates.length).toBeGreaterThanOrEqual(6);

      logoPlates.forEach((plate) => {
        expect(plate.className).toContain("bg-[#fafaf4]");
        expect(plate.querySelector("img")).not.toBeNull();
      });
    });

    it("switches to Fata Organa Solusi and displays Kachimen, KokoroSensor, OpeLab chips and explicit external link CTA", () => {
      render(<ExperienceSection />);

      const fos = EXPERIENCES.find((e) => e.id === "fata-organa-solusi")!;
      const fosTab = screen.getByRole("tab", {
        name: /Fata Organa Solusi/i,
      });

      fireEvent.click(fosTab);

      expect(fosTab).toHaveAttribute("aria-selected", "true");

      const panel = screen.getByRole("tabpanel");
      expect(within(panel).getByText(fos.summary)).toBeInTheDocument();

      // Shipped Apps chips
      expect(within(panel).getByText("Kachimen (KCM)")).toBeInTheDocument();
      expect(within(panel).getByText("KokoroSensor")).toBeInTheDocument();
      expect(within(panel).getByText("OpeLab (OPE職見Lab)")).toBeInTheDocument();

      // Explicit external link CTA
      const externalLink = within(panel).getByRole("link");
      expect(externalLink).toHaveAttribute("href", fos.url);
      expect(externalLink).toHaveAttribute("target", "_blank");
      expect(externalLink).toHaveAttribute("rel", "noopener noreferrer");

      // Impact highlights & tech stack
      for (const highlight of fos.highlights) {
        expect(within(panel).getByText(highlight)).toBeInTheDocument();
      }
      for (const tech of fos.stack) {
        expect(within(panel).getByText(tech)).toBeInTheDocument();
      }
    });

    it("supports WAI-ARIA roving tabindex and Arrow/Home/End keyboard navigation", () => {
      render(<ExperienceSection />);

      const tablist = screen.getByRole("tablist", { name: /work experience/i });
      expect(tablist.className).toContain("lg:sticky");
      expect(tablist.className).toContain("lg:top-12");

      const tabs = within(tablist).getAllByRole("tab");
      expect(tabs[0]).toHaveAttribute("tabindex", "0");
      expect(tabs[1]).toHaveAttribute("tabindex", "-1");

      fireEvent.keyDown(tabs[0], { key: "ArrowDown" });
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(tabs[1]).toHaveAttribute("tabindex", "0");
      expect(document.activeElement).toBe(tabs[1]);

      fireEvent.keyDown(tabs[1], { key: "End" });
      expect(tabs[4]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[4]);

      fireEvent.keyDown(tabs[4], { key: "Home" });
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(document.activeElement).toBe(tabs[0]);
    });

    it("never uses Tailwind v3 invalid /opacity modifiers on CSS variable backgrounds", () => {
      const { container } = render(<ExperienceSection />);
      expect(container.innerHTML).not.toMatch(/bg-\[var\([^\]]+\)\]\//);
    });
  });

  describe("CapabilitiesSection", () => {
    it("renders section#capabilities with 3 equal columns matching CAPABILITY_GROUPS", () => {
      const { container } = render(<CapabilitiesSection />);

      const section = container.querySelector("section#capabilities");
      expect(section).toBeInTheDocument();

      expect(screen.getByText("ENGINEERING CAPABILITIES")).toBeInTheDocument();

      const grid = container.querySelector("[data-testid='capabilities-grid']");
      expect(grid).toBeInTheDocument();
      expect(grid?.className).toContain("md:grid-cols-3");

      const columns = container.querySelectorAll(
        "[data-testid='capability-column']"
      );
      expect(columns).toHaveLength(3);

      CAPABILITY_GROUPS.forEach((group, idx) => {
        const col = columns[idx] as HTMLElement;
        expect(within(col).getByText(group.index)).toBeInTheDocument();
        expect(within(col).getByText(group.title)).toBeInTheDocument();
        expect(within(col).getByText(group.description)).toBeInTheDocument();

        for (const item of group.items) {
          expect(within(col).getByText(item)).toBeInTheDocument();
        }
      });
    });

    it("never uses Tailwind v3 invalid /opacity modifiers on CSS variable backgrounds", () => {
      const { container } = render(<CapabilitiesSection />);
      expect(container.innerHTML).not.toMatch(/bg-\[var\([^\]]+\)\]\//);
    });
  });

  describe("AboutEditorialSection", () => {
    it("renders section#about with bio narrative and dual resume CTAs", () => {
      const { container } = render(<AboutEditorialSection />);

      const section = container.querySelector("section#about");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-sand)]");

      expect(screen.getAllByText(/Fa'iq Arya Dewangga/i).length).toBeGreaterThan(
        0
      );
      expect(screen.getByText(/QLola Mobile/i)).toBeInTheDocument();
      expect(screen.getByText(/Fata Organa Solusi/i)).toBeInTheDocument();
      expect(screen.getByText(/MuslimPath/i)).toBeInTheDocument();
      expect(screen.getAllByText(/Brawijaya/i).length).toBeGreaterThan(0);

      const pdfLink = screen.getByRole("link", {
        name: /Download Resume PDF/i,
      });
      expect(pdfLink).toHaveAttribute("href", RESUME_URL);
      expect(pdfLink).toHaveAttribute("target", "_blank");
      expect(pdfLink).toHaveAttribute("rel", "noopener noreferrer");

      const driveLink = screen.getByRole("link", {
        name: /View on Google Drive/i,
      });
      expect(driveLink).toHaveAttribute("href", RESUME_DRIVE_URL);
      expect(driveLink).toHaveAttribute("target", "_blank");
      expect(driveLink).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("renders captioned photo grid from HERO_DATA.aboutPhotos with real captions and Universitas Brawijaya consistency", () => {
      const { container } = render(<AboutEditorialSection />);

      expect(container.textContent).toContain("Universitas Brawijaya");
      expect(container.textContent).not.toContain("University of Brawijaya");

      const figures = container.querySelectorAll("figure");
      expect(figures).toHaveLength(3);

      const imgSrcs = Array.from(figures).map((fig) =>
        fig.querySelector("img")?.getAttribute("src")
      );
      expect(imgSrcs).toEqual([
        "/assets/images/about1.jpeg",
        "/assets/images/about2.jpg",
        "/assets/images/gscprep2.jpg",
      ]);

      // Every photo must have a non-empty visible figcaption matching real images
      figures.forEach((fig) => {
        const caption = fig.querySelector("figcaption");
        expect(caption).toBeInTheDocument();
        expect(caption?.textContent?.trim().length).toBeGreaterThan(10);
      });

      expect(figures[0].querySelector("figcaption")?.textContent).toMatch(
        /GDSC UB Workshop Speaker/i
      );
      expect(figures[1].querySelector("figcaption")?.textContent).toMatch(
        /Google HackFest 2023/i
      );
      expect(figures[2].querySelector("figcaption")?.textContent).toMatch(
        /GSC Preparation Camp/i
      );
      expect(figures[2].querySelector("figcaption")?.textContent).toMatch(
        /Universitas Brawijaya/i
      );
    });

    it("never uses Tailwind v3 invalid /opacity modifiers on CSS variable backgrounds", () => {
      const { container } = render(<AboutEditorialSection />);
      expect(container.innerHTML).not.toMatch(/bg-\[var\([^\]]+\)\]\//);
    });
  });
});
