import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const rootDir = process.cwd();

function readProjectFile(relativePath: string): string {
  return fs.readFileSync(path.join(rootDir, relativePath), "utf8");
}

describe("Mistral design tokens & contract", () => {
  it("defines required light, dark, inverted, accent, and geometry tokens in styles/tokens.css", () => {
    const tokensCss = readProjectFile("styles/tokens.css");

    // Light theme (default :root)
    expect(tokensCss).toContain(":root");
    expect(tokensCss).toContain("--surface-primary: #fbfbf8;");
    expect(tokensCss).toContain("--surface-cream: #fafaf4;");
    expect(tokensCss).toContain("--surface-secondary: #f5f4ef;");
    expect(tokensCss).toContain("--surface-tertiary: #ebe9e0;");
    expect(tokensCss).toContain("--surface-brand: #ff5229;");
    expect(tokensCss).toContain("--surface-brand-border: #de4408;");
    expect(tokensCss).toContain("--surface-warm-tint: #fff4d2;");
    expect(tokensCss).toContain("--surface-orange-tint: #ffdccf;");
    expect(tokensCss).toContain("--surface-sand: #f2f1e8;");
    expect(tokensCss).toContain("--surface-showcase: #fff0eb;");
    expect(tokensCss).toContain("--border-hairline: #e4e3de;");
    expect(tokensCss).toContain("--border-secondary: #c9c9c4;");
    expect(tokensCss).toContain("--ink-primary: #18181b;");
    expect(tokensCss).toContain("--ink-secondary: #3f3f46;");
    expect(tokensCss).toContain("--ink-muted: #71717a;");
    expect(tokensCss).toContain("--cta-bg: #09090b;");
    expect(tokensCss).toContain("--cta-ink: #ffffff;");

    // Dark theme (html.dark — Steel)
    expect(tokensCss).toContain("html.dark");
    expect(tokensCss).toContain("--surface-primary: #101013;");
    expect(tokensCss).toContain("--surface-cream: #141418;");
    expect(tokensCss).toContain("--surface-secondary: #1a1a1e;");
    expect(tokensCss).toContain("--surface-tertiary: #27272b;");
    expect(tokensCss).toContain("--surface-brand: #d93f1a;");
    expect(tokensCss).toContain("--surface-brand-border: #a82e12;");
    expect(tokensCss).toContain("--surface-warm-tint: #1d1912;");
    expect(tokensCss).toContain("--surface-orange-tint: #2b1812;");
    expect(tokensCss).toContain("--surface-sand: #16161a;");
    expect(tokensCss).toContain("--surface-showcase: #1c1514;");
    expect(tokensCss).toContain("--border-hairline: #27272b;");
    expect(tokensCss).toContain("--border-secondary: #474754;");
    expect(tokensCss).toContain("--ink-primary: #fafaf4;");
    expect(tokensCss).toContain("--ink-secondary: #e4e4e7;");
    expect(tokensCss).toContain("--ink-muted: #a1a1aa;");
    expect(tokensCss).toContain("--cta-bg: #fafaf4;");
    expect(tokensCss).toContain("--cta-ink: #101013;");

    // Inverted band ("Go deeper.")
    expect(tokensCss).toContain("--surface-invert: #151524;");
    expect(tokensCss).toContain("--border-invert: #31313a;");
    expect(tokensCss).toContain("--ink-invert: #fafaf4;");
    expect(tokensCss).toContain("--ink-invert-muted: #a1a1aa;");

    // Signature Mistral accents
    expect(tokensCss).toContain("--accent-yellow: #ffaf01;");
    expect(tokensCss).toContain("--accent-gold: #fec63a;");
    expect(tokensCss).toContain("--accent-amber: #ff8204;");
    expect(tokensCss).toContain("--accent-orange: #fa500f;");
    expect(tokensCss).toContain("--accent-crimson: #e51300;");
    expect(tokensCss).toContain("--accent-raspberry: #c4001d;");

    // Geometry
    expect(tokensCss).toContain("--radius-structural: 0px;");
    expect(tokensCss).toContain("--radius-control: 6px;");
    expect(tokensCss).toContain("--radius-sm: 4px;");
    expect(tokensCss).toContain("--radius-lg: 8px;");
  });

  it("imports tokens.css in styles/globals.css, configures scroll-padding-top & WCAG selection, and removes legacy CSS", () => {
    const globalsCss = readProjectFile("styles/globals.css");

    expect(globalsCss).toMatch(/@import\s+["']\.\/tokens\.css["'];/);
    expect(globalsCss).toContain("scroll-padding-top: 3rem;");
    expect(globalsCss).toContain("background-color: var(--accent-yellow);");
    expect(globalsCss).toContain("color: #18181b;");
    expect(globalsCss.toLowerCase()).not.toContain("#072038");
    expect(globalsCss.toLowerCase()).not.toContain("#434b88");
    expect(globalsCss.toLowerCase()).not.toContain("#575ba7");
    expect(globalsCss).not.toContain(".hero-bg");
    expect(globalsCss).not.toContain(".marquee");
    expect(globalsCss).not.toContain(".mistral-spectrum-bar");
  });

  it("configures accurate Fa'iq Arya Dewangga metadata, pixel-F favicon, and proper landmark hierarchy in app/layout.tsx", () => {
    const layoutTsx = readProjectFile("app/layout.tsx");
    const faviconSvg = readProjectFile("public/assets/icons/pixel-f-favicon.svg");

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

  it("maps darkMode class, font variables, and semantic tokens in tailwind.config.ts", () => {
    const tailwindConfig = readProjectFile("tailwind.config.ts");

    expect(tailwindConfig).toMatch(/darkMode:\s*["']class["']/);
    expect(tailwindConfig).toContain("--font-display");
    expect(tailwindConfig).toContain("--font-sans");
    expect(tailwindConfig).toContain("--font-mono");
    expect(tailwindConfig).toContain("var(--surface-primary)");
    expect(tailwindConfig).toContain("var(--accent-orange)");
    expect(tailwindConfig.toLowerCase()).not.toContain("#434a88");
  });

  it("documents design contract, free asset policy, and original pixel-F rules in DESIGN.md", () => {
    const designDoc = readProjectFile("DESIGN.md");

    expect(designDoc).toContain("#fbfbf8");
    expect(designDoc).toContain("#101013");
    expect(designDoc).toContain("#fa500f");
    expect(designDoc).toContain("#151524");
    expect(designDoc).toContain("Instrument Sans");
    expect(designDoc).toContain("Inter");
    expect(designDoc).toContain("DM Mono");
    expect(designDoc).toMatch(/pixel-`?F`?/i);
    expect(designDoc).toMatch(/lucide-react/i);
  });
});
