import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { PersonalWorksSection } from "@/components/sections/PersonalWorksSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { EducationSection } from "@/components/sections/EducationSection";
import {
  CAPABILITY_GROUPS,
  PERSONAL_INDIE_APP,
  RESUME_DRIVE_URL,
  RESUME_URL,
} from "@/data/portfolio";

describe("Priority Sections 03, 04 & 05: PersonalWorksSection, CapabilitiesSection & EducationSection", () => {
  afterEach(() => {
    cleanup();
  });

  describe("PersonalWorksSection (#personal-works)", () => {
    it("renders Part A MuslimPath indie showcase with real Play Store screenshots, --ink-accent label, and 3 contribution cards", () => {
      const { container } = render(<PersonalWorksSection />);

      const section = container.querySelector("section#personal-works");
      expect(section).toBeInTheDocument();
      expect(container.innerHTML).toContain("xl:border-x");

      expect(
        screen.getByText("03 · PERSONAL WORKS & OPEN SOURCE")
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          name: /Independent apps & developer libraries\./i,
        })
      ).toBeInTheDocument();

      const indieShowcase = screen.getByTestId("indie-app-showcase");
      expect(
        within(indieShowcase).getByText("MuslimPath")
      ).toBeInTheDocument();
      expect(
        within(indieShowcase).getByAltText("MuslimPath app icon")
      ).toHaveAttribute("src", PERSONAL_INDIE_APP.storeListing.iconPath);
      expect(
        within(indieShowcase).getByText("INDIE OWNERSHIP").className
      ).toContain("text-[var(--ink-accent)]");

      const storeLink = within(indieShowcase).getByRole("link", {
        name: /Google Play/i,
      });
      expect(storeLink).toHaveAttribute(
        "href",
        "https://play.google.com/store/apps/details?id=com.muslimpath.team"
      );
      expect(
        within(indieShowcase).getByTestId("store-gallery-frame")
      ).toBeInTheDocument();
      expect(
        within(indieShowcase).getByText(
          "Owned architecture, UI craft, and Google Play release end-to-end."
        )
      ).toBeInTheDocument();

      const cards = within(indieShowcase).getAllByTestId(
        "role-contribution-card"
      );
      expect(cards).toHaveLength(3);
      expect(
        within(indieShowcase).getByText("Quran & Audio")
      ).toBeInTheDocument();
      expect(
        within(indieShowcase).getByText("Prayer & Qibla")
      ).toBeInTheDocument();
      expect(
        within(indieShowcase).getByText("End-to-End Release")
      ).toBeInTheDocument();
    });

    it("renders Part B inverted #151524 dark navy band with border-y framing, semantic tokens, DM Mono font-code snippets, and GitHub links", () => {
      const { container } = render(<PersonalWorksSection />);

      const ossBand = screen.getByTestId("open-source-band");
      expect(ossBand.className).toContain("border-y");
      expect(ossBand.className).toContain("border-[var(--border-invert)]");
      expect(ossBand.className).toContain("bg-[var(--surface-invert)]");
      expect(ossBand.className).toContain("text-[var(--ink-invert)]");

      const cols = container.querySelectorAll("[data-testid='oss-library-col']");
      expect(cols).toHaveLength(3);

      // Isle (SwiftUI + Rust macOS app)
      const isleCol = cols[0] as HTMLElement;
      expect(within(isleCol).getByText("Isle")).toBeInTheDocument();
      expect(
        within(isleCol).getByTestId("code-snippet-frame").className
      ).toContain("bg-[var(--surface-invert-code)]");
      expect(isleCol.querySelector("pre")?.className).toContain("font-code");
      expect(isleCol.querySelector("pre code")?.textContent).toContain(
        "IsleNotchHub"
      );
      expect(
        within(isleCol).getByRole("link", { name: /View on GitHub/i })
      ).toHaveAttribute("href", "https://github.com/fanggadewangga/isle");

      // Volta
      const voltaCol = cols[1] as HTMLElement;
      expect(within(voltaCol).getByText("Volta")).toBeInTheDocument();
      expect(
        within(voltaCol).getByTestId("code-snippet-frame").className
      ).toContain("rounded-none");
      expect(voltaCol.querySelector("pre code")?.textContent).toContain(
        "rememberVolta"
      );
      expect(
        within(voltaCol).getByRole("link", { name: /View on GitHub/i })
      ).toHaveAttribute("href", "https://github.com/techie-labs/volta");

      // Kameleoon
      const kameleoonCol = cols[2] as HTMLElement;
      expect(within(kameleoonCol).getByText("Kameleoon")).toBeInTheDocument();
      expect(
        within(kameleoonCol).getByTestId("code-snippet-frame").className
      ).toContain("rounded-none");
      expect(kameleoonCol.querySelector("pre code")?.textContent).toContain(
        "spotlessCheck"
      );
      expect(
        within(kameleoonCol).getByRole("link", { name: /View on GitHub/i })
      ).toHaveAttribute("href", "https://github.com/techie-labs/kameleoon");

      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<PersonalWorksSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });

  describe("CapabilitiesSection (#capabilities)", () => {
    it("renders section#capabilities with xl:border-x, 3 equal columns, and font-normal editorial items", () => {
      const { container } = render(<CapabilitiesSection />);

      const section = container.querySelector("section#capabilities");
      expect(section).toBeInTheDocument();

      expect(
        screen.getByText("04 · ENGINEERING CAPABILITIES")
      ).toBeInTheDocument();

      const grid = container.querySelector("[data-testid='capabilities-grid']");
      expect(grid).toBeInTheDocument();
      expect(grid?.className).toContain("md:grid-cols-3");
      expect(grid?.className).toContain("xl:border-x");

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
          const itemEl = within(col).getByText(item);
          expect(itemEl).toBeInTheDocument();
          expect(itemEl.className).toContain("font-normal");
        }
      });
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<CapabilitiesSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });

  describe("EducationSection (#education)", () => {
    it("renders section#education on sand surface with flush divide-y left compartments, Universitas Brawijaya degree, 3 achievement rows, and dual resume CTAs", () => {
      const { container } = render(<EducationSection />);

      const section = container.querySelector("section#education");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-sand)]");
      expect(container.innerHTML).toContain("xl:border-x");

      expect(
        screen.getByText("05 · EDUCATION & RECOGNITION")
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          name: /Academic foundation, community & awards\./i,
        })
      ).toBeInTheDocument();

      const leftCol = screen.getByTestId("education-left-column");
      expect(leftCol.className).toContain("divide-y");
      expect(leftCol.className).toContain("divide-[var(--border-hairline)]");

      const degreeCard = screen.getByTestId("education-degree-card");
      expect(degreeCard.className).toContain("bg-[var(--surface-primary)]");
      expect(
        within(degreeCard).getByText("Universitas Brawijaya")
      ).toBeInTheDocument();
      expect(
        within(degreeCard).getByText("B.Sc. Informatics Engineering")
      ).toBeInTheDocument();
      expect(
        within(degreeCard).getByTestId("education-gpa-badge")
      ).toHaveTextContent("GPA 3.99 / 4.00");
      expect(
        within(degreeCard).getByText("Aug 2021 – Jan 2025")
      ).toBeInTheDocument();

      const informalStrip = screen.getByTestId("informal-education-strip");
      expect(informalStrip).toHaveTextContent("IDCamp 2023 (Indosat × Dicoding)");
      expect(informalStrip).toHaveTextContent("3,000+ applicants");
      expect(
        within(informalStrip).getByText(/INFORMAL EDUCATION/i).className
      ).toContain("text-[var(--ink-accent)]");

      const achievementRows = screen.getAllByTestId(
        "education-achievement-row"
      );
      expect(achievementRows).toHaveLength(3);
      expect(achievementRows[0]).toHaveTextContent(
        "Top 100 Finalist — Google Solution Challenge 2023"
      );
      expect(achievementRows[1]).toHaveTextContent(
        "1st Winner — MAGE 8 ITS (Kapas)"
      );
      expect(achievementRows[2]).toHaveTextContent(
        "Lead of Mobile Dev — Raion Community"
      );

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

      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
    });

    it("renders the 3 captioned editorial photos (hackfest.jpg, about1.jpeg, gscprep2.jpg) with semantic invert badges", () => {
      const { container } = render(<EducationSection />);

      const figures = container.querySelectorAll("figure");
      expect(figures).toHaveLength(3);

      const imgSrcs = Array.from(figures).map((fig) =>
        fig.querySelector("img")?.getAttribute("src")
      );
      expect(imgSrcs).toEqual([
        "/assets/images/hackfest.jpg",
        "/assets/images/about1.jpeg",
        "/assets/images/gscprep2.jpg",
      ]);

      expect(figures[0].querySelector("figcaption")?.textContent).toMatch(
        /01.*Google HackFest 2023/i
      );
      expect(figures[1].querySelector("figcaption")?.textContent).toMatch(
        /02.*GDSC UB Workshop Speaker/i
      );
      expect(figures[2].querySelector("figcaption")?.textContent).toMatch(
        /03.*GSC Preparation Camp/i
      );
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<EducationSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });
});
