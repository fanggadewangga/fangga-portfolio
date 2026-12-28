# DESIGN.md — Editorial Technical Design Contract

This document is the binding design contract for Fa'iq Arya Dewangga's (Fangga) portfolio redesign, built around the latest Mistral AI architectural design language adapted to Fa'iq's original personal identity.

---

## 1. Color System & Semantic Tokens (`styles/tokens.css`)

### Light Theme (Default — `:root`)
| Token | Value | Role |
|---|---|---|
| `--surface-primary` | `#fbfbf8` | Primary editorial page canvas |
| `--surface-cream` | `#fafaf4` | Elevated warm card / editorial panel |
| `--surface-secondary` | `#f5f4ef` | Recessed section / secondary band |
| `--surface-tertiary` | `#ebe9e0` | Subtle fill / hover state / chip background |
| `--border-hairline` | `#e4e3de` | 1px structural architectural grid lines |
| `--border-secondary` | `#c9c9c4` | Emphasized divider / interactive control border |
| `--ink-primary` | `#18181b` | Primary headlines and body copy |
| `--ink-secondary` | `#3f3f46` | Supporting copy and metadata |
| `--ink-muted` | `#71717a` | Captions, indices, timestamps |
| `--cta-bg` | `#09090b` | Primary action button fill |
| `--cta-ink` | `#ffffff` | Primary action button label |

### Dark Theme (`html.dark` — Steel)
| Token | Value | Role |
|---|---|---|
| `--surface-primary` | `#101013` | Primary steel dark canvas |
| `--surface-cream` | `#141418` | Elevated dark card surface |
| `--surface-secondary` | `#1a1a1e` | Recessed dark section band |
| `--surface-tertiary` | `#27272b` | Subtle dark fill / hover state |
| `--border-hairline` | `#27272b` | 1px structural dark grid lines |
| `--border-secondary` | `#474754` | Emphasized dark divider / control border |
| `--ink-primary` | `#fafaf4` | Primary light-on-dark copy |
| `--ink-secondary` | `#e4e4e7` | Supporting dark-mode copy |
| `--ink-muted` | `#a1a1aa` | Muted dark-mode labels |
| `--cta-bg` | `#fafaf4` | High-contrast inverted button fill |
| `--cta-ink` | `#101013` | High-contrast button ink |

### Inverted Editorial Band (`Go deeper.`)
| Token | Value | Role |
|---|---|---|
| `--surface-invert` | `#151524` | Deep editorial navy-slate contrast band |
| `--border-invert` | `#31313a` | Hairline border inside inverted band |
| `--ink-invert` | `#fafaf4` | Primary text inside inverted band |
| `--ink-invert-muted` | `#a1a1aa` | Secondary text inside inverted band |

### Signature Mistral 6-Step Warm Accent Spectrum
| Token | Value | Role |
|---|---|---|
| `--accent-yellow` | `#ffaf01` | Spectrum step 1 (highlight) |
| `--accent-gold` | `#fec63a` | Spectrum step 2 |
| `--accent-amber` | `#ff8204` | Spectrum step 3 |
| `--accent-orange` | `#fa500f` | Primary signature accent (step 4) |
| `--accent-crimson` | `#e51300` | Spectrum step 5 |
| `--accent-raspberry` | `#c4001d` | Spectrum step 6 |

> **Strictly Forbidden Legacy Colors:** Zero legacy purple/indigo gradients (`#072038`, `#434B88`, `#575BA7`, `#434a88`) anywhere in CSS, Tailwind config, or components.

---

## 2. Geometry & Structural Grid

- `--radius-structural: 0px` — All structural containers, editorial sections, hairline grids, and architectural panels use sharp `0px` corners.
- `--radius-control: 6px` — Interactive controls (buttons, segmented theme toggle, filter pills, inputs).
- `--radius-sm: 4px` — Compact badges and inline code tags.
- `--radius-lg: 8px` — Modal sheets and floating overlays.
- Structural rhythm relies on `1px` hairline borders (`--border-hairline`) rather than heavy drop shadows.

---

## 3. Typography (`next/font/google`)

All typefaces are 100% free, self-hosted via `next/font/google` with zero external CDN dependencies:

| Role | Font Family | CSS Variable | Weights |
|---|---|---|---|
| Display / Headings | `Instrument Sans` | `--font-display` | `400`, `500`, `600` |
| Body / UI | `Inter` | `--font-sans` | Variable / regular–semibold |
| Technical / Indices / Metadata | `DM Mono` | `--font-mono` | `400`, `500` |

---

## 4. Theme System (`System / Light / Dark`)

- Persistence key: `localStorage["fangga-theme"]` storing `"system" | "light" | "dark"`.
- Pre-hydration inline script (`getThemeInitScript()`) injected in `app/layout.tsx` `<head>` before first paint to eliminate Flash of Unstyled Content (FOUC).
- Dark mode toggles `.dark` on `document.documentElement` (`tailwind.config.ts` uses `darkMode: "class"`).
- `ThemeToggle` provides accessible segmented controls (`System`, `Light`, `Dark`) with `aria-pressed` state and instant OS media-query reactivity in `System` mode.

---

## 5. Original Identity & 100% Free License-Clean Asset Policy

1. **Original Brand Mark (`pixel-F`):**
   - Dewangga's personal monogram is an original geometric **pixel-`F`** SVG constructed on a crisp pixel grid using the 6-step warm accent palette (`#ffaf01` → `#c4001d`) or monochrome ink.
   - **Strictly Forbidden:** Never copy, trace, or adapt Mistral AI's `M` logo or Mistral's pixel cat mascot. All geometric marks, drafting-arc SVGs, and pixel illustrations must be original to Fa'iq Arya Dewangga (Fangga).
2. **Fonts:** `next/font/google` (`Instrument Sans`, `Inter`, `DM Mono`) — SIL Open Font License (100% free).
3. **Icons:** `lucide-react` (MIT License) for all UI iconography.
4. **Media & Photography:** Only real, verified repository assets stored under `public/assets/` (project screenshots, personal photos, verified icons). No unverified remote URLs or paid stock assets.

---

## 6. Four-Agent Audit Criteria

Every major milestone is reviewed against four independent audit lenses:

1. **Visual Design & Mistral Fidelity:** Warm `#fbfbf8` light canvas, `#101013` steel dark canvas, `#151524` inverted band, `1px` hairlines, `0px` structural geometry, disciplined `#fa500f` accent usage, and zero legacy purple/indigo gradients.
2. **Engineering & Accessibility:** Strict TypeScript (`tsc --noEmit`), zero hydration mismatches, keyboard-accessible controls with visible focus states, WCAG AA contrast in both light and dark modes, and `prefers-reduced-motion` support.
3. **Content & Originality:** Authentic Fa'iq Arya Dewangga copy, verified project/experience data, original pixel-`F` and drafting-arc artwork, and zero copied Mistral brand marks.
4. **Verification & Performance:** Passing Vitest unit/component suites, clean `next build`, optimized `next/font` and `next/image` usage, and no horizontal overflow (`overflow-x-clip`).
