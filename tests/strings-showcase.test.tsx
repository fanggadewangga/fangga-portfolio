import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import {
  STRING_LINES,
  STRING_NODES,
  StringsShowcaseSection,
} from "@/components/sections/StringsShowcaseSection";

function mockMatchMedia(prefersReduced = false) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockReturnValue({
      matches: prefersReduced,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  });
}

describe("StringsShowcaseSection (Mistral-style tethered cards)", () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

  afterEach(() => {
    cleanup();
  });

  it("renders the static heading, 12 tethered cards (5 highlighted with pixel icons), and 18 SVG strings with matching 4x4px anchor dots", () => {
    const { container } = render(<StringsShowcaseSection />);

    const section = container.querySelector("section#engineering-strings");
    expect(section).toBeInTheDocument();
    expect(section?.className).toContain("bg-[var(--surface-secondary)]");

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /One engineer across every product layer\./i,
      })
    ).toBeInTheDocument();

    const articles = container.querySelectorAll("[data-string-article]");
    expect(articles).toHaveLength(12);
    expect(STRING_NODES).toHaveLength(12);

    const highlighted = container.querySelectorAll(
      "[data-string-article][data-highlighted='true']"
    );
    expect(highlighted).toHaveLength(5);

    // Every card has an overflow-hidden mask and slide wrapper
    expect(container.querySelectorAll("[data-string-body]")).toHaveLength(12);
    expect(container.querySelectorAll("[data-string-slide]")).toHaveLength(12);

    // Exact 18 SVG strings (9 left + 9 right) matching 1-to-1 with 4x4px anchor dots
    const lines = container.querySelectorAll("[data-testid='string-line']");
    expect(lines).toHaveLength(18);
    expect(STRING_LINES).toHaveLength(18);

    const leftDots = container.querySelectorAll("[data-string-dot='left']");
    const rightDots = container.querySelectorAll("[data-string-dot='right']");
    expect(leftDots).toHaveLength(9);
    expect(rightDots).toHaveLength(9);

    // Every label is rendered cleanly
    STRING_NODES.forEach((node) => {
      expect(screen.getByText(node.label)).toBeInTheDocument();
    });

    // Strict typography & Tailwind v3 safety guardrails
    expect(container.innerHTML).not.toMatch(/text-\[(?:9|10)px\]/);
    expect(container.innerHTML).not.toMatch(/rounded-\[(?:2|3)px\]/);
    expect(container.innerHTML).not.toMatch(
      /(?:bg|border)-\[var\([^\]]+\)\]\//
    );
  });
});
