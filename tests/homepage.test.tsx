import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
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
    it("renders section#archive on secondary surface with xl:border-x, concise 3-item dot-separated mono stack, and all 9 verified public repos", () => {
      const { container } = render(<ArchiveSection />);

      const section = container.querySelector("section#archive");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-secondary)]");
      expect(container.innerHTML).toContain("xl:border-x");
      expect(
        screen.getByText("EARLIER PERSONAL & RESEARCH PROJECTS")
      ).toBeInTheDocument();

      const rows = container.querySelectorAll("[data-testid='archive-row']");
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
      });

      expect(
        screen.getByText("Bananalyze (Banana Identifier)")
      ).toBeInTheDocument();
      const kapasLink = within(rows[3] as HTMLElement).getByRole("link", {
        name: /GitHub/i,
      });
      expect(kapasLink).toHaveAttribute(
        "href",
        "https://github.com/fanggadewangga/Kapas"
      );
    });
  });

  describe("SiteFooter (#contact)", () => {
    it("renders footer#contact with textured WCAG AA brand banner, xl:border-x, priority navigation, dynamic year, ThemeToggle, integer PixelFMark & SunsetBand", () => {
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

      expect(
        screen.getByRole("heading", {
          name: /Let's build something reliable together\./i,
        })
      ).toBeInTheDocument();

      const emailBtn = screen.getByRole("link", { name: /Email Fa'iq/i });
      expect(emailBtn).toHaveAttribute("href", "mailto:faiqarya.dev@gmail.com");
      const resumeBtn = screen.getByRole("link", {
        name: /Download Resume PDF/i,
      });
      expect(resumeBtn).toHaveAttribute("href", RESUME_URL);

      // Updated Footer Navigation directory links
      expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute(
        "href",
        "#formal-work"
      );
      expect(screen.getByRole("link", { name: "Freelance" })).toHaveAttribute(
        "href",
        "#freelance"
      );
      expect(
        screen.getByRole("link", { name: "Personal Works" })
      ).toHaveAttribute("href", "#personal-works");
      expect(screen.getByRole("link", { name: "Education" })).toHaveAttribute(
        "href",
        "#education"
      );
      expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
        "href",
        "#contact"
      );

      // Updated Footer Shipped Apps deep-links
      expect(screen.getByRole("link", { name: "QLola Mobile" })).toHaveAttribute(
        "href",
        "#formal-work"
      );
      expect(
        screen.getByRole("link", { name: "Kachimen (KCM)" })
      ).toHaveAttribute("href", "#freelance");
      expect(screen.getByRole("link", { name: "KokoroSensor" })).toHaveAttribute(
        "href",
        "#freelance"
      );
      expect(
        screen.getByRole("link", { name: "OpeLab (OPE職見Lab)" })
      ).toHaveAttribute("href", "#freelance");
      expect(screen.getByRole("link", { name: "MuslimPath" })).toHaveAttribute(
        "href",
        "#personal-works"
      );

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
    });
  });

  describe("Complete Homepage Assembly (app/page.tsx)", () => {
    it("renders all separated sections in exact priority DOM order with strict 11px floor and zero invalid Tailwind v3 CSS var opacity classes", () => {
      const { container } = render(
        <ThemeProvider>
          <Page />
        </ThemeProvider>
      );

      const requiredIds = [
        "#home",
        "#formal-work",
        "#freelance",
        "#personal-works",
        "#archive",
        "#capabilities",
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

      // Strict 11px monospace floor across entire rendered homepage
      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);

      // No Tailwind v3 invalid bg-[var(--...)]/opacity or border-[var(--...)]/opacity modifiers anywhere
      expect(container.innerHTML).not.toMatch(
        /(?:bg|border)-\[var\([^\]]+\)\]\//
      );
    });
  });
});
