import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        "7xl": "1760px",
      },
      fontFamily: {
        display: [
          "var(--font-display)",
          "var(--font-sans)",
          "system-ui",
          "sans-serif",
        ],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
        code: [
          "var(--font-code)",
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      colors: {
        surface: {
          primary: "var(--surface-primary)",
          cream: "var(--surface-cream)",
          secondary: "var(--surface-secondary)",
          tertiary: "var(--surface-tertiary)",
          brand: "var(--surface-brand)",
          "warm-tint": "var(--surface-warm-tint)",
          "orange-tint": "var(--surface-orange-tint)",
          sand: "var(--surface-sand)",
          showcase: "var(--surface-showcase)",
          "logo-plate": "var(--surface-logo-plate)",
          invert: "var(--surface-invert)",
          "invert-hover": "var(--surface-invert-hover)",
          "invert-code": "var(--surface-invert-code)",
          "invert-chip": "var(--surface-invert-chip)",
        },
        border: {
          hairline: "var(--border-hairline)",
          secondary: "var(--border-secondary)",
          brand: "var(--surface-brand-border)",
          invert: "var(--border-invert)",
        },
        ink: {
          primary: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          muted: "var(--ink-muted)",
          accent: "var(--ink-accent)",
          "on-accent": "var(--ink-on-accent)",
          invert: "var(--ink-invert)",
          "invert-secondary": "var(--ink-invert-secondary)",
          "invert-muted": "var(--ink-invert-muted)",
        },
        cta: {
          bg: "var(--cta-bg)",
          ink: "var(--cta-ink)",
        },
        accent: {
          yellow: "var(--accent-yellow)",
          gold: "var(--accent-gold)",
          amber: "var(--accent-amber)",
          orange: "var(--accent-orange)",
          crimson: "var(--accent-crimson)",
          raspberry: "var(--accent-raspberry)",
        },
      },
      borderRadius: {
        structural: "var(--radius-structural)",
        control: "var(--radius-control)",
        "token-sm": "var(--radius-sm)",
        "token-lg": "var(--radius-lg)",
      },
    },
  },
  plugins: [],
};

export default config;
