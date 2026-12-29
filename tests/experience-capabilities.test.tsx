import { existsSync } from "node:fs";
import path from "node:path";
import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { PersonalWorksSection } from "@/components/sections/PersonalWorksSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { PERSONAL_INDIE_APP, TECH_STACK_ITEMS } from "@/data/portfolio";

describe("Priority Sections 03, 04 & 05: PersonalWorksSection, CapabilitiesSection & EducationSection", () => {
  afterEach(() => {
    cleanup();
  });

  describe("PersonalWorksSection (#personal-works)", () => {
    it("renders Part A MuslimPath cleanly without redundant INDIE pill or RoleContributionsGrid", () => {
      const { container } = render(<PersonalWorksSection />);

      const section = container.querySelector("section#personal-works");
      expect(section).toBeInTheDocument();
      expect(container.innerHTML).toContain("xl:border-x");

      const eyebrow = screen.getByText("03 · PERSONAL WORKS & OPEN SOURCE");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");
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
      expect(within(indieShowcase).queryByText("INDIE")).not.toBeInTheDocument();

      const storeLink = within(indieShowcase).getByRole("link", {
        name: /Google Play/i,
      });
      expect(storeLink).toHaveAttribute(
        "href",
        "https://play.google.com/store/apps/details?id=com.muslimpath.team"
      );
      expect(storeLink.className).toContain("min-h-[44px]");
      expect(
        within(indieShowcase).getByTestId("store-gallery-frame")
      ).toBeInTheDocument();
      expect(
        within(indieShowcase).getByText(
          "Owned architecture, UI craft, and Google Play release end-to-end."
        )
      ).toBeInTheDocument();

      expect(
        within(indieShowcase).queryByTestId("role-contribution-card")
      ).not.toBeInTheDocument();
    });

    it("renders Part B streamlined 4-tier inverted #151524 dark navy band with compact code snippets and >= 44px GitHub CTAs", () => {
      const { container } = render(<PersonalWorksSection />);

      const ossBand = screen.getByTestId("open-source-band");
      expect(ossBand.className).toContain("border-y");
      expect(ossBand.className).toContain("border-[var(--border-invert)]");
      expect(ossBand.className).toContain("bg-[var(--surface-invert)]");
      expect(ossBand.className).toContain("text-[var(--ink-invert)]");

      // Redundant right-eyebrow removed
      expect(
        within(ossBand).queryByText("SWIFTUI · RUST · KOTLIN MULTIPLATFORM")
      ).not.toBeInTheDocument();

      const cols = container.querySelectorAll("[data-testid='oss-library-col']");
      expect(cols).toHaveLength(3);

      // Isle (SwiftUI + Rust macOS app) with clean official AppIcon only (no screenshot/banner clutter)
      const isleCol = cols[0] as HTMLElement;
      expect(within(isleCol).getByText("Isle")).toBeInTheDocument();
      expect(within(isleCol).getByAltText("Isle icon")).toHaveAttribute(
        "src",
        "/assets/store/isle/icon.png"
      );
      expect(
        within(isleCol).queryByTestId("oss-preview-isle")
      ).not.toBeInTheDocument();
      expect(isleCol.querySelector("ul")).toBeNull();
      expect(
        within(isleCol).getByTestId("code-snippet-frame").className
      ).toContain("bg-[var(--surface-invert-code)]");
      expect(isleCol.querySelector("pre")?.className).toContain("font-code");
      expect(isleCol.querySelector("pre code")?.textContent).toContain(
        "IsleNotchHub"
      );
      const isleLink = within(isleCol).getByRole("link", {
        name: /View on GitHub/i,
      });
      expect(isleLink).toHaveAttribute(
        "href",
        "https://github.com/fanggadewangga/isle"
      );
      expect(isleLink.className).toContain("min-h-[44px]");

      // Volta with official SVG icon
      const voltaCol = cols[1] as HTMLElement;
      expect(within(voltaCol).getByText("Volta")).toBeInTheDocument();
      expect(within(voltaCol).getByAltText("Volta icon")).toHaveAttribute(
        "src",
        "/assets/store/volta/logo.svg"
      );
      expect(voltaCol.querySelector("ul")).toBeNull();
      expect(
        within(voltaCol).getByTestId("code-snippet-frame").className
      ).toContain("rounded-none");
      expect(voltaCol.querySelector("pre code")?.textContent).toContain(
        "rememberVolta"
      );
      expect(
        within(voltaCol).getByRole("link", { name: /View on GitHub/i })
      ).toHaveAttribute("href", "https://github.com/techie-labs/volta");

      // Kameleoon with official SVG icon
      const kameleoonCol = cols[2] as HTMLElement;
      expect(within(kameleoonCol).getByText("Kameleoon")).toBeInTheDocument();
      expect(within(kameleoonCol).getByAltText("Kameleoon icon")).toHaveAttribute(
        "src",
        "/assets/store/kameleoon/logo.svg"
      );
      expect(kameleoonCol.querySelector("ul")).toBeNull();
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
      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<PersonalWorksSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });

  describe("TechStackSection (#tech-stack)", () => {
    it("renders Mistral-style 4-column square-well icon grid with 16 verified icons and working category filters", () => {
      const { container } = render(<TechStackSection />);

      const section = container.querySelector("section#tech-stack");
      expect(section).toBeInTheDocument();
      expect(container.innerHTML).toContain("xl:border-x");

      const eyebrow = screen.getByText("04 · TECH STACK");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");
      expect(
        screen.getByRole("heading", { name: /Tech stack\./i })
      ).toBeInTheDocument();

      // Default "All" shows 16 balanced items (4x4 desktop, 2x8 mobile — zero orphans)
      expect(TECH_STACK_ITEMS).toHaveLength(16);
      let cells = container.querySelectorAll("[data-testid='tech-stack-cell']");
      expect(cells).toHaveLength(16);

      // Every local icon exists on disk, renders inside --surface-logo-plate, and includes a Mistral orange usage reveal overlay
      TECH_STACK_ITEMS.forEach((tech, idx) => {
        const diskPath = path.join(process.cwd(), "public", tech.icon);
        expect(existsSync(diskPath), `Missing icon ${tech.icon}`).toBe(true);
        const cell = cells[idx] as HTMLElement;
        expect(within(cell).getAllByText(tech.name).length).toBeGreaterThanOrEqual(1);
        expect(within(cell).getByAltText(tech.name)).toHaveAttribute(
          "src",
          tech.icon
        );
        expect(within(cell).getByTestId("tech-icon-plate").className).toContain(
          "bg-[var(--surface-logo-plate)]"
        );
        const overlay = within(cell).getByTestId(`tech-usage-overlay-${tech.id}`);
        expect(overlay.className).toContain("bg-[var(--surface-brand)]");
        expect(overlay.className).toContain("group-hover:translate-y-0");
        tech.usedIn.forEach((usage) => {
          expect(within(overlay).getByText(usage)).toBeInTheDocument();
        });
      });

      // Clicking/tapping a tech cell pins its orange usage overlay open for mobile/touch users
      fireEvent.click(cells[0]);
      expect(cells[0]).toHaveAttribute("data-pinned", "true");
      expect(
        screen.getByTestId(`tech-usage-overlay-${TECH_STACK_ITEMS[0].id}`).className
      ).toContain("translate-y-0");

      // Filter to Mobile (8 items)
      const mobileBtn = screen.getByRole("button", { name: "Mobile" });
      fireEvent.click(mobileBtn);
      expect(mobileBtn).toHaveAttribute("aria-pressed", "true");
      cells = container.querySelectorAll("[data-testid='tech-stack-cell']");
      expect(cells).toHaveLength(8);
      expect(screen.getAllByText("Kotlin").length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText("PostgreSQL")).not.toBeInTheDocument();

      // Filter to Web & Backend (8 items)
      const webBtn = screen.getByRole("button", { name: "Web & Backend" });
      fireEvent.click(webBtn);
      expect(webBtn).toHaveAttribute("aria-pressed", "true");
      cells = container.querySelectorAll("[data-testid='tech-stack-cell']");
      expect(cells).toHaveLength(8);
      expect(screen.getAllByText("PostgreSQL").length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText("Kotlin")).not.toBeInTheDocument();

      // Zero invalid Tailwind v3 /opacity modifiers
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });

  describe("EducationSection (#education)", () => {
    it("renders 3 compact left compartments (no duplicate degree badge, icon box, Base/Availability, or Resume buttons)", () => {
      const { container } = render(<EducationSection />);

      const section = container.querySelector("section#education");
      expect(section).toBeInTheDocument();
      expect(section?.className).toContain("bg-[var(--surface-sand)]");
      expect(container.innerHTML).toContain("xl:border-x");

      const eyebrow = screen.getByText("05 · EDUCATION & RECOGNITION");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");

      const leftCol = screen.getByTestId("education-left-column");
      expect(leftCol.className).toContain("divide-y");
      expect(leftCol.children).toHaveLength(3);

      const degreeCard = screen.getByTestId("education-degree-card");
      expect(degreeCard.className).toContain("bg-[var(--surface-primary)]");
      expect(
        within(degreeCard).getByText("Universitas Brawijaya")
      ).toBeInTheDocument();
      expect(
        within(degreeCard).getByText("B.Sc. Informatics Engineering")
      ).toBeInTheDocument();
      expect(
        within(degreeCard).queryByText("B.SC. INFORMATICS ENGINEERING")
      ).not.toBeInTheDocument();
      expect(
        within(degreeCard).getByTestId("education-gpa-badge")
      ).toHaveTextContent("GPA 3.99 / 4.00");
      expect(
        within(degreeCard).getByText("Aug 2021 – Jan 2025")
      ).toBeInTheDocument();

      const informalStrip = screen.getByTestId("informal-education-strip");
      expect(informalStrip).toHaveTextContent("IDCamp 2023");
      // Indosat × Dicoding appears cleanly ONCE
      const organizerMatches = (informalStrip.textContent ?? "").match(
        /Indosat × Dicoding/g
      );
      expect(organizerMatches).toHaveLength(1);
      expect(informalStrip).toHaveTextContent("3,000+ applicants");

      const achievementRows = screen.getAllByTestId(
        "education-achievement-row"
      );
      expect(achievementRows).toHaveLength(3);

      // Recognition rows start collapsed and expand cleanly on click
      const firstAwardTrigger = screen.getByTestId(
        "education-award-trigger-gsc-hackfest"
      );
      expect(firstAwardTrigger).toHaveAttribute("aria-expanded", "false");
      fireEvent.click(firstAwardTrigger);
      expect(firstAwardTrigger).toHaveAttribute("aria-expanded", "true");
      expect(achievementRows[0]).toHaveAttribute("data-expanded", "true");

      // Deleted duplicate Base/Availability and Resume CTAs
      expect(screen.queryByText(/Download Resume PDF/i)).not.toBeInTheDocument();
      expect(
        screen.queryByText(/View on Google Drive/i)
      ).not.toBeInTheDocument();
      expect(screen.queryByText("Base")).not.toBeInTheDocument();

      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);
    });

    it("renders 3 capped-height captioned photos without 01/02/03 badges or vertical flex stretching", () => {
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

      // Capped aspect containers
      expect(figures[0].querySelector("div")?.className).toContain(
        "aspect-[4/3]"
      );
      expect(figures[1].querySelector("div")?.className).toContain(
        "aspect-[4/3]"
      );
      expect(figures[2].querySelector("div")?.className).toContain(
        "aspect-[16/9]"
      );
      expect(figures[2].querySelector("div")?.className).toContain(
        "max-h-[260px]"
      );

      // Shortened captions without 01/02/03 number badges
      expect(figures[0].querySelector("figcaption")?.textContent).toBe(
        "Google HackFest 2023 — 3rd Place"
      );
      expect(figures[1].querySelector("figcaption")?.textContent).toBe(
        "GDSC UB Workshop Speaker"
      );
      expect(figures[2].querySelector("figcaption")?.textContent).toBe(
        "GSC Prep Camp — 2nd Best Team"
      );
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<EducationSection />);
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
    });
  });
});
