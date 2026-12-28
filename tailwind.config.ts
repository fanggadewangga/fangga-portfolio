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
      fontFamily: {
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        surface: {
          primary: "var(--surface-primary)",
          cream: "var(--surface-cream)",
          secondary: "var(--surface-secondary)",
          tertiary: "var(--surface-tertiary)",
          invert: "var(--surface-invert)",
        },
        border: {
          hairline: "var(--border-hairline)",
          secondary: "var(--border-secondary)",
          invert: "var(--border-invert)",
        },
        ink: {
          primary: "var(--ink-primary)",
          secondary: "var(--ink-secondary)",
          muted: "var(--ink-muted)",
          invert: "var(--ink-invert)",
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
      animation: {
        marquee: "marquee 25s linear infinite",
        marquee2: "marquee2 25s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        marquee2: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
