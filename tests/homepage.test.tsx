import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { GoDeeperSection } from "@/components/sections/GoDeeperSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import Page from "@/app/page";
import {
  ARCHIVE_ITEMS,
  GO_DEEPER_ITEMS,
  RESUME_URL,
} from "@/data/portfolio";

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

describe("Task 6: Go Deeper Band, Compact Archive, Sunset Footer & Complete Page Assembly", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    mockMatchMedia(false);
  });

  afterEach(() => {
    cleanup();
  });

  describe("GoDeeperSection", () => {
    it("renders inverted dark #151524 section#open-source with Volta, Kameleoon code snippets, and Google HackFest award photo", () => {
      const { container } = render(<GoDeeperSection />);

      const section = container.querySelector("section#open-source");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-invert)]");
      expect(section?.className).toContain("text-[var(--ink-invert)]");

      expect(screen.getByText("OPEN SOURCE & RECOGNITION")).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          name: /Go deeper into the engineering craft\./i,
        })
      ).toBeInTheDocument();

      const columns = container.querySelectorAll("[data-testid='go-deeper-col']");
      expect(columns).toHaveLength(3);

      // Column 1: Volta (0px structural code frame + pre-wrap)
      const voltaCol = columns[0] as HTMLElement;
      expect(within(voltaCol).getByText("Volta")).toBeInTheDocument();
      expect(within(voltaCol).getByText("BatteryStatusBanner.kt")).toBeInTheDocument();
      const voltaCodeFrame = within(voltaCol).getByTestId("code-snippet-frame");
      expect(voltaCodeFrame.className).toContain("rounded-none");
      expect(voltaCol.querySelector("pre")?.className).toContain("whitespace-pre-wrap");
      expect(voltaCol.querySelector("pre code")?.textContent).toContain(
        "rememberVolta"
      );
      const voltaLink = within(voltaCol).getByRole("link", {
        name: /View on GitHub/i,
      });
      expect(voltaLink).toHaveAttribute(
        "href",
        "https://github.com/techie-labs/volta"
      );
      expect(voltaLink).toHaveAttribute("target", "_blank");
      expect(voltaLink).toHaveAttribute("rel", "noopener noreferrer");

      // Column 2: Kameleoon (0px structural code frame + pre-wrap)
      const kameleoonCol = columns[1] as HTMLElement;
      expect(within(kameleoonCol).getByText("Kameleoon")).toBeInTheDocument();
      expect(
        within(kameleoonCol).getByText("publish-check.sh")
      ).toBeInTheDocument();
      const kameleoonCodeFrame = within(kameleoonCol).getByTestId("code-snippet-frame");
      expect(kameleoonCodeFrame.className).toContain("rounded-none");
      expect(kameleoonCol.querySelector("pre")?.className).toContain("whitespace-pre-wrap");
      expect(kameleoonCol.querySelector("pre code")?.textContent).toContain(
        "spotlessCheck"
      );
      const kameleoonLink = within(kameleoonCol).getByRole("link", {
        name: /View on GitHub/i,
      });
      expect(kameleoonLink).toHaveAttribute(
        "href",
        "https://github.com/techie-labs/kameleoon"
      );
      expect(kameleoonLink).toHaveAttribute("target", "_blank");
      expect(kameleoonLink).toHaveAttribute("rel", "noopener noreferrer");

      // Column 3: Google HackFest Award (real hackfest.jpg photo)
      const awardItem = GO_DEEPER_ITEMS.find((i) => i.id === "google-hackfest")!;
      const awardCol = columns[2] as HTMLElement;
      expect(within(awardCol).getByText("Google HackFest")).toBeInTheDocument();
      const img = awardCol.querySelector("img");
      expect(img).toHaveAttribute("src", "/assets/images/hackfest.jpg");
      expect(img?.className).toContain("object-[center_20%]");
      const figcaption = awardCol.querySelector("figcaption");
      expect(figcaption?.textContent).toContain(awardItem.imageCaption!);
      const awardLink = within(awardCol).getByRole("link");
      expect(awardLink).toHaveAttribute(
        "href",
        "https://github.com/fanggadewangga/Stuntion"
      );
      expect(awardLink).toHaveAttribute("target", "_blank");
      expect(awardLink).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  describe("ArchiveSection", () => {
    it("renders section#archive with all 6 earlier projects, explicit GitHub links, and Private / Archive badge for Kapas", () => {
      const { container } = render(<ArchiveSection />);

      const section = container.querySelector("section#archive");
      expect(section).toBeInTheDocument();

      const rows = container.querySelectorAll("[data-testid='archive-row']");
      expect(rows).toHaveLength(ARCHIVE_ITEMS.length);

      ARCHIVE_ITEMS.forEach((item, index) => {
        const row = rows[index] as HTMLElement;
        expect(within(row).getByText(item.title)).toBeInTheDocument();
        expect(within(row).getByText(item.category)).toBeInTheDocument();

        if (item.githubUrl) {
          const link = within(row).getByRole("link", { name: /GitHub/i });
          expect(link).toHaveAttribute("href", item.githubUrl);
          expect(link).toHaveAttribute("target", "_blank");
          expect(link).toHaveAttribute("rel", "noopener noreferrer");
        } else {
          expect(within(row).getByText(/Private \/ Archive/i)).toBeInTheDocument();
          expect(within(row).queryByRole("link")).toBeNull();
        }
      });
    });
  });

  describe("SiteFooter", () => {
    it("renders footer#contact with CTA actions, 3-column directory, dynamic copyright year (>= 2026, not 2024), ThemeToggle, PixelFMark, and SunsetBand", () => {
      const { container } = render(
        <ThemeProvider>
          <SiteFooter />
        </ThemeProvider>
      );

      const footer = container.querySelector("footer#contact");
      expect(footer).toBeInTheDocument();

      // Signature full-bleed Mistral Coral-Orange CTA band
      const brandCta = screen.getByTestId("footer-brand-cta");
      expect(brandCta.className).toContain("bg-[var(--surface-brand)]");
      expect(brandCta.className).toContain("border-[var(--surface-brand-border)]");

      expect(
        screen.getByRole("heading", {
          name: /Let's build something reliable together\./i,
        })
      ).toBeInTheDocument();

      // Direct action buttons with high-contrast Mistral dual-button pairing
      const emailBtn = screen.getByRole("link", { name: /Email Fa'iq/i });
      expect(emailBtn).toHaveAttribute("href", "mailto:faiqarya.dev@gmail.com");
      expect(emailBtn.className).toContain("bg-[#fafaf4]");
      expect(emailBtn.className).toContain("text-[#18181b]");
      const resumeBtn = screen.getByRole("link", {
        name: /Download Resume PDF/i,
      });
      expect(resumeBtn).toHaveAttribute("href", RESUME_URL);
      expect(resumeBtn.className).toContain("bg-[#09090b]");
      expect(resumeBtn.className).toContain("text-[#ffffff]");

      // 3-column directory headings
      expect(screen.getByText("Navigation")).toBeInTheDocument();
      expect(screen.getByText("Shipped Apps")).toBeInTheDocument();
      expect(screen.getByText("Connect")).toBeInTheDocument();

      // Dynamic copyright year (>= 2026, never hardcoded 2024)
      const currentYear = new Date().getFullYear();
      expect(currentYear).toBeGreaterThanOrEqual(2026);
      expect(
        screen.getByText(
          new RegExp(`©\\s*${currentYear}\\s+Fa'iq Arya Dewangga`)
        )
      ).toBeInTheDocument();
      expect(footer?.textContent).not.toMatch(/©\s*2024/);

      // Location & ThemeToggle
      expect(
        screen.getByText(/Indonesia · Available Worldwide/i)
      ).toBeInTheDocument();
      expect(
        screen.getByRole("group", { name: /Theme preference/i })
      ).toBeInTheDocument();

      // PixelFMark flush anchor & SunsetBand footer-stripes
      const footerPixelF = container.querySelector("[data-testid='footer-pixel-f']");
      expect(footerPixelF).toBeInTheDocument();
      expect(footerPixelF?.querySelector("svg")).toHaveAttribute(
        "viewBox",
        "2 2 16 16"
      );
      expect(
        container.querySelector("[data-testid='sunset-footer-stripes']")
      ).toBeInTheDocument();
    });
  });

  describe("Complete Homepage Assembly (app/page.tsx)", () => {
    it("renders all sections in exact editorial cadence with zero legacy hero-bg or invalid Tailwind v3 CSS var opacity classes", () => {
      const { container } = render(
        <ThemeProvider>
          <Page />
        </ThemeProvider>
      );

      const requiredIds = [
        "#home",
        "#work",
        "#experience",
        "#capabilities",
        "#open-source",
        "#about",
        "#archive",
        "#contact",
      ];

      const elements = requiredIds.map((selector) => {
        const el = container.querySelector(selector);
        expect(el, `Missing section ${selector}`).toBeInTheDocument();
        return el!;
      });

      // Accessible Skip Link & top-level landmark hierarchy (<header>, <main#main-content>, <footer>)
      const skipLink = screen.getByRole("link", { name: /Skip to content/i });
      expect(skipLink).toHaveAttribute("href", "#main-content");
      const mainLandmark = container.querySelector("main#main-content");
      expect(mainLandmark).toBeInTheDocument();
      expect(mainLandmark?.querySelector("header")).toBeNull();
      expect(mainLandmark?.querySelector("footer")).toBeNull();

      // Verify exact DOM order
      for (let i = 0; i < elements.length - 1; i++) {
        const relation = elements[i].compareDocumentPosition(elements[i + 1]);
        expect(relation & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      }

      // No legacy purple hero-bg class
      expect(container.querySelector(".hero-bg")).toBeNull();

      // No Tailwind v3 invalid bg-[var(--...)]/opacity or border-[var(--...)]/opacity modifiers anywhere
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });
});
