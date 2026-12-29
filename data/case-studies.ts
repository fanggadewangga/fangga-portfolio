import {
  FREELANCE_PROJECTS,
  OPEN_SOURCE_LIBRARIES,
  SHIPPED_APPS,
} from "@/data/portfolio";
import type {
  CaseStudyScreen,
  FreelanceProjectItem,
  OpenSourceAwardItem,
  ProjectCaseStudy,
  ShippedApp,
} from "@/types";

const APP_MAP: Record<string, ShippedApp> = Object.fromEntries(
  SHIPPED_APPS.map((app) => [app.id, app])
);

const FREELANCE_MAP: Record<string, FreelanceProjectItem> = Object.fromEntries(
  FREELANCE_PROJECTS.map((item) => [item.id, item])
);

const OSS_MAP: Record<string, OpenSourceAwardItem> = Object.fromEntries(
  OPEN_SOURCE_LIBRARIES.map((item) => [item.id, item])
);

function mapStoreScreenshots(
  app: ShippedApp,
  labels: string[]
): CaseStudyScreen[] {
  return app.storeListing.screenshots.map((imagePath, idx) => ({
    id: `${app.id}-screen-${idx + 1}`,
    label: labels[idx] ?? `Screen ${idx + 1}`,
    imagePath,
    alt: `${app.name} store screenshot ${idx + 1}`,
  }));
}

