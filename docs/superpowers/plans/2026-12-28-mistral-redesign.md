# Fangga Portfolio Redesign (Latest Mistral AI Design System) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign `fangga-portfolio` (Next.js 14 App Router + Tailwind CSS 3 + TypeScript) using the **latest `mistral.ai` architectural editorial design system** and showcase Fa'iq Arya Dewangga's real published production apps (**MuslimPath**, **Kachimen / KCM**, **KokoroSensor**, **OpeLab / OPE職見Lab**, **QLola Mobile**) and KMP open-source libraries (**Volta**, **Kameleoon**), validated by a 4-subagent Mistral fidelity verification swarm.

**Architecture:** Single-source-of-truth design contract (`DESIGN.md` + `styles/tokens.css` mapped into `tailwind.config.ts`) driving a root-level Next.js App Router codebase (`app/`, `components/`, `data/`, `styles/`, `types/`). All icons, backgrounds, and graphic motifs use 100% free, license-clean sources (`next/font/google`: `Instrument Sans`, `Inter`, `DM Mono`; `lucide-react` MIT; custom original inline pixel/geometric SVGs & CSS drafting-arc/mosaic-grid patterns; verified assets in `public/assets/`).

**Tech Stack:** Next.js 14.2.5, React 18, TypeScript 5, Tailwind CSS 3.4.1, `lucide-react`, `framer-motion`, Vitest 2 + React Testing Library.

**Spec:** `DESIGN.md` (created in Task 1 from live `mistral.ai` system tokens & `fangga.my.id` audit).

## Global Constraints

- **Latest Mistral Light Palette (Default):** Primary `#fbfbf8`, Cream `#fafaf4` / `#f2f1e8`, Secondary `#f5f4ef`, Tertiary `#ebe9e0`, Primary Hairline `#e4e3de`, Secondary Hairline `#c9c9c4`, Primary Ink `#18181b` (zinc-900), Muted Ink `#52525b` / `#71717a`, Primary CTA fill `#09090b` (zinc-950) with `#ffffff` text.
- **Latest Mistral Dark Palette (`html.dark` — Steel):** Primary `#101013`, Secondary `#1a1a1e`, Tertiary & Primary Hairline `#27272b`, Secondary Hairline `#474754`, Primary Ink `#fafaf4`, Muted Ink `#a1a1aa`.
- **Inverted Band (`Go deeper.`):** Deep midnight navy `#151524` with `#31313a` hairlines and `#fafaf4` ink (in light mode; `#151524` / `#1a1a1e` crisp contrast in dark mode).
- **Signature Mistral Brand Accents:** Yellow `#ffaf01` / `#fec63a`, Amber `#ff8204`, Brand Orange `#fa500f`, Crimson `#e51300`, Raspberry `#c4001d` — strictly reserved for stepped hero geometric blocks, active rail markers, micro-badges, pixel mosaic framing, and the 5-band footer sunset stripe. Zero leftover legacy purple/indigo gradients (`#072038`, `#434B88`, `#575BA7`) or Memphis squiggle SVGs.
- **Geometry & Grid:** Persistent `1px` architectural hairline borders (`0px` structural corner radius on grid cells, navbar cells, logo strip cells, section bands, dark inverted cards). Interactive controls (`button`, pills, store badges, theme switcher) use `4px–8px` radius (`rounded-[6px]`).
- **Typography:** Display & Headings use `Instrument Sans` (`--font-display`, weight `500`, tracking `-0.02em` on Display/H1, `-0.01em` on H2 — NO heavy `font-extrabold`/`font-bold` generic headings). Body uses `Inter` (`--font-sans`, `16px/24px`, weight `400`). Technical metadata, indices, package IDs, tags, and code snippets use `DM Mono` (`--font-mono`).
- **Original Identity & Free Assets Only:** NEVER copy Mistral's `M` logo or pixel cat mascot. Use custom original pixel-`F` monogram, pixel chevron (`>`/`v`), drafting arcs with `4px` square vertices, `lucide-react` icons, and existing verified photos/logos in `public/assets/`.
- **Production Apps & Bug Parity:** Showcase **MuslimPath**, **Kachimen (KCM)**, **KokoroSensor**, **OpeLab (OPE職見Lab)**, **QLola Mobile (BRI)**, **Volta**, **Kameleoon**, and **Google HackFest (Stuntion)**. Fix all old bugs: broken `Kapas -> Tangkis` link, invisible mobile hamburger, missing `Work` nav item, inconsistent `Experiences`/`Experience`, low-contrast BRI/FOS logos, orphan 21st skill card, uncaptioned HackFest photo, and `2024` footer copyright.

