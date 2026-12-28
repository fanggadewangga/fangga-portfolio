import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const rootDir = process.cwd();

function readProjectFile(relativePath: string): string {
  return fs.readFileSync(path.join(rootDir, relativePath), "utf8");
}

describe("Mistral design tokens & contract", () => {
  it("defines WCAG AA light, dark, inverted, invariant, accent, and geometry tokens in styles/tokens.css", () => {
    const tokensCss = readProjectFile("styles/tokens.css");

    // Light theme (default :root)
    expect(tokensCss).toContain(":root");
    expect(tokensCss).toContain("--surface-primary: #fbfbf8;");
    expect(tokensCss).toContain("--surface-cream: #fafaf4;");
    expect(tokensCss).toContain("--surface-secondary: #f5f4ef;");
    expect(tokensCss).toContain("--surface-tertiary: #ebe9e0;");
    expect(tokensCss).toContain("--surface-brand: #d93f14;");
    expect(tokensCss).toContain("--surface-brand-border: #b32f0b;");
    expect(tokensCss).toContain("--surface-warm-tint: #fff4d2;");
    expect(tokensCss).toContain("--surface-orange-tint: #f5ece0;");
    expect(tokensCss).toContain("--surface-sand: #f2f1e8;");
    expect(tokensCss).toContain("--surface-showcase: #f5f4ef;");
    expect(tokensCss).toContain("--surface-logo-plate: #fafaf4;");
    expect(tokensCss).toContain("--border-hairline: #e4e3de;");
    expect(tokensCss).toContain("--border-secondary: #c9c9c4;");
    expect(tokensCss).toContain("--ink-primary: #18181b;");
    expect(tokensCss).toContain("--ink-secondary: #3f3f46;");
    expect(tokensCss).toContain("--ink-muted: #63636c;");
    expect(tokensCss).toContain("--ink-accent: #c23906;");
    expect(tokensCss).toContain("--ink-on-accent: #18181b;");
    expect(tokensCss).toContain("--cta-bg: #09090b;");
    expect(tokensCss).toContain("--cta-ink: #ffffff;");

    // Dark theme (html.dark — Steel)
    expect(tokensCss).toContain("html.dark");
    expect(tokensCss).toContain("--surface-primary: #101013;");
    expect(tokensCss).toContain("--surface-cream: #141418;");
    expect(tokensCss).toContain("--surface-secondary: #1a1a1e;");
    expect(tokensCss).toContain("--surface-tertiary: #27272b;");
    expect(tokensCss).toContain("--surface-brand: #c8320e;");
    expect(tokensCss).toContain("--surface-brand-border: #992408;");
    expect(tokensCss).toContain("--surface-warm-tint: #1d1912;");
    expect(tokensCss).toContain("--surface-orange-tint: #261b15;");
    expect(tokensCss).toContain("--surface-sand: #16161a;");
    expect(tokensCss).toContain("--surface-showcase: #1a1a1e;");
    expect(tokensCss).toContain("--border-hairline: #27272b;");
    expect(tokensCss).toContain("--border-secondary: #474754;");
    expect(tokensCss).toContain("--ink-primary: #fafaf4;");
    expect(tokensCss).toContain("--ink-secondary: #e4e4e7;");
    expect(tokensCss).toContain("--ink-muted: #a1a1aa;");
    expect(tokensCss).toContain("--ink-accent: #fa500f;");
    expect(tokensCss).toContain("--cta-bg: #fafaf4;");
    expect(tokensCss).toContain("--cta-ink: #101013;");

    // Inverted band ("Open Source · Desktop & KMP")
    expect(tokensCss).toContain("--surface-invert: #151524;");
    expect(tokensCss).toContain("--surface-invert-hover: #1a1a2c;");
    expect(tokensCss).toContain("--surface-invert-code: #0d0d17;");
    expect(tokensCss).toContain("--surface-invert-chip: #1e1e30;");
    expect(tokensCss).toContain("--border-invert: #31313a;");
    expect(tokensCss).toContain("--ink-invert: #fafaf4;");
    expect(tokensCss).toContain("--ink-invert-secondary: #e4e4e7;");
    expect(tokensCss).toContain("--ink-invert-muted: #a1a1aa;");

    // Signature Mistral accents
    expect(tokensCss).toContain("--accent-yellow: #ffaf01;");
    expect(tokensCss).toContain("--accent-gold: #fec63a;");
    expect(tokensCss).toContain("--accent-amber: #ff8204;");
    expect(tokensCss).toContain("--accent-orange: #fa500f;");
    expect(tokensCss).toContain("--accent-crimson: #e51300;");
    expect(tokensCss).toContain("--accent-raspberry: #c4001d;");

    // Geometry & Sticky Rail Coordination
    expect(tokensCss).toContain("--radius-structural: 0px;");
    expect(tokensCss).toContain("--radius-control: 6px;");
    expect(tokensCss).toContain("--radius-sm: 4px;");
    expect(tokensCss).toContain("--radius-lg: 8px;");
    expect(tokensCss).toContain("--sticky-rail-top: 3rem;");
  });

  it("imports tokens.css in styles/globals.css, uses standalone translate for kinetic-float, stepped crane, grain overlay, and reduced-motion marquee fallback", () => {
    const globalsCss = readProjectFile("styles/globals.css");

    expect(globalsCss).toMatch(/@import\s+["']\.\/tokens\.css["'];/);
    expect(globalsCss).toContain("scroll-padding-top: 3rem;");
    expect(globalsCss).toContain("var(--font-code), var(--font-mono)");
    expect(globalsCss).toContain("background-color: var(--accent-yellow);");
    expect(globalsCss).toContain("color: #18181b;");
    expect(globalsCss).toContain(".brand-grain-overlay");
    expect(globalsCss).toContain("translate: 0 -4px;");
    expect(globalsCss).toContain("transform-box: fill-box;");
    expect(globalsCss).toContain("transform-origin: top center;");
    expect(globalsCss).toContain("steps(4, end)");
    expect(globalsCss).toContain(".trust-marquee-wrapper {\n    overflow-x: auto;");
    expect(globalsCss).toContain('[data-testid="trust-marquee-clone"] {\n    display: none;');

    // Legacy & removed competing HUD CSS must be absent
    expect(globalsCss.toLowerCase()).not.toContain("#072038");
    expect(globalsCss.toLowerCase()).not.toContain("#434b88");
    expect(globalsCss.toLowerCase()).not.toContain("#575ba7");
    expect(globalsCss).not.toContain(".hero-bg");
    expect(globalsCss).not.toContain(".marquee");
    expect(globalsCss).not.toContain(".mistral-spectrum-bar");
    expect(globalsCss).not.toContain("hero-node-glide");
    expect(globalsCss).not.toContain("hero-bar-wave");
    expect(globalsCss).not.toContain("hero-reticle-spin");
  });

  it("loads Space_Mono (--font-mono), DM_Mono (--font-code), Instrument_Sans (400/500), and Inter in app/layout.tsx", () => {
    const layoutTsx = readProjectFile("app/layout.tsx");
    const faviconSvg = readProjectFile("public/assets/icons/pixel-f-favicon.svg");

    expect(layoutTsx).toContain("Space_Mono");
    expect(layoutTsx).toContain("DM_Mono");
    expect(layoutTsx).toContain('variable: "--font-mono"');
    expect(layoutTsx).toContain('variable: "--font-code"');
    expect(layoutTsx).toContain('weight: ["400", "500"]');
    expect(layoutTsx).not.toContain('"600"');
    expect(layoutTsx).toContain(
      "Fa'iq Arya Dewangga (Fangga) — Software & Mobile Engineer"
    );
    expect(layoutTsx).not.toContain("Dewangga Putra");
    expect(layoutTsx).toContain("/assets/icons/pixel-f-favicon.svg");
    expect(layoutTsx).not.toContain("logo-dark.svg");
    expect(layoutTsx).not.toContain("<main");

    expect(faviconSvg).toContain("#ffaf01");
    expect(faviconSvg).toContain("#ff8204");
    expect(faviconSvg).toContain("#fa500f");
    expect(faviconSvg).toContain("#e51300");
  });

  it("maps darkMode class, font variables (including code), semantic tokens, and removes legacy marquee keyframes in tailwind.config.ts", () => {
    const tailwindConfig = readProjectFile("tailwind.config.ts");

    expect(tailwindConfig).toMatch(/darkMode:\s*["']class["']/);
    expect(tailwindConfig).toContain("--font-display");
    expect(tailwindConfig).toContain("--font-sans");
    expect(tailwindConfig).toContain("--font-mono");
    expect(tailwindConfig).toContain("--font-code");
    expect(tailwindConfig).toContain("var(--surface-primary)");
    expect(tailwindConfig).toContain("var(--surface-brand)");
    expect(tailwindConfig).toContain("var(--surface-logo-plate)");
    expect(tailwindConfig).toContain("var(--ink-accent)");
    expect(tailwindConfig).toContain("var(--accent-orange)");
    expect(tailwindConfig.toLowerCase()).not.toContain("#434a88");
    expect(tailwindConfig).not.toContain("marquee2");
  });

  it("hoists a single MotionConfig in ThemeProvider and removes redundant wrappers from MistralMotion", () => {
    const themeProviderTsx = readProjectFile("components/theme/ThemeProvider.tsx");
    const mistralMotionTsx = readProjectFile("components/motion/MistralMotion.tsx");

    expect(themeProviderTsx).toContain('<MotionConfig reducedMotion="user">');
    expect(mistralMotionTsx).not.toMatch(/import[^;]*MotionConfig/);
    expect(mistralMotionTsx).not.toContain("</MotionConfig>");
    expect(mistralMotionTsx).toContain("export const MISTRAL_EASE");
    expect(mistralMotionTsx).toContain("duration: 0.12");
    expect(mistralMotionTsx).toContain("duration: 0.2");
  });

  it("documents design contract, Space Mono / DM Mono typography, Mistral /brand/ rules, and original pixel-F policy in DESIGN.md", () => {
    const designDoc = readProjectFile("DESIGN.md");

    expect(designDoc).toContain("#fbfbf8");
    expect(designDoc).toContain("#101013");
    expect(designDoc).toContain("#fa500f");
    expect(designDoc).toContain("#151524");
    expect(designDoc).toContain("#63636c");
    expect(designDoc).toContain("#c23906");
    expect(designDoc).toContain("#d93f14");
    expect(designDoc).toContain("Instrument Sans");
    expect(designDoc).toContain("Inter");
    expect(designDoc).toContain("Space Mono");
    expect(designDoc).toContain("DM Mono");
    expect(designDoc).toContain("mistral.ai/brand/");
    expect(designDoc).toMatch(/pixel-`?F`?/i);
    expect(designDoc).toMatch(/lucide-react/i);
  });
});