const qlola = APP_MAP.qlola;
const kachimen = APP_MAP.kachimen;
const kokorosensor = APP_MAP.kokorosensor;
const opelab = APP_MAP.opelab;
const muslimpath = APP_MAP.muslimpath;
const nifia = FREELANCE_MAP.nifia;
const mindtain = FREELANCE_MAP.mindtain;
const isle = OSS_MAP.isle;
const volta = OSS_MAP.volta;

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    slug: "qlola-mobile",
    index: "01",
    title: qlola.name,
    subtitle: qlola.subtitle,
    category: "Formal Employment",
    marketTag: qlola.marketTag,
    statusLabel: "LIVE · PLAY & APP STORE",
    statusTone: "live",
    role: qlola.role,
    organization: qlola.organization,
    period: "Aug 2025 – Present",
    market: "Indonesia · Corporate Banking",
    iconPath: qlola.storeListing.iconPath,
    summary: qlola.summary,
    challenge:
      "Corporate banking treasurers approve high-value transactions under strict audit and security constraints. Every approval flow must pair cryptographic TOTP verification with predictable behavior across Android, iOS, and Flutter surfaces.",
    approach:
      "Engineered Mobile Approval journeys and TOTP token authentication across native Kotlin, Flutter, and Swift modules while coordinating staged dual-store release pipelines with backend and QA engineers.",
    specs: [
      { label: "Auth Standard", value: "TOTP Token", note: "Cryptographic verification" },
      { label: "Platforms", value: "Android · iOS · Flutter", note: "Cross-codebase delivery" },
      { label: "Institution", value: "Bank Rakyat Indonesia", note: "Enterprise corporate banking" },
      { label: "Distribution", value: "Play & App Store", note: "Dual-store release tracks" },
    ],
    roleContributions: qlola.roleContributions,
    architectureTitle: "Corporate Approval & TOTP Authentication Pipeline",
    architectureFlow: [
      {
        step: "01",
        title: "Approval Queue Sync",
        detail: "Fetches pending corporate transaction batches with strict session validation.",
      },
      {
        step: "02",
        title: "TOTP Cryptographic Token",
        detail: "Generates time-synchronized verification codes bound to enrolled corporate devices.",
      },
      {
        step: "03",
        title: "Native & Flutter Bridge",
        detail: "Coordinates shared business rules across Kotlin, Flutter, and Swift layers.",
      },
      {
        step: "04",
        title: "Dual-Store Release QA",
        detail: "Verifies staging and production rollouts across Google Play and App Store.",
      },
    ],
    highlights: qlola.highlights,
    visualKind: "phones",
    screens: mapStoreScreenshots(qlola, [
      "Business Control",
      "Account Overview",
      "Mobile Approval",
    ]),
    stack: qlola.stack,
    primaryCta: {
      label: "Open on Google Play",
      url: qlola.storeListing.storeUrl,
      external: true,
    },
    backSectionHref: "/#formal-work",
    backSectionLabel: "Formal Employment",
  },
  {
    slug: "kachimen",
    index: "02",
    title: kachimen.name,
    subtitle: kachimen.subtitle,
    category: "Formal Employment",
    marketTag: kachimen.marketTag,
    statusLabel: "LIVE IN JAPAN · PLAY STORE",
    statusTone: "live",
    role: kachimen.role,
    organization: kachimen.organization,
    period: "Jun 2025 – Mar 2026",
    market: "Japan · AI HR-Tech",
    iconPath: kachimen.storeListing.iconPath,
    summary: kachimen.summary,
    challenge:
      "Japanese candidates record high-stakes practice and selection interviews across diverse local Android OEMs. Unreliable camera pipelines or dropped uploads directly disrupt candidate evaluation and AI scoring.",
    approach:
      "Built resilient Kotlin recording, upload recovery, and playback screens integrated with AI facial expression and voice emotion analysis SDKs, paired with Japanese OEM device-level stability hardening.",
    specs: [
      { label: "Domain", value: "AI HR-Tech", note: "Interview practice & selection" },
      { label: "AI Telemetry", value: "Facial + Voice", note: "Candidate emotion feedback" },
      { label: "Publisher", value: kachimen.storeListing.publisher, note: "Japan enterprise partner" },
      { label: "Platform", value: "Native Android", note: "Kotlin & Camera/Media" },
    ],
    roleContributions: kachimen.roleContributions,
    architectureTitle: "AI Interview Recording & Emotion Analysis Flow",
    architectureFlow: [
      {
        step: "01",
        title: "Resilient Video Capture",
        detail: "Hardware-aware camera and audio capture tuned for Japanese Android devices.",
      },
      {
        step: "02",
        title: "Upload Recovery Queue",
        detail: "Safeguards candidate interview recordings against transient mobile network drops.",
      },
      {
        step: "03",
        title: "AI Expression & Voice SDK",
        detail: "Processes facial expression cues and vocal emotion telemetry into structured scores.",
      },
      {
        step: "04",
        title: "Candidate Feedback Playback",
        detail: "Renders synchronized playback and actionable coaching metrics inside Kotlin UI.",
      },
    ],
    highlights: kachimen.highlights,
    visualKind: "phones",
    screens: mapStoreScreenshots(kachimen, [
      "AI Practice Flow",
      "Expression Analysis",
      "Score Feedback",
    ]),
    stack: kachimen.stack,
    primaryCta: {
      label: "Open on Google Play",
      url: kachimen.storeListing.storeUrl,
      external: true,
    },
    backSectionHref: "/#formal-work",
    backSectionLabel: "Formal Employment",
  },
  {
    slug: "kokorosensor",
    index: "03",
    title: kokorosensor.name,
    subtitle: kokorosensor.subtitle,
    category: "Formal Employment",
    marketTag: kokorosensor.marketTag,
    statusLabel: "LIVE IN JAPAN · EMOTION-TECH",
    statusTone: "live",
    role: kokorosensor.role,
    organization: kokorosensor.organization,
    period: "Jun 2025 – Mar 2026",
    market: "Japan · AI Emotion-Tech",
    iconPath: kokorosensor.storeListing.iconPath,
    summary: kokorosensor.summary,
    challenge:
      "Real-time FACS facial micro-expression sensing requires low-latency camera frame ingestion without starving the UI thread or causing frame drift during continuous emotion monitoring.",
    approach:
      "Engineered clean Kotlin camera and frame-processing pipelines that stream FACS micro-expression action units into responsive live emotion state timelines, validated directly with Japanese QA teams.",
    specs: [
      { label: "Frame Pipeline", value: "Real-Time", note: "Low-latency CameraX/Media" },
      { label: "Signal Model", value: "FACS Micro-Expr", note: "Action unit telemetry" },
      { label: "Publisher", value: kokorosensor.storeListing.publisher, note: "Japan enterprise partner" },
      { label: "Architecture", value: "Clean Kotlin", note: "Deterministic state flow" },
    ],
    roleContributions: kokorosensor.roleContributions,
    architectureTitle: "Real-Time CameraX to FACS Telemetry Pipeline",
    architectureFlow: [
      {
        step: "01",
        title: "Continuous Frame Ingestion",
        detail: "Captures camera frames at steady cadence while minimizing main-thread overhead.",
      },
      {
        step: "02",
        title: "FACS Action Unit Extraction",
        detail: "Maps micro-expression signals to real-time emotion indicators.",
      },
      {
        step: "03",
        title: "Clean State Reduction",
        detail: "Normalizes sensor telemetry into predictable UI states for live visualization.",
      },
      {
        step: "04",
        title: "Cross-Border QA Verification",
        detail: "Benchmarked frame accuracy and thermal stability with Japanese product QA.",
      },
    ],
    highlights: kokorosensor.highlights,
    visualKind: "phones",
    screens: mapStoreScreenshots(kokorosensor, [
      "Live Sensing",
      "Emotion Timeline",
    ]),
    stack: kokorosensor.stack,
    primaryCta: {
      label: "Open on Google Play",
      url: kokorosensor.storeListing.storeUrl,
      external: true,
    },
    backSectionHref: "/#formal-work",
    backSectionLabel: "Formal Employment",
  },
  {
    slug: "opelab",
    index: "04",
    title: opelab.name,
    subtitle: opelab.subtitle,
    category: "Formal Employment",
    marketTag: opelab.marketTag,
    statusLabel: "NDA-SAFE · ENTERPRISE",
    statusTone: "enterprise",
    role: opelab.role,
    organization: opelab.organization,
    period: "Jun 2025 – Mar 2026",
    market: "Japan · Enterprise Operations",
    iconPath: opelab.storeListing.iconPath,
    summary: opelab.summary,
    challenge:
      "Restricted Japanese IT operations software demands airtight authentication gates, clear separation between auth and domain modules, and zero-downtime stability across multi-environment enterprise rollouts.",
    approach:
      "Maintained modular Kotlin architecture isolating restricted auth lifecycles, typed API adapters, and role-gated presentation states while preserving strict NDA compliance.",
    specs: [
      { label: "Classification", value: "Restricted Auth", note: "Enterprise access boundary" },
      { label: "Release Track", value: "Dev → Stage → Prod", note: "Zero-downtime verification" },
      { label: "Publisher", value: opelab.storeListing.publisher, note: "Japan IT operations" },
      { label: "Core Stack", value: "Kotlin · Clean Arch", note: "Modular CI/CD delivery" },
    ],
    roleContributions: opelab.roleContributions,
    architectureTitle:
      opelab.schematicSpec?.architectureTitle ??
      "Enterprise Client Boundary & Release Pipeline",
    architectureFlow: [
      {
        step: "01",
        title: "Enterprise Auth Handshake",
        detail: "Validates restricted credentials with session expiry guards and encrypted local storage.",
      },
      {
        step: "02",
        title: "Typed API Gateway",
        detail: "Enforces typed service contracts, controlled retries, and offline-safe error mapping.",
      },
      {
        step: "03",
        title: "Domain State Reducer",
        detail: "Keeps business transitions deterministic across enterprise workflow screens.",
      },
      {
        step: "04",
        title: "Role-Gated Android UI",
        detail: "Renders permission-scoped operations views verified through staged enterprise QA.",
      },
    ],
    schematicSpec: opelab.schematicSpec,
    highlights: opelab.highlights,
    visualKind: "schematic",
    screens: mapStoreScreenshots(opelab, [
      "Store Preview 01",
      "Store Preview 02",
      "Store Preview 03",
    ]),
    stack: opelab.stack,
    ndaNote: opelab.ndaNote,
    primaryCta: {
      label: "Open on Google Play",
      url: opelab.storeListing.storeUrl,
      external: true,
    },
    backSectionHref: "/#formal-work",
    backSectionLabel: "Formal Employment",
  },
  {
    slug: "muslimpath",
    index: "05",
    title: muslimpath.name,
    subtitle: muslimpath.subtitle,
    category: "Personal & Open Source",
    marketTag: muslimpath.marketTag,
    statusLabel: "LIVE ON GOOGLE PLAY",
    statusTone: "live",
    role: muslimpath.role,
    organization: muslimpath.organization,
    period: "Independent · Active",
    market: "Indonesia · Consumer Android",
    iconPath: muslimpath.storeListing.iconPath,
    summary: muslimpath.summary,
    challenge:
      "Daily worship utilities must work reliably even without mobile signal — accurate GPS prayer schedules, smooth Qibla compass readings, and uninterrupted Quran reading and audio playback.",
    approach:
      "Designed and shipped MuslimPath end-to-end in Kotlin and Jetpack Compose with offline-first caching for all 114 surahs, sensor-fused Qibla orientation, WorkManager exact-alarm reminders, and Play Store release signing.",
    specs: [
      { label: "Offline Cache", value: "114 Surahs", note: "Quran text & bookmarks" },
      { label: "Precision", value: "GPS + Compass", note: "Prayer times & Qibla fusion" },
      { label: "UI Toolkit", value: "Jetpack Compose", note: "Modern native Android UI" },
      { label: "Ownership", value: "End-to-End Solo", note: "Architecture to Play Store" },
    ],
    roleContributions: muslimpath.roleContributions,
    architectureTitle: "Offline-First Worship Companion Architecture",
    architectureFlow: [
      {
        step: "01",
        title: "Local-First Quran Store",
        detail: "Persists surah text, reading bookmarks, and synced audio buffers for offline use.",
      },
      {
        step: "02",
        title: "Location & Sensor Engine",
        detail: "Combines GPS coordinates and magnetometer fusion for prayer schedules and Qibla heading.",
      },
      {
        step: "03",
        title: "Exact-Alarm Scheduler",
        detail: "Schedules battery-safe prayer reminders via WorkManager and Android alarm APIs.",
      },
      {
        step: "04",
        title: "Production Release Loop",
        detail: "Handles app signing, Play Console publishing, and crash telemetry monitoring.",
      },
    ],
    highlights: muslimpath.highlights,
    visualKind: "phones",
    screens: mapStoreScreenshots(muslimpath, [
      "Daily Prayer Home",
      "Quran Reading",
      "Qibla & Schedule",
    ]),
    stack: muslimpath.stack,
    primaryCta: {
      label: "Open on Google Play",
      url: muslimpath.storeListing.storeUrl,
      external: true,
    },
    backSectionHref: "/#personal-works",
    backSectionLabel: "Personal Works",
  },
  {
    slug: "nifia",
    index: "06",
    title: nifia.name,
    subtitle: "Non-invasive retinal fundus AI screening for Chronic Kidney Disease (CKD)",
    category: "Techie Labs · Client",
    marketTag: nifia.marketTag,
    statusLabel: "ONGOING · ACTIVE BUILD",
    statusTone: "ongoing",
    role: nifia.role,
    organization: nifia.clientLabel,
    period: nifia.periodLabel,
    market: "Indonesia · Health-Tech AI",
    iconPath: nifia.clientLogo,
    summary: nifia.roleSummary,
    challenge:
      "Early Chronic Kidney Disease (CKD / DKD) screening at primary care clinics (Puskesmas) often lacks fast, non-invasive diagnostics and transparent AI reasoning that clinicians can confidently verify.",
    approach:
      "Building NIFIA through Techie Labs with Next.js and TypeScript to unify retinal fundus image analysis, clinical biomarker inputs, SHAP explainability visualizations, and doctor-in-the-loop telemedicine verification.",
    specs: [
      { label: "Screening Input", value: "Retinal Fundus + Labs", note: "Non-invasive CKD/DKD workflow" },
      { label: "Explainability", value: "SHAP Attribution", note: "Transparent clinical risk factors" },
      { label: "Care Setting", value: "Puskesmas & Telemed", note: "Doctor verification loop" },
      { label: "Build Status", value: "Active Development", note: "Figma + Next.js implementation" },
    ],
    roleContributions: nifia.roleContributions,
    architectureTitle: "Retinal Fundus AI & Clinician Verification Workflow",
    architectureFlow: [
      {
        step: "01",
        title: "Fundus & Biomarker Capture",
        detail: "Collects retinal fundus imagery alongside structured patient clinical biomarkers.",
      },
      {
        step: "02",
        title: "CKD / DKD Risk Inference",
        detail: "Evaluates non-invasive screening stage predictions through the AI analysis backend.",
      },
      {
        step: "03",
        title: "SHAP Explainability View",
        detail: "Surfaces per-feature attribution charts next to the retinal fundus viewer.",
      },
      {
        step: "04",
        title: "Doctor Verification & Telemedicine",
        detail: "Enables Puskesmas clinicians to review, validate, and follow up on patient cases.",
      },
    ],
    highlights: [
      "Designed end-to-end clinical dashboard and patient activity workflows for primary healthcare screening.",
      "Built side-by-side retinal fundus inspection and SHAP explainability charts so doctors can audit AI predictions.",
      "Structured modular Next.js + TypeScript frontend components ready for telemedicine verification flows.",
    ],
    visualKind: "screens",
    screens: nifia.visualPreview?.screens,
    stack: nifia.stack,
    primaryCta: {
      label: "Techie Labs on GitHub",
      url: "https://github.com/techie-labs",
      external: true,
    },
    backSectionHref: "/#freelance",
    backSectionLabel: "Techie Labs Client Projects",
  },
  {
    slug: "mindtain",
    index: "07",
    title: mindtain.name,
    subtitle: "Pediatric Caries Risk Assessment (CRA) mobile & clinical screening platform",
    category: "Techie Labs · Client",
    marketTag: mindtain.marketTag,
    statusLabel: "LIVE · HKI SINTA 6671204",
    statusTone: "live",
    role: mindtain.role,
    organization: mindtain.clientLabel,
    period: mindtain.periodLabel,
    market: "Indonesia · Academic Health-Tech",
    iconPath: mindtain.clientLogo,
    summary: mindtain.roleSummary,
    challenge:
      "Pediatric dental screening across school-age children (ages 6–12) needed a structured digital workflow that captures multilevel Caries Risk Assessment (CRA) indicators and aligns with academic clinical research standards.",
    approach:
      "Collaborated with FKG Universitas Brawijaya and UNAIR through Techie Labs to engineer a multi-module Jetpack Compose Android client and clinical DMFT dashboard registered under HKI SINTA 6671204.",
    specs: [
      { label: "Target Cohort", value: "Ages 6–12", note: "Pediatric multilevel CRA" },
      { label: "Research Partners", value: "FKG UB × UNAIR", note: "Clinical dental collaboration" },
      { label: "IP Registration", value: "HKI SINTA 6671204", note: "Recognized academic work" },
      { label: "Platform", value: "Web & Android", note: "Multi-module Compose + Firebase" },
    ],
    roleContributions: mindtain.roleContributions,
    architectureTitle: "Multilevel CRA Screening & Clinical DMFT Pipeline",
    architectureFlow: [
      {
        step: "01",
        title: "Multilevel CRA Intake",
        detail: "Guides clinicians and parents through age-specific pediatric caries risk questionnaires.",
      },
      {
        step: "02",
        title: "Multi-Module Compose Core",
        detail: "Separates screening domain logic, UI flows, and Firebase synchronization cleanly.",
      },
      {
        step: "03",
        title: "Clinical DMFT Dashboard",
        detail: "Aggregates risk distribution and DMFT indices for institutional monitoring.",
      },
      {
        step: "04",
        title: "Research Validation",
        detail: "Supports comparative academic analysis alongside CAMBRA protocols at FKG UB & UNAIR.",
      },
    ],
    highlights: [
      "Engineered pediatric Caries Risk Assessment (CRA) workflows tailored for children aged 6–12.",
      "Built multi-module Jetpack Compose architecture paired with Firebase data synchronization.",
      "Supported institutional FKG UB & UNAIR research collaboration registered under HKI SINTA 6671204.",
    ],
    visualKind: "screens",
    screens: mindtain.visualPreview?.screens,
    stack: mindtain.stack,
    primaryCta: mindtain.url
      ? {
          label: "Visit MinDTain",
          url: mindtain.url,
          external: true,
        }
      : undefined,
    backSectionHref: "/#freelance",
    backSectionLabel: "Techie Labs Client Projects",
  },
  {
    slug: "isle",
    index: "08",
    title: isle.title,
    subtitle: isle.subtitle,
    category: "Personal & Open Source",
    marketTag: isle.badge,
    statusLabel: "OPEN SOURCE · MACOS",
    statusTone: "oss",
    role: "Creator & Maintainer",
    organization: "Open Source · Personal",
    period: "Active Open Source",
    market: "Global · macOS Desktop",
    iconPath: isle.iconPath,
    summary: isle.description,
    challenge:
      "The macOS display notch leaves high-value top-center screen real estate idle while everyday tasks like media playback, temporary file drops, clipboard history, and system cleaning stay scattered across separate utilities.",
    approach:
      "Combined a native SwiftUI notch shell for zero-jank macOS presentation with a lightweight Rust core powering the file shelf, clipboard history indexing, and system cleaner routines.",
    specs: [
      { label: "UI Layer", value: "Native SwiftUI", note: "Notch HUD & fluid motion" },
      { label: "Systems Core", value: "Rust", note: "File shelf, clipboard & cleaner" },
      { label: "Target OS", value: "macOS", note: "Native desktop integration" },
      { label: "Repository", value: isle.linkLabel ?? "fanggadewangga/isle", note: "Open source on GitHub" },
    ],
    roleContributions: [
      { icon: "smartphone", title: "SwiftUI Notch HUD", tag: "Now Playing & Controls" },
      { icon: "cpu", title: "Rust Utility Core", tag: "Shelf & Clipboard" },
      { icon: "rocket", title: "Native Performance", tag: "macOS Desktop" },
    ],
    architectureTitle: "SwiftUI Notch Shell + Rust Core Architecture",
    architectureFlow: [
      {
        step: "01",
        title: "Notch Geometry Anchor",
        detail: "Positions the SwiftUI floating window flush around the macOS notch cutout.",
      },
      {
        step: "02",
        title: "Live Media & System HUD",
        detail: "Surfaces Now Playing status and quick hardware controls with native animations.",
      },
      {
        step: "03",
        title: "Rust Core Engine",
        detail: "Handles fast file shelf storage, clipboard history lookup, and disk cleanup.",
      },
      {
        step: "04",
        title: "Low-Footprint Interop",
        detail: "Keeps memory and CPU usage minimal for always-on desktop background utility.",
      },
    ],
    highlights: [
      ...(isle.highlights ?? []),
      "Unifies Now Playing, system HUD controls, drag-and-drop file shelf, clipboard history, and cleaner in one native macOS notch utility.",
    ],
    visualKind: "code",
    codeSnippet: isle.codeSnippet,
    stack: isle.stack,
    primaryCta: isle.url
      ? {
          label: "View on GitHub",
          url: isle.url,
          external: true,
        }
      : undefined,
    backSectionHref: "/#personal-works",
    backSectionLabel: "Open Source & Personal",
  },
  {
    slug: "volta",
    index: "09",
    title: volta.title,
    subtitle: volta.subtitle,
    category: "Personal & Open Source",
    marketTag: volta.badge,
    statusLabel: "PUBLISHED · MAVEN CENTRAL",
    statusTone: "oss",
    role: "Creator & Maintainer",
    organization: "Techie Labs · Open Source",
    period: "Published on Maven Central",
    market: "Global · Kotlin Multiplatform",
    iconPath: volta.iconPath,
    summary: volta.description,
    challenge:
      "Compose Multiplatform apps targeting Android, iOS, Desktop, and Web have to write repetitive platform-specific battery listeners, broadcast receivers, and lifecycle cleanup just to read basic power telemetry.",
    approach:
      "Built Volta as a focused Kotlin Multiplatform library published to Maven Central that exposes unified Coroutines Flow battery telemetry behind a single zero-boilerplate rememberVolta() Compose hook.",
    specs: [
      { label: "Targets", value: "4 Platforms", note: "Android · iOS · Desktop · Web" },
      { label: "Reactive API", value: "Coroutines Flow", note: "Lifecycle-aware state stream" },
      { label: "Compose Hook", value: "rememberVolta()", note: "Zero-boilerplate integration" },
      { label: "Distribution", value: "Maven Central", note: "Automated CI/CD publishing" },
    ],
    roleContributions: [
      { icon: "layers", title: "4-Target KMP Core", tag: "Android · iOS · JVM · Web" },
      { icon: "activity", title: "Reactive Flow API", tag: "Battery Telemetry" },
      { icon: "rocket", title: "Maven Central", tag: "Signed Artifacts" },
    ],
    architectureTitle: "Multiplatform Expect/Actual Battery Telemetry Flow",
    architectureFlow: [
      {
        step: "01",
        title: "Platform Battery Sensors",
        detail: "Bridges native battery APIs across Android, iOS, Desktop JVM, and Web.",
      },
      {
        step: "02",
        title: "Unified State Contract",
        detail: "Normalizes level, charging status, and power signals into one shared KMP model.",
      },
      {
        step: "03",
        title: "Coroutines Flow Stream",
        detail: "Emits reactive updates while cleanly managing platform listener lifecycles.",
      },
      {
        step: "04",
        title: "Compose Multiplatform Hook",
        detail: "Exposes rememberVolta() for immediate UI consumption from Maven Central.",
      },
    ],
    highlights: [
      ...(volta.highlights ?? []),
      "Eliminates duplicate expect/actual boilerplate for power-aware UI and background heuristics across Compose Multiplatform targets.",
    ],
    visualKind: "code",
    codeSnippet: volta.codeSnippet,
    stack: volta.stack,
    primaryCta: volta.url
      ? {
          label: "View on GitHub",
          url: volta.url,
          external: true,
        }
      : undefined,
    backSectionHref: "/#personal-works",
    backSectionLabel: "Open Source & Personal",
  },
];