## Review Focus

1. **NDA-safe schematic frame for restricted apps (`OpeLab` & enterprise flows)** renders clean architectural UI instead of broken/placeholder images. (Pinned in Task 4)
2. **Mobile (`390px`) hamburger & dark-mode icon contrast** stays `>= 4.5:1` with zero horizontal overflow. (Pinned in Task 3 & Task 7)
3. **Sticky-rail showcase synchronization & mobile horizontal collapse** works smoothly below the `48px` sticky navbar. (Pinned in Task 4)
4. **Visible external link affordance & unique verified URLs** (no hidden card links, no `Kapas -> Tangkis` regression). (Pinned in Task 2 & Task 5)
5. **Pre-hydration theme persistence (`System / Light / Dark`)** prevents FOUC and keeps company logos crisp on both themes. (Pinned in Task 1 & Task 5)

---

### Task 1: Design Contract (`DESIGN.md`), CSS Tokens, Tailwind Mapping & Theme System

**Files:**
- Create: `DESIGN.md`
- Create: `styles/tokens.css`
- Create: `components/theme/ThemeProvider.tsx`
- Create: `components/theme/ThemeToggle.tsx`
- Modify: `styles/globals.css`, `tailwind.config.ts`, `app/layout.tsx`
- Test: `tests/design-tokens.test.ts`, `tests/theme-toggle.test.tsx`

**Interfaces:**
- Produces:
  - CSS variables in `styles/tokens.css` for `:root` and `html.dark`
  - `ThemeMode = "system" | "light" | "dark"`
  - `ThemeProvider`, `useTheme()`, `getThemeInitScript(): string` in `components/theme/ThemeProvider.tsx`
  - `ThemeToggle()` in `components/theme/ThemeToggle.tsx`

- [ ] **Step 1:** Write failing tests in `tests/design-tokens.test.ts` (assert `#fbfbf8`, `#f5f4ef`, `#e4e3de`, `#fa500f`, `#151524`, `html.dark`, `#101013`, `--radius-structural: 0px`, no legacy `#434B88`/`#575BA7`) and `tests/theme-toggle.test.tsx` (assert clicking Dark/Light/System updates `document.documentElement.classList` and `localStorage["fangga-theme"]`).
- [ ] **Step 2:** Run `npx vitest run tests/design-tokens.test.ts tests/theme-toggle.test.tsx` to verify failure.
- [ ] **Step 3:** Create `DESIGN.md` (documenting latest Mistral tokens, typography, free asset sources, original pixel-`F` rules, and 4-agent audit criteria), `styles/tokens.css`, `components/theme/ThemeProvider.tsx`, `components/theme/ThemeToggle.tsx`; update `styles/globals.css`, `tailwind.config.ts` (`darkMode: "class"`, fontFamily variables, semantic token colors), and `app/layout.tsx` (`Instrument_Sans`, `Inter`, `DM_Mono` via `next/font/google`, pre-hydration theme script, clean metadata).
- [ ] **Step 4:** Run `npx vitest run tests/design-tokens.test.ts tests/theme-toggle.test.tsx` to verify PASS.
- [ ] **Step 5:** Commit.

### Task 2: Typed Domain Data (Shipped Apps, Experience, Capabilities, KMP OSS & Archive)

**Files:**
- Create: `data/portfolio.ts`
- Modify: `types/index.ts`
- Test: `data/portfolio.test.ts`

**Interfaces:**
- Produces: `ShippedApp`, `ExperienceItem`, `CapabilityGroup`, `OpenSourceAwardItem`, `ArchiveItem`, `HERO_DATA`, `TRUST_LOGOS`, `SHIPPED_APPS`, `EXPERIENCES`, `CAPABILITY_GROUPS`, `GO_DEEPER_ITEMS`, `ARCHIVE_ITEMS`, `SOCIAL_LINKS`, `RESUME_URL`.

