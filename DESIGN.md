# DESIGN.md — Editorial Technical Design Contract

This document is the binding design contract for Fa'iq Arya Dewangga's (Fangga) portfolio redesign, aligned with the official Mistral AI brand guide (`https://mistral.ai/brand/`) and adapted strictly to Fa'iq's original personal identity.

---

## 1. Color System & Semantic Tokens (`styles/tokens.css`)

### Light Theme (Default — `:root`)
| Token | Value | Role |
|---|---|---|
| `--surface-primary` | `#fbfbf8` | Primary editorial page canvas |
| `--surface-cream` | `#fafaf4` | Elevated warm card / editorial panel |
| `--surface-secondary` | `#f5f4ef` | Recessed section / secondary band |
| `--surface-tertiary` | `#ebe9e0` | Subtle fill / hover state / chip background |
| `--surface-brand` | `#d93f14` | Full-bleed brand banner (4.55:1+ WCAG AA with `#ffffff` ink) |
| `--surface-brand-border` | `#b32f0b` | Brand banner structural border |
| `--surface-warm-tint` | `#fff4d2` | Kinetic statement warm band |
| `--surface-orange-tint` | `#f5ece0` | Active rail warm parchment highlight |
| `--surface-sand` | `#f2f1e8` | Sand alternating section band |
| `--surface-showcase` | `#f5f4ef` | Preview well warm parchment surface |
| `--surface-logo-plate` | `#fafaf4` | Invariant light plate for external brand logos |
| `--border-hairline` | `#e4e3de` | 1px structural architectural grid lines |
| `--border-secondary` | `#c9c9c4` | Emphasized divider / interactive control border |
| `--ink-primary` | `#18181b` | Primary headlines and body copy |
| `--ink-secondary` | `#3f3f46` | Supporting copy and metadata |
| `--ink-muted` | `#63636c` | Captions, indices, timestamps (>= 5.2:1 WCAG AA on light surfaces) |
| `--ink-accent` | `#c23906` | Accessible accent label ink (5.22:1 on `#fbfbf8`) |
| `--ink-on-accent` | `#18181b` | Dark ink on warm yellow/gold badges |
| `--cta-bg` | `#09090b` | Primary action button fill |
| `--cta-ink` | `#ffffff` | Primary action button label |

### Dark Theme (`html.dark` — Steel)
| Token | Value | Role |
|---|---|---|
| `--surface-primary` | `#101013` | Primary steel dark canvas |
| `--surface-cream` | `#141418` | Elevated dark card surface |
| `--surface-secondary` | `#1a1a1e` | Recessed dark section band |
| `--surface-tertiary` | `#27272b` | Subtle dark fill / hover state |
| `--surface-brand` | `#c8320e` | Dark-mode brand banner (5.36:1 with `#ffffff` ink) |
| `--surface-brand-border` | `#992408` | Dark-mode brand banner border |
| `--surface-warm-tint` | `#1d1912` | Dark warm statement band |
| `--surface-orange-tint` | `#261b15` | Dark active rail warm highlight |
| `--surface-sand` | `#16161a` | Dark alternating section band |
| `--surface-showcase` | `#1a1a1e` | Dark preview well surface |
| `--border-hairline` | `#27272b` | 1px structural dark grid lines |
| `--border-secondary` | `#474754` | Emphasized dark divider / control border |
| `--ink-primary` | `#fafaf4` | Primary light-on-dark copy |
| `--ink-secondary` | `#e4e4e7` | Supporting dark-mode copy |
| `--ink-muted` | `#a1a1aa` | Muted dark-mode labels |
| `--ink-accent` | `#fa500f` | Accessible dark-mode accent label ink (5.63:1 on `#101013`) |
| `--cta-bg` | `#fafaf4` | High-contrast inverted button fill |
| `--cta-ink` | `#101013` | High-contrast button ink |

### Inverted Editorial Band (`Open Source · Desktop & KMP`)
| Token | Value | Role |
|---|---|---|
| `--surface-invert` | `#151524` | Deep editorial navy-slate contrast band |
| `--surface-invert-hover` | `#1a1a2c` | Hover fill inside inverted band |
| `--surface-invert-code` | `#0d0d17` | Code block surface inside inverted band |
| `--surface-invert-chip` | `#1e1e30` | Stack chip fill inside inverted band |
| `--border-invert` | `#31313a` | Hairline border inside inverted band |
| `--ink-invert` | `#fafaf4` | Primary text inside inverted band |
| `--ink-invert-secondary` | `#e4e4e7` | Supporting text & code ink inside inverted band |
| `--ink-invert-muted` | `#a1a1aa` | Muted metadata inside inverted band |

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

