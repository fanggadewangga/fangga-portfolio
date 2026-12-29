import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import Page from "@/app/page";
import { ARCHIVE_ITEMS, RESUME_URL } from "@/data/portfolio";

function mockMatchMedia(prefersDark = false) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockReturnValue({
      matches: prefersDark,
      media: "(prefers-color-scheme: dark)",
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  });
}

describe("Archive, Sunset Footer & Priority Homepage Assembly", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    mockMatchMedia(false);
  });

  afterEach(() => {
    cleanup();
  });

  describe("ArchiveSection (#archive)", () => {
    it("shows top 4 standout builds by default and expands/collapses the remaining 5 with >= 44px touch targets", () => {
      const { container } = render(<ArchiveSection />);

      const section = container.querySelector("section#archive");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-secondary)]");
      expect(container.innerHTML).toContain("xl:border-x");
      expect(
        screen.getByText("EARLIER PERSONAL & RESEARCH PROJECTS")
      ).toBeInTheDocument();

      // Default collapsed state shows top 4 standout builds
      let rows = container.querySelectorAll("[data-testid='archive-row']");
      expect(rows).toHaveLength(4);
      expect(within(rows[0] as HTMLElement).getByText("Bananalyze (Banana Identifier)")).toBeInTheDocument();
      expect(within(rows[1] as HTMLElement).getByText("Stuntion: Stunting Prevention")).toBeInTheDocument();
      expect(within(rows[2] as HTMLElement).getByText("Kapas: Kerja Lepas")).toBeInTheDocument();
      expect(within(rows[3] as HTMLElement).getByText("Favorite Gadget")).toBeInTheDocument();
      expect(screen.queryByText("Tangkis")).not.toBeInTheDocument();

      const toggleBtn = screen.getByTestId("archive-toggle-btn");
      expect(toggleBtn).toHaveTextContent("Show 5 more archived builds");
      expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
      expect(toggleBtn.className).toContain("min-h-[44px]");

      // Expand to all 9 builds
      fireEvent.click(toggleBtn);
      expect(toggleBtn).toHaveTextContent("Show fewer");
      expect(toggleBtn).toHaveAttribute("aria-expanded", "true");

      rows = container.querySelectorAll("[data-testid='archive-row']");
      expect(rows).toHaveLength(ARCHIVE_ITEMS.length);
      expect(rows).toHaveLength(9);

      ARCHIVE_ITEMS.forEach((item, index) => {
        const row = rows[index] as HTMLElement;
        expect(within(row).getByText(item.title)).toBeInTheDocument();
        expect(within(row).getByText(item.year)).toBeInTheDocument();
        expect(within(row).getByText(item.category)).toBeInTheDocument();

        const stackLine = within(row).getByTestId("archive-stack-inline");
        expect(stackLine.textContent).toBe(item.stack.slice(0, 3).join(" · "));

        const link = within(row).getByRole("link", { name: /GitHub/i });
        expect(link).toHaveAttribute("href", item.githubUrl);
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
        expect(link.className).toContain("min-h-[44px]");
      });

      // Collapse back to 4
      fireEvent.click(toggleBtn);
      expect(
        container.querySelectorAll("[data-testid='archive-row']")
      ).toHaveLength(4);
    });
  });

  describe("SiteFooter (#contact)", () => {
    it("renders 2 focused CTAs on orange brand band, clean 2-col directory with >= 44px links, dynamic year, ThemeToggle & SunsetBand", () => {
      const { container } = render(
        <ThemeProvider>
          <SiteFooter />
        </ThemeProvider>
      );

      const footer = container.querySelector("footer#contact");
      expect(footer).toBeInTheDocument();
      expect(container.innerHTML).toContain("xl:border-x");

      const brandCta = screen.getByTestId("footer-brand-cta");
      expect(brandCta.className).toContain("bg-[var(--surface-brand)]");
      expect(brandCta.className).toContain(
        "border-[var(--surface-brand-border)]"
      );
      expect(screen.getByTestId("footer-brand-grain")).toHaveClass(
        "brand-grain-overlay"
      );

      // Only 2 focused CTAs inside brand banner (no duplicate GitHub/LinkedIn)
      const ctaLinks = within(brandCta).getAllByRole("link");
      expect(ctaLinks).toHaveLength(2);
      const emailBtn = within(brandCta).getByRole("link", {
        name: /Email Fa'iq/i,
      });
      expect(emailBtn).toHaveAttribute("href", "mailto:faiqarya.dev@gmail.com");
      expect(emailBtn.className).toContain("min-h-[44px]");

      const resumeBtn = within(brandCta).getByRole("link", {
        name: /Download Resume PDF/i,
      });
      expect(resumeBtn).toHaveAttribute("href", RESUME_URL);
      expect(resumeBtn.className).toContain("min-h-[44px]");

      // Clean 2-column directory matching top nav (no self-link Contact, no Shipped Apps column)
      expect(screen.queryByText("Shipped Apps")).not.toBeInTheDocument();
      expect(screen.queryByRole("link", { name: "Contact" })).not.toBeInTheDocument();

      const workLink = screen.getByRole("link", { name: "Work" });
      expect(workLink).toHaveAttribute("href", "#formal-work");
      expect(workLink.className).toContain("min-h-[44px]");

      expect(screen.getByRole("link", { name: "Freelance" })).toHaveAttribute(
        "href",
        "#freelance"
      );
      expect(screen.getByRole("link", { name: "Personal" })).toHaveAttribute(
        "href",
        "#personal-works"
      );
      expect(screen.getByRole("link", { name: "Stack" })).toHaveAttribute(
        "href",
        "#tech-stack"
      );
      expect(screen.getByRole("link", { name: "Education" })).toHaveAttribute(
        "href",
        "#education"
      );

      // Connect links are all >= 44px touch targets
      const githubConnect = screen.getByRole("link", { name: /GitHub/i });
      expect(githubConnect.className).toContain("min-h-[44px]");

      // Dynamic copyright year (>= 2026)
      const currentYear = new Date().getFullYear();
      expect(currentYear).toBeGreaterThanOrEqual(2026);
      expect(
        screen.getByText(
          new RegExp(`©\\s*${currentYear}\\s+Fa'iq Arya Dewangga`)
        )
      ).toBeInTheDocument();

      // ThemeToggle, integer flush PixelFMark & 5-band SunsetBand
      expect(
        screen.getByRole("group", { name: /Theme preference/i })
      ).toBeInTheDocument();
      const footerPixelF = container.querySelector(
        "[data-testid='footer-pixel-f']"
      );
      expect(footerPixelF?.querySelector("svg")).toHaveAttribute(
        "viewBox",
        "2 2 12 16"
      );
      expect(
        container.querySelector("[data-testid='sunset-footer-stripes']")
      ).toBeInTheDocument();

      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);
    });
  });

  describe("Complete Homepage Assembly (app/page.tsx)", () => {
    it("renders streamlined sections without KineticStatementBand, with strict 11px floor, zero 2px/3px badges, and zero invalid Tailwind v3 CSS var opacity classes", () => {
      const { container } = render(
        <ThemeProvider>
          <Page />
        </ThemeProvider>
      );

      // KineticStatementBand removed from homepage
      expect(
        screen.queryByTestId("kinetic-statement-band")
      ).not.toBeInTheDocument();

      const requiredIds = [
        "#home",
        "#formal-work",
        "#freelance",
        "#personal-works",
        "#archive",
        "#tech-stack",
        "#education",
        "#contact",
      ];

      const elements = requiredIds.map((selector) => {
        const el = container.querySelector(selector);
        expect(el, `Missing section ${selector}`).toBeInTheDocument();
        return el!;
      });

      // Accessible Skip Link & top-level landmark hierarchy
      const skipLink = screen.getByRole("link", { name: /Skip to content/i });
      expect(skipLink).toHaveAttribute("href", "#main-content");
      const mainLandmark = container.querySelector("main#main-content");
      expect(mainLandmark).toBeInTheDocument();
      expect(mainLandmark?.querySelector("header")).toBeNull();
      expect(mainLandmark?.querySelector("footer")).toBeNull();

      // Verify exact priority DOM order
      for (let i = 0; i < elements.length - 1; i++) {
        const relation = elements[i].compareDocumentPosition(elements[i + 1]);
        expect(relation & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      }

      // No legacy purple hero-bg class
      expect(container.querySelector(".hero-bg")).toBeNull();

      // Strict 11px monospace floor & standardized badge radius across entire homepage
      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);

      // No Tailwind v3 invalid bg-[var(--...)]/opacity or border-[var(--...)]/opacity modifiers anywhere
      expect(container.innerHTML).not.toMatch(
        /(?:bg|border)-\[var\([^\]]+\)\]\//
      );
    });
  });
});