- [ ] **Step 1:** Write failing `data/portfolio.test.ts` verifying: all 5 core shipped apps (`muslimpath`, `kachimen`, `kokorosensor`, `opelab`, `qlola`) present; every app has valid `visualMode` (`device` or `schematic`) with required fields; `EXPERIENCES` strictly sorted newest-first (`2025-08` BRI, `2025-06` Fata Organa Solusi with Kachimen/KokoroSensor/OpeLab, `2025-03` Stealth, `2024-02` PT Otak Kanan, `2023-08` Little Brain Boosters); `ARCHIVE_ITEMS` has zero duplicate GitHub URLs (`Kapas` fixed); `CAPABILITY_GROUPS` has exactly 3 balanced groups with no `VS Code`/`HTML` junior filler; `GO_DEEPER_ITEMS` includes `Volta`, `Kameleoon`, and `Google HackFest`.
- [ ] **Step 2:** Run `npx vitest run data/portfolio.test.ts` to verify failure.
- [ ] **Step 3:** Update `types/index.ts` and implement `data/portfolio.ts` with verified copy, Google Play links (`id.co.bri.biz.app.token`, `jp.co.cac.kachimen`, MuslimPath Play Store search/listing, GitHub `techie-labs/volta`, `techie-labs/kameleoon`, resume PDF `/assets/documents/Resume - Fa'iq Arya Dewangga.pdf` + Google Drive link).
- [ ] **Step 4:** Run `npx vitest run data/portfolio.test.ts` to verify PASS.
- [ ] **Step 5:** Commit.

### Task 3: Mistral Architectural Primitives, `48px` Hairline Navbar, Hero & Trust Logo Strip

**Files:**
- Create: `components/layout/PixelMotifs.tsx` (custom original pixel-`F` mark, pixel chevron, pixel compass/phone/terminal micro-icons, drafting arc SVG with 4px anchor vertices)
- Create: `components/layout/SunsetBand.tsx` (`hero-blocks` stepped squares + 45deg diamond accent & `footer-stripes` 5-band sunset gradient)
- Create: `components/layout/SiteNavbar.tsx` (`48px` sticky `1px`-cell navbar + high-contrast mobile drawer)
- Create: `components/sections/HeroSection.tsx` (latest Mistral editorial hero: centered `weight 500` `-0.02em` headline, drafting arcs, stepped orange/yellow/red corner geometry, 1 compact announcement pill)
- Create: `components/sections/TrustLogoStrip.tsx` (edge-to-edge `1px`-bordered partner/product cells)
- Test: `tests/navbar-hero.test.tsx`

**Interfaces:**
- Consumes: `HERO_DATA`, `TRUST_LOGOS`, `RESUME_URL` from `data/portfolio.ts`
- Produces: `SiteNavbar`, `HeroSection`, `TrustLogoStrip`, `PixelFMark`, `PixelChevron`, `DraftingArc`, `SunsetBand`

- [ ] **Step 1:** Write failing `tests/navbar-hero.test.tsx` asserting: desktop links `Work`, `Experience`, `Open Source`, `About`, `Contact` + CTA; mobile hamburger button has `aria-label="Toggle navigation menu"` and uses adaptive `text-[var(--ink-primary)]` (never hardcoded black on dark bg); drawer opens/closes cleanly; hero renders headline + announcement pill + zero Mistral trademark `M` or cat text.
- [ ] **Step 2:** Run `npx vitest run tests/navbar-hero.test.tsx` to verify failure.
- [ ] **Step 3:** Implement `PixelMotifs.tsx`, `SunsetBand.tsx`, `SiteNavbar.tsx`, `HeroSection.tsx`, `TrustLogoStrip.tsx`.
- [ ] **Step 4:** Run `npx vitest run tests/navbar-hero.test.tsx` to verify PASS.
- [ ] **Step 5:** Commit.

### Task 4: Sticky-Rail Shipped Apps Showcase (`MuslimPath`, `KCM`, `KokoroSensor`, `OpeLab`, `QLola`)

**Files:**
- Create: `components/sections/AppVisualFrame.tsx` (rich custom interactive mobile device UI preview & NDA-safe architectural schematic inside Mistral-style pixel-mosaic bordered frame)
- Create: `components/sections/ShippedWorkSection.tsx` (sticky vertical 5-item selector rail on desktop + horizontal pill rail on mobile, `1px` architectural grid split)
- Test: `tests/shipped-work.test.tsx`

**Interfaces:**
- Consumes: `SHIPPED_APPS`, `ShippedApp` from `data/portfolio.ts` & `types/index.ts`
- Produces: `ShippedWorkSection` (`id="work"`), `AppVisualFrame`

- [ ] **Step 1:** Write failing `tests/shipped-work.test.tsx` asserting: all 5 apps (`MuslimPath`, `Kachimen (KCM)`, `KokoroSensor`, `OpeLab (OPE職見Lab)`, `QLola Mobile`) appear in rail with `01`..`05`; clicking `OpeLab` switches active detail view and renders `data-testid="schematic-frame"`; external links have visible labels and `rel="noopener noreferrer"`.
- [ ] **Step 2:** Run `npx vitest run tests/shipped-work.test.tsx` to verify failure.
- [ ] **Step 3:** Implement `AppVisualFrame.tsx` (crafting crisp, authentic vector/UI phone previews for MuslimPath, Kachimen, KokoroSensor, QLola, and an architectural module schematic for OpeLab — zero broken/placeholder grey images!) and `ShippedWorkSection.tsx`.
- [ ] **Step 4:** Run `npx vitest run tests/shipped-work.test.tsx` to verify PASS.
- [ ] **Step 5:** Commit.