## 2. Official Mistral `/brand/` Structural & Editorial Rules

- **Continuous Architectural Rails:** Every `max-w-7xl` container carries continuous `xl:border-x xl:border-[var(--border-hairline)]` (or `xl:border-[var(--border-invert)]` inside inverted bands) with uniform `px-6 sm:px-10` outer gutters.
- **Editorial Headline Discipline:** All numbered section H2s use sentence-case copy ending with a crisp period, uniform `py-14 sm:py-16` header bands, `mt-3`, and `text-[30px] md:text-[44px] leading-[1.08] tracking-[-0.015em]`.
- **11px Monospace Floor:** All `Space Mono` badges, eyebrows, and metadata enforce an `11px` (`text-[11px]`) strict minimum size — zero `9px` or `10px` micro-text.
- **Textured Brand Banner:** Full-bleed `--surface-brand` CTA surfaces layer an inline SVG data-URI film-grain noise texture (`.brand-grain-overlay`) over the WCAG AA deepened orange fill.
- **Geometry:**
  - `--radius-structural: 0px` — All structural containers, editorial sections, hairline grids, and architectural panels use sharp `0px` corners.
  - `--radius-control: 6px` — Interactive controls (buttons, segmented theme toggle, filter pills, inputs).
  - `--radius-sm: 4px` — Compact badges and inline code tags.
  - `--radius-lg: 8px` — Modal sheets and floating overlays.
- **Stepped Pixel Precision:** All geometric pixel marks and sprites snap to integer SVG coordinates with `shapeRendering="crispEdges"` and stepped `steps(n, end)` keyframes.

---

## 3. Typography (`next/font/google`)

All typefaces are 100% free, self-hosted via `next/font/google` with zero external CDN dependencies:

| Role | Font Family | CSS Variable | Weights |
|---|---|---|---|
| Display / Headings | `Instrument Sans` | `--font-display` | `400`, `500` |
| Body / UI | `Inter` | `--font-sans` | Variable / regular–semibold |
| Eyebrows / Indices / Badges | `Space Mono` | `--font-mono` | `400`, `700` |
| Code Blocks & Snippets | `DM Mono` | `--font-code` | `400`, `500` |

---

## 4. Theme System (`System / Light / Dark`)

- Persistence key: `localStorage["fangga-theme"]` storing `"system" | "light" | "dark"`.
- Pre-hydration inline script (`getThemeInitScript()`) injected in `app/layout.tsx` `<head>` before first paint to eliminate Flash of Unstyled Content (FOUC).
- Dark mode toggles `.dark` on `document.documentElement` (`tailwind.config.ts` uses `darkMode: "class"`).
- `ThemeToggle` provides accessible segmented controls (`System`, `Light`, `Dark`) with `aria-pressed` state and instant OS media-query reactivity in `System` mode.
- One top-level `<MotionConfig reducedMotion="user">` is hoisted in `ThemeProvider.tsx`.

---

## 5. Trademark-Clean Original Fangga Identity & 100% Free Asset Policy

1. **Original Brand Mark (`pixel-F`):**
   - Fa'iq Arya Dewangga's personal monogram is an original integer-grid geometric **pixel-`F`** SVG (`viewBox="0 0 16 20"`, flush `viewBox="2 2 12 16"`) using the 4 warm brand stops (`#ffaf01` → `#e51300`) or monochrome ink.
   - **Strictly Forbidden:** Never copy, trace, or adapt Mistral AI's `M` logo, wordmark, or pixel cat mascot. All pixel sprites (inline mobile device, mechanical crane claw, launchpad, compiler orbit, footer compass) and architectural motifs are 100% original to Fangga.
2. **Fonts:** `next/font/google` (`Instrument Sans`, `Inter`, `Space Mono`, `DM Mono`) — SIL Open Font License (100% free).
3. **Icons:** `lucide-react` (MIT License) for all UI iconography.
4. **Media & Photography:** Only real, verified repository assets stored under `public/assets/` (project screenshots, personal photos, verified icons). No unverified remote URLs or paid stock assets.
