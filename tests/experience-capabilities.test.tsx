import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { PersonalWorksSection } from "@/components/sections/PersonalWorksSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CAPABILITY_GROUPS, PERSONAL_INDIE_APP } from "@/data/portfolio";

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

      // Isle (SwiftUI + Rust macOS app)
      const isleCol = cols[0] as HTMLElement;
      expect(within(isleCol).getByText("Isle")).toBeInTheDocument();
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

      // Volta
      const voltaCol = cols[1] as HTMLElement;
      expect(within(voltaCol).getByText("Volta")).toBeInTheDocument();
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

      // Kameleoon
      const kameleoonCol = cols[2] as HTMLElement;
      expect(within(kameleoonCol).getByText("Kameleoon")).toBeInTheDocument();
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

  describe("CapabilitiesSection (#capabilities)", () => {
    it("renders compact 3-column items-start grid without descriptions, faux 01.1 indices, or false hover styles on static items", () => {
      const { container } = render(<CapabilitiesSection />);

      const section = container.querySelector("section#capabilities");
      expect(section).toBeInTheDocument();

      const eyebrow = screen.getByText("04 · ENGINEERING CAPABILITIES");
      expect(eyebrow.className).toContain("text-[var(--ink-muted)]");

      const grid = container.querySelector("[data-testid='capabilities-grid']");
      expect(grid).toBeInTheDocument();
      expect(grid?.className).toContain("md:grid-cols-3");
      expect(grid?.className).toContain("items-start");
      expect(grid?.className).toContain("xl:border-x");

      const columns = container.querySelectorAll(
        "[data-testid='capability-column']"
      );
      expect(columns).toHaveLength(3);

      CAPABILITY_GROUPS.forEach((group, idx) => {
        const col = columns[idx] as HTMLElement;
        expect(within(col).getByText(group.index)).toBeInTheDocument();
        expect(within(col).getByText(group.title)).toBeInTheDocument();
        expect(
          within(col).queryByText(group.description)
        ).not.toBeInTheDocument();

        const list = col.querySelector("ul");
        expect(list?.className).toContain("bg-[var(--surface-secondary)]");

        for (const item of group.items) {
          const itemEl = within(col).getByText(item);
          expect(itemEl).toBeInTheDocument();
          expect(itemEl.className).toContain("font-normal");
          expect(itemEl.closest("li")?.className).not.toContain("hover:");
        }
      });

      expect(container.textContent).not.toContain("01.1");
      expect(container.textContent).not.toContain("03.6");
    });

    it("never uses invalid Tailwind v3 /opacity modifiers on CSS variables", () => {
      const { container } = render(<CapabilitiesSection />);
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