### Task 5: Tabbed Work Experience, Grouped Capabilities Matrix & About Editorial Band

**Files:**
- Create: `components/sections/ExperienceSection.tsx` (Mistral-style left vertical tab rail + right proof/impact panel with high-contrast adaptive logo containers & explicit Play Store/Website buttons)
- Create: `components/sections/CapabilitiesSection.tsx` (3-column `1px`-bordered capability matrix)
- Create: `components/sections/AboutEditorialSection.tsx` (clean 2-column editorial bio + captioned photo grid showcasing real photos `about1.jpeg`, `about2.jpg`, `gscprep2.jpg` with Google HackFest caption)
- Test: `tests/experience-capabilities.test.tsx`

**Interfaces:**
- Consumes: `EXPERIENCES`, `CAPABILITY_GROUPS`, `RESUME_URL` from `data/portfolio.ts`
- Produces: `ExperienceSection` (`id="experience"`), `CapabilitiesSection`, `AboutEditorialSection` (`id="about"`)

- [ ] **Step 1:** Write failing `tests/experience-capabilities.test.tsx` asserting: BRI is first, Fata Organa Solusi is second and displays Kachimen, KokoroSensor, OpeLab chips + explicit external link CTA; logo containers include high-contrast light plate classes; capabilities render 3 equal columns.
- [ ] **Step 2:** Run `npx vitest run tests/experience-capabilities.test.tsx` to verify failure.
- [ ] **Step 3:** Implement `ExperienceSection.tsx`, `CapabilitiesSection.tsx`, and `AboutEditorialSection.tsx`.
- [ ] **Step 4:** Run `npx vitest run tests/experience-capabilities.test.tsx` to verify PASS.
- [ ] **Step 5:** Commit.

### Task 6: Inverted `#151524` "Go Deeper" Band (KMP OSS & Awards), Compact Archive, Sunset Footer & Page Assembly

**Files:**
- Create: `components/sections/GoDeeperSection.tsx` (inverted `#151524` 3-column `1px`-divided band: Volta, Kameleoon with `DM Mono` code snippets, and Google HackFest Award)
- Create: `components/sections/ArchiveSection.tsx` (compact `1px`-bordered tabular list for earlier projects)
- Create: `components/layout/SiteFooter.tsx` (3-column directory, contact/CV CTA, custom pixel-`F` sitting flush on 5-band sunset stripe, `ThemeToggle`, dynamic year)
- Modify: `app/page.tsx`
- Test: `tests/homepage.test.tsx`

**Interfaces:**
- Consumes: all section components, `GO_DEEPER_ITEMS`, `ARCHIVE_ITEMS`, `SOCIAL_LINKS`, `ThemeToggle`, `SunsetBand`
- Produces: complete `app/page.tsx`

- [ ] **Step 1:** Write failing `tests/homepage.test.tsx` asserting: full page renders `#work`, `#experience`, `#open-source`, `#about`, `#contact`; `GoDeeperSection` uses inverted dark class and renders `Volta`, `Kameleoon`, `Google HackFest`; footer renders dynamic copyright year (`>= 2026`, not `2024`), `ThemeToggle`, and sunset band.
- [ ] **Step 2:** Run `npx vitest run tests/homepage.test.tsx` to verify failure.
- [ ] **Step 3:** Implement `GoDeeperSection.tsx`, `ArchiveSection.tsx`, `SiteFooter.tsx`, and assemble `app/page.tsx`.
- [ ] **Step 4:** Run `npx vitest run && npm run build` to verify all tests pass and Next.js production build succeeds cleanly.
- [ ] **Step 5:** Commit.

### Task 7: 4-Agent Verification Swarm (Mistral Design System & Character Audit)

Run local production server (`npm run build && npm run start -- -p 3000`) and dispatch 4 parallel specialist subagents:
1. **Token & Palette Auditor** (`research`)
2. **Typography, Grid & Geometry Auditor** (`research`)
3. **Live Browser Visual & Character Auditor** (`browser`, Model `flash` — inspect `1440×900`, `768×1024`, `390×844` in Light + Dark modes)
4. **Content, Authenticity & Link Auditor** (`research`)

Remediate all P0/P1 findings via implementer, re-run tests + build + browser re-check, and commit final polish.