export const CASE_STUDY_BY_SLUG: Record<string, ProjectCaseStudy> =
  Object.fromEntries(CASE_STUDIES.map((study) => [study.slug, study]));

export const CASE_STUDY_SLUGS: string[] = CASE_STUDIES.map(
  (study) => study.slug
);

export const APP_ID_TO_CASE_STUDY_SLUG: Record<string, string> = {
  qlola: "qlola-mobile",
  kachimen: "kachimen",
  kokorosensor: "kokorosensor",
  opelab: "opelab",
  muslimpath: "muslimpath",
};

export const FREELANCE_ID_TO_CASE_STUDY_SLUG: Record<string, string> = {
  nifia: "nifia",
  mindtain: "mindtain",
};

export const OSS_ID_TO_CASE_STUDY_SLUG: Record<string, string> = {
  isle: "isle",
  volta: "volta",
};

export function getCaseStudyBySlug(
  slug: string
): ProjectCaseStudy | undefined {
  return CASE_STUDY_BY_SLUG[slug];
}

export function getAdjacentCaseStudies(slug: string): {
  prev: ProjectCaseStudy;
  next: ProjectCaseStudy;
} {
  const idx = Math.max(
    0,
    CASE_STUDIES.findIndex((study) => study.slug === slug)
  );
  const prevIdx = (idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
  const nextIdx = (idx + 1) % CASE_STUDIES.length;

  return {
    prev: CASE_STUDIES[prevIdx],
    next: CASE_STUDIES[nextIdx],
  };
}
