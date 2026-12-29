import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import {
  CASE_STUDIES,
  CASE_STUDY_SLUGS,
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
} from "@/data/case-studies";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { generateMetadata, generateStaticParams } from "@/app/projects/[slug]/page";
import { FormalWorkSection } from "@/components/sections/FormalWorkSection";
import { FreelanceSection } from "@/components/sections/FreelanceSection";
import { PersonalWorksSection } from "@/components/sections/PersonalWorksSection";

describe("Dedicated Mistral-Style Project Detail Pages (/projects/[slug])", () => {
  afterEach(() => {
    cleanup();
  });

  it("exports all 9 Tier-1 flagship slugs via generateStaticParams and metadata", () => {
    expect(CASE_STUDIES).toHaveLength(9);
    expect(CASE_STUDY_SLUGS).toEqual([
      "qlola-mobile",
      "kachimen",
      "kokorosensor",
      "opelab",
      "muslimpath",
      "nifia",
      "mindtain",
      "isle",
      "volta",
    ]);

    const params = generateStaticParams();
    expect(params).toHaveLength(9);
    expect(params[0]).toEqual({ slug: "qlola-mobile" });
    expect(params[8]).toEqual({ slug: "volta" });

    const qlolaMeta = generateMetadata({ params: { slug: "qlola-mobile" } });
    const qlolaTitle =
      typeof qlolaMeta.title === "string"
        ? qlolaMeta.title
        : qlolaMeta.title && "absolute" in qlolaMeta.title
          ? qlolaMeta.title.absolute
          : "";
    expect(qlolaTitle).toContain("QLola Mobile");
    expect(qlolaTitle).toContain("Fa'iq Arya Dewangga");
    expect(qlolaMeta.alternates?.canonical).toBe("/projects/qlola-mobile");

    const missingMeta = generateMetadata({ params: { slug: "does-not-exist" } });
    expect(missingMeta.title).toContain("Not Found");
  });

  it("renders 100svh Hero, Sticky TOC, Spec Matrix, Architecture Flow, Visuals/Code, and Prev/Next nav for all 9 studies cleanly", () => {
    for (const study of CASE_STUDIES) {
      const { prev, next } = getAdjacentCaseStudies(study.slug);
      const { container } = render(
        <ProjectDetailView
          study={study}
          prev={prev}
          next={next}
          totalCount={CASE_STUDIES.length}
        />
      );

      // 100svh Hero & H1
      const hero = screen.getByTestId("case-study-hero");
      expect(hero.className).toContain("lg:min-h-[calc(100svh-3rem)]");
      expect(
        screen.getByRole("heading", { level: 1 })
      ).toHaveTextContent(study.title);

      // Back breadcrumb link
      const backLink = screen.getByTestId("case-study-back-link");
      expect(backLink).toHaveAttribute("href", study.backSectionHref);

      // Hero visual stage
      expect(screen.getByTestId("detail-hero-visual")).toBeInTheDocument();

      // Sticky TOC with 6 sections
      const toc = screen.getByTestId("case-study-toc");
      expect(within(toc).getAllByRole("link")).toHaveLength(6);

      // Spec Matrix (4 specs) & Architecture Flow (4 steps)
      const specMatrix = screen.getByTestId("case-study-spec-matrix");
      for (const spec of study.specs) {
        expect(within(specMatrix).getByText(spec.label)).toBeInTheDocument();
        expect(within(specMatrix).getByText(spec.value)).toBeInTheDocument();
      }

      const flowGrid = screen.getByTestId("case-study-architecture-flow");
      for (const step of study.architectureFlow) {
        expect(within(flowGrid).getByText(step.title)).toBeInTheDocument();
      }

      // Specific visual mode checks
      if (study.slug === "opelab") {
        expect(
          screen.getByTestId("case-study-nda-constraints")
        ).toBeInTheDocument();
      }

      if (study.visualKind === "code") {
        expect(
          screen.getByTestId("case-study-code-surface")
        ).toBeInTheDocument();
      } else {
        const walkthrough = screen.getByTestId("case-study-visual-walkthrough");
        expect(walkthrough).toBeInTheDocument();
        if (study.screens && study.screens.length > 1) {
          const secondBtn = within(walkthrough).getByTestId("walkthrough-tab-1");
          fireEvent.click(secondBtn);
          expect(secondBtn).toHaveAttribute("aria-pressed", "true");
        }
      }

      // Adjacent Prev / Next links
      expect(screen.getByTestId("case-study-prev-link")).toHaveAttribute(
        "href",
        `/projects/${prev.slug}`
      );
      expect(screen.getByTestId("case-study-next-link")).toHaveAttribute(
        "href",
        `/projects/${next.slug}`
      );

      // Strict design-system & brand-safety guardrails
      expect(container.innerHTML).not.toMatch(/(?:bg|border)-\[var\([^\]]+\)\]\//);
      expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
      expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);
      const visibleText = container.textContent ?? "";
      expect(visibleText).not.toMatch(/\bMistral\b/i);
      expect(visibleText).not.toMatch(/\bLe Chat\b/i);

      cleanup();
    }
  });

  it("wires Case Study links from FormalWorkSection, FreelanceSection, and PersonalWorksSection", () => {
    // 1. FormalWorkSection: BRI -> qlola-mobile, FOS tabs -> kachimen / kokorosensor / opelab
    render(<FormalWorkSection />);
    expect(screen.getByTestId("case-study-link-qlola-mobile")).toHaveAttribute(
      "href",
      "/projects/qlola-mobile"
    );
    expect(screen.getByTestId("case-study-link-kachimen")).toHaveAttribute(
      "href",
      "/projects/kachimen"
    );
    fireEvent.click(screen.getByTestId("formal-app-tab-kokorosensor"));
    expect(screen.getByTestId("case-study-link-kokorosensor")).toHaveAttribute(
      "href",
      "/projects/kokorosensor"
    );
    fireEvent.click(screen.getByTestId("formal-app-tab-opelab"));
    expect(screen.getByTestId("case-study-link-opelab")).toHaveAttribute(
      "href",
      "/projects/opelab"
    );
    cleanup();

    // 2. FreelanceSection: MinDTain -> /projects/mindtain, Nifia -> /projects/nifia
    render(<FreelanceSection />);
    expect(screen.getByTestId("case-study-link-mindtain")).toHaveAttribute(
      "href",
      "/projects/mindtain"
    );
    fireEvent.click(screen.getByRole("tab", { name: /Nifia/i }));
    expect(screen.getByTestId("case-study-link-nifia")).toHaveAttribute(
      "href",
      "/projects/nifia"
    );
    cleanup();

    // 3. PersonalWorksSection: MuslimPath -> /projects/muslimpath, Isle -> /projects/isle, Volta -> /projects/volta
    render(<PersonalWorksSection />);
    expect(screen.getByTestId("case-study-link-muslimpath")).toHaveAttribute(
      "href",
      "/projects/muslimpath"
    );
    expect(screen.getByTestId("case-study-link-isle")).toHaveAttribute(
      "href",
      "/projects/isle"
    );
    expect(screen.getByTestId("case-study-link-volta")).toHaveAttribute(
      "href",
      "/projects/volta"
    );
  });

  it("returns undefined for unknown slugs via getCaseStudyBySlug", () => {
    expect(getCaseStudyBySlug("unknown-slug")).toBeUndefined();
  });
});
