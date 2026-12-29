import type {
  ArchiveItem,
  CapabilityGroup,
  EducationData,
  ExperienceItem,
  FormalExperienceItem,
  FreelanceProjectItem,
  HeroData,
  OpenSourceAwardItem,
  ShippedApp,
  SocialLink,
  TechStackItem,
  TrustLogo,
} from "@/types";

export const RESUME_URL =
  "/assets/documents/Resume - Fa'iq Arya Dewangga.pdf";

export const RESUME_DRIVE_URL =
  "https://drive.google.com/file/d/1cLQIT60i8sb0swiFM_nfccPvQbuZt-6c/view?usp=sharing";

export const HERO_DATA: HeroData = {
  name: "Fa'iq Arya Dewangga",
  shortName: "Fangga",
  role: "Software & Mobile Engineer",
  eyebrow: "SOFTWARE & MOBILE ENGINEER · ANDROID · KMP · FLUTTER · iOS · WEB",
  headline: "Software Engineer building mobile & web products.",
  subheadline:
    "Crafting responsive, user-friendly mobile & web applications with a focus on performance and scalability.",
  location: "Lamongan, East Java, Indonesia",
  education: "B.Sc. Computer Science — Universitas Brawijaya",
  availability: "Open to select engineering collaborations & KMP consulting",
  metrics: [
    { value: "5", label: "Production Apps Shipped" },
    { value: "2", label: "Markets (ID & JP)" },
    { value: "4", label: "Platforms (Android · iOS · KMP · Flutter)" },
  ],
  aboutPhotos: [
    {
      src: "/assets/images/about1.jpeg",
      alt: "Fa'iq Arya Dewangga speaking at GDSC UB Workshop on Android & Mobile Engineering",
      caption: "GDSC UB Workshop Speaker · Android & Mobile Engineering",
    },
    {
      src: "/assets/images/about2.jpg",
      alt: "Fa'iq Arya Dewangga at Google HackFest 2023 — 3rd Place Winner at Google",
      caption: "Google HackFest 2023 — 3rd Place Winner at Google",
    },
    {
      src: "/assets/images/gscprep2.jpg",
      alt: "GSC Preparation Camp — 2nd Best Team at Universitas Brawijaya",
      caption: "GSC Preparation Camp — 2nd Best Team · Universitas Brawijaya",
      wide: true,
    },
  ],
};

export const TRUST_LOGOS: TrustLogo[] = [
  {
    id: "bri",
    name: "Bank Rakyat Indonesia",
    market: "ID · Banking",
    countryCode: "ID",
    countryName: "Indonesia",
    roleSummary: "Mobile Approval, TOTP security & QLola Mobile (Android/iOS).",
    logoPath: "/assets/images/bri.svg",
    url: "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token",
  },
  {
    id: "fos",
    name: "Fata Organa Solusi",
    market: "JP · AI & Enterprise",
    countryCode: "JP",
    countryName: "Japan",
    roleSummary: "3 Japan Play Store apps: Kachimen, KokoroSensor & OpeLab.",
    logoPath: "/assets/images/fos.png",
    url: "https://play.google.com/store/apps/details?id=jp.co.cac.kachimen",
  },
  {
    id: "stealth",
    name: "Stealth",
    market: "RU · Consumer",
    countryCode: "RU",
    countryName: "Russia",
    roleSummary: "Core Kotlin features, MVVM state & Firebase/REST APIs.",
    logoPath: "/assets/images/stealth.png",
    url: "https://www.linkedin.com/company/stealth-startup-community/",
  },
  {
    id: "otak-kanan",
    name: "PT Otak Kanan",
    market: "ID · Software House",
    countryCode: "ID",
    countryName: "Indonesia",
    roleSummary: "Client Kotlin & Flutter apps, WorkManager & deep links.",
    logoPath: "/assets/images/otak-kanan.png",
    url: "https://otakkanan.co.id/",
  },
  {
    id: "lbb",
    name: "Little Brain Boosters",
    market: "NL · EdTech",
    countryCode: "NL",
    countryName: "Netherlands",
    roleSummary: "Dopalearn Android app, Google Play Billing & Firebase flows.",
    logoPath: "/assets/images/lbb.png",
    url: "https://www.dopalearn.com/",
  },
];

export const SHIPPED_APPS: ShippedApp[] = [
  {
    id: "muslimpath",
    index: "01",
    name: "MuslimPath",
    subtitle: "Quran audio, prayer schedule & Qibla companion",
    marketTag: "ID · CONSUMER",
    role: "Sole Indie Engineer",
    roleSummary:
      "Owned architecture, UI craft, and Google Play release end-to-end.",
    roleContributions: [
      { icon: "book", title: "Quran & Audio", tag: "Offline Cache" },
      { icon: "compass", title: "Prayer & Qibla", tag: "GPS & Compass" },
      { icon: "rocket", title: "End-to-End Release", tag: "Play Store" },
    ],
    organization: "Independent Release",
    summary:
      "Consumer Android app on Google Play for offline Quran reading, synced audio, GPS prayer times, and Qibla compass.",
    highlights: [
      "Built offline-first Quran reading, synced audio streaming, and persistent bookmarks.",
      "Engineered GPS prayer calculation, Qibla sensor fusion, and exact-alarm reminders.",
      "Owned end-to-end architecture, Compose UI, Play Store signing, and crash monitoring.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "WorkManager", "Location & Sensors"],
    storeListing: {
      iconPath: "/assets/store/muslimpath/icon.png",
      packageId: "com.muslimpath.team",
      storeUrl:
        "https://play.google.com/store/apps/details?id=com.muslimpath.team",
      storeLabel: "Google Play",
      publisher: "Fa'iq Arya Dewangga",
      screenshots: [
        "/assets/store/muslimpath/screen-1.png",
        "/assets/store/muslimpath/screen-2.png",
        "/assets/store/muslimpath/screen-3.png",
      ],
    },
    visualMode: "device",
    deviceSpec: {
      themeColor: "#0F2A24",
      accentColor: "#ffaf01",
      screenTitle: "MuslimPath · Daily Prayer",
      statusBadge: "LIVE ON GOOGLE PLAY",
      metrics: [
        { label: "Next Prayer", value: "Maghrib · 17:42" },
        { label: "Qibla Heading", value: "294° WNW" },
        { label: "Offline Cache", value: "114 Surahs" },
      ],
      features: [
        "Quran Audio & Reading",
        "GPS Prayer Schedules",
        "Qibla Compass Fusion",
        "Exact-Alarm Reminders",
      ],
    },
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.muslimpath.team",
        kind: "playstore",
      },
    ],
  },
  {
    id: "kachimen",
    index: "02",
    name: "Kachimen (KCM)",
    subtitle: "AI interview practice & selection video analysis for Japan",
    marketTag: "JP · AI / HR-TECH",
    role: "Android Engineer · FOS × CAC",
    roleSummary:
      "Built core Kotlin features and kept Japan production releases stable.",
    roleContributions: [
      { icon: "video", title: "AI Interview UI", tag: "Video Flow" },
      { icon: "smile", title: "Emotion Analysis", tag: "SDK Integration" },
      { icon: "shield", title: "JP Production", tag: "Release QA" },
    ],
    organization: "Fata Organa Solusi × CAC",
    summary:
      "Japanese HR-Tech Android app analyzing candidate interview videos with AI facial expression and voice emotion telemetry.",
    highlights: [
      "Built resilient video capture, upload recovery, and interview playback flows in Kotlin.",
      "Surfaced AI facial expression and voice emotion scores in candidate feedback screens.",
      "Resolved camera and media edge cases across Japanese Android OEMs in production.",
    ],
    stack: ["Kotlin", "Camera & Media", "AI Video SDK", "REST API"],
    storeListing: {
      iconPath: "/assets/store/kachimen/icon.png",
      packageId: "jp.co.cac.kachimen",
      storeUrl:
        "https://play.google.com/store/apps/details?id=jp.co.cac.kachimen",
      storeLabel: "Google Play",
      publisher: "CAC CORPORATION",
      screenshots: [
        "/assets/store/kachimen/screen-1.png",
        "/assets/store/kachimen/screen-2.png",
        "/assets/store/kachimen/screen-3.png",
      ],
    },
    visualMode: "device",
    deviceSpec: {
      themeColor: "#141B2D",
      accentColor: "#fa500f",
      screenTitle: "Kachimen · AI Interview",
      statusBadge: "LIVE IN JAPAN · PLAY STORE",
      metrics: [
        { label: "Expression Score", value: "92 / 100" },
        { label: "Voice Clarity", value: "Optimal" },
        { label: "Market", value: "jp.co.cac.kachimen" },
      ],
      features: [
        "AI Facial Feedback",
        "Voice Emotion Telemetry",
        "Selection Video Recording",
        "Japanese OEM Stability",
      ],
    },
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=jp.co.cac.kachimen",
        kind: "playstore",
      },
    ],
  },
  {
    id: "kokorosensor",
    index: "03",
    name: "KokoroSensor",
    subtitle: "Real-time AI facial micro-expression & emotion sensing",
    marketTag: "JP · AI / EMOTION-TECH",
    role: "Android Engineer · FOS × CAC",
    roleSummary:
      "Engineered real-time facial expression sensing flows in Kotlin.",
    roleContributions: [
      { icon: "scan", title: "Facial Sensing", tag: "Camera Pipeline" },
      { icon: "activity", title: "Live Telemetry", tag: "FACS Signals" },
      { icon: "layers", title: "Kotlin Core", tag: "Clean State" },
    ],
    organization: "Fata Organa Solusi × CAC",
    summary:
      "Japanese emotion-sensing Android app running real-time camera frame pipelines for FACS facial micro-expression telemetry.",
    highlights: [
      "Built low-latency camera and video pipelines for continuous frame analysis.",
      "Visualized FACS micro-expression action units and live emotion state timelines.",
      "Partnered with Japanese product and QA teams to verify frame accuracy.",
    ],
    stack: ["Kotlin", "CameraX / Media", "FACS Telemetry", "Clean Architecture"],
    storeListing: {
      iconPath: "/assets/store/kokorosensor/icon.png",
      packageId: "jp.rstaffing.kokorosensor",
      storeUrl:
        "https://play.google.com/store/apps/details?id=jp.rstaffing.kokorosensor",
      storeLabel: "Google Play",
      publisher: "CAC CORPORATION",
      screenshots: [
        "/assets/store/kokorosensor/screen-1.png",
        "/assets/store/kokorosensor/screen-2.png",
      ],
    },
    visualMode: "device",
    deviceSpec: {
      themeColor: "#151524",
      accentColor: "#ff8204",
      screenTitle: "KokoroSensor · FACS Stream",
      statusBadge: "JP EMOTION-TECH",
      metrics: [
        { label: "Frame Pipeline", value: "Real-Time" },
        { label: "Signal Model", value: "FACS Micro-Expr" },
        { label: "Target Market", value: "Japan" },
      ],
      features: [
        "Real-Time Camera Pipeline",
        "FACS Action Unit Telemetry",
        "Emotion State Timeline",
        "Production Stability Tuning",
      ],
    },
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=jp.rstaffing.kokorosensor",
        kind: "playstore",
      },
    ],
  },
  {
    id: "opelab",
    index: "04",
    name: "OpeLab (OPE職見Lab)",
    subtitle: "Enterprise Android platform for Japanese IT operations",
    marketTag: "JP · ENTERPRISE",
    role: "Android Engineer · FOS × CAC",
    roleSummary:
      "Maintained enterprise Android modules and production stability for Japan.",
    roleContributions: [
      { icon: "lock", title: "Enterprise Auth", tag: "Access Flow" },
      { icon: "cpu", title: "Shared Core", tag: "CAC Platform" },
      { icon: "check", title: "Prod Stability", tag: "Bug Fixes" },
    ],
    organization: "Fata Organa Solusi × CAC",
    summary:
      "Restricted-access Japanese enterprise Android app built for strict authentication boundaries, deterministic state, and zero-downtime releases.",
    highlights: [
      "Delivered modular Kotlin features aligned with enterprise security and auth policies.",
      "Separated auth, domain, and UI layers behind typed API integration contracts.",
      "Maintained zero-downtime production stability across staged Japanese enterprise QA cycles.",
    ],
    stack: ["Kotlin", "Enterprise Auth", "Clean Architecture", "CI/CD Delivery"],
    storeListing: {
      iconPath: "/assets/store/opelab/icon.png",
      packageId: "jp.co.cac.ope_shokken_lab",
      storeUrl:
        "https://play.google.com/store/apps/details?id=jp.co.cac.ope_shokken_lab",
      storeLabel: "Google Play",
      publisher: "CAC CORPORATION",
      screenshots: [
        "/assets/store/opelab/screen-1.jpg",
        "/assets/store/opelab/screen-2.jpg",
        "/assets/store/opelab/screen-3.jpg",
      ],
    },
    visualMode: "schematic",
    schematicSpec: {
      classification: "NDA-SAFE ARCHITECTURAL PREVIEW",
      architectureTitle: "Enterprise Client Boundary & Release Pipeline",
      modules: [
        {
          name: "Presentation & State",
          role: "Deterministic UI states, validation, and role-gated navigation",
          layer: "client",
        },
        {
          name: "Restricted Auth Gate",
          role: "Token lifecycle, session expiry guard, and encrypted local store",
          layer: "security",
        },
        {
          name: "Domain & API Adapter",
          role: "Typed service contracts, retries, and offline-safe error mapping",
          layer: "platform",
        },
        {
          name: "QA & Release Track",
          role: "Staged dev/staging verification and enterprise rollouts",
          layer: "delivery",
        },
      ],
      dataFlow: [
        "Enterprise Auth Handshake",
        "Typed API Gateway",
        "Domain State Reducer",
        "Role-Gated Android UI",
      ],
      constraints: [
        "Zero client UI screenshots published under enterprise NDA",
        "Strict session isolation & encrypted credential storage",
        "Multi-environment staging verified before production promotion",
      ],
    },
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=jp.co.cac.ope_shokken_lab",
        kind: "playstore",
      },
    ],
    ndaNote:
      "Public Google Play Store listing previews shown; internal enterprise workflows remain private.",
  },
  {
    id: "qlola",
    index: "05",
    name: "QLola Mobile",
    subtitle: "Corporate banking Mobile Approval & TOTP security token",
    marketTag: "ID · ENTERPRISE BANKING",
    role: "Mobile Developer · BRI",
    roleSummary:
      "Engineered Mobile Approval, TOTP security, and dual-store Android/iOS releases.",
    roleContributions: [
      { icon: "key", title: "TOTP & Approval", tag: "Auth Security" },
      { icon: "smartphone", title: "Multi-Platform", tag: "Kotlin · Flutter · iOS" },
      { icon: "cloud", title: "Dual-Store Releases", tag: "Play & App Store" },
    ],
    organization: "Bank Rakyat Indonesia (BRI)",
    summary:
      "Corporate banking app for Bank Rakyat Indonesia powering Mobile Approval workflows and TOTP authentication across Android, Flutter, and iOS.",
    highlights: [
      "Built corporate Mobile Approval workflows and TOTP cryptographic token authentication.",
      "Shipped features across native Android (Kotlin), Flutter, and native iOS (Swift).",
      "Managed dual-store Android and iOS release pipelines with backend and QA teams.",
    ],
    stack: ["Kotlin", "Flutter", "Swift (iOS)", "TOTP Auth"],
    storeListing: {
      iconPath: "/assets/store/qlola/icon.png",
      packageId: "id.co.bri.biz.app.token",
      storeUrl:
        "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token",
      storeLabel: "Google Play",
      publisher: "PT Bank Rakyat Indonesia",
      screenshots: [
        "/assets/store/qlola/screen-1.png",
        "/assets/store/qlola/screen-2.png",
        "/assets/store/qlola/screen-3.png",
      ],
    },
    visualMode: "device",
    deviceSpec: {
      themeColor: "#0B2545",
      accentColor: "#fa500f",
      screenTitle: "QLola · Mobile Approval",
      statusBadge: "ENTERPRISE BANKING · ID",
      metrics: [
        { label: "Auth Standard", value: "TOTP Token" },
        { label: "Platforms", value: "Android · iOS · Flutter" },
        { label: "Institution", value: "Bank Rakyat Indonesia" },
      ],
      features: [
        "Corporate Mobile Approval",
        "TOTP Secure Auth",
        "Native + Flutter Core",
        "Dual-Store Releases",
      ],
    },
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token",
        kind: "playstore",
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "bri",
    role: "Mobile Developer",
    company: "Bank Rakyat Indonesia",
    companyLogo: "/assets/images/bri.svg",
    location: "Indonesia",
    startDate: "2025-08",
    endDate: null,
    periodLabel: "Aug 2025 — Present",
    isCurrent: true,
    url: "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token",
    summary:
      "Engineering QLola Mobile corporate banking approvals and TOTP auth across Android, Flutter, and iOS.",
    highlights: [
      "Built QLola Mobile Approval workflows and TOTP cryptographic authentication.",
      "Contributed across Kotlin (Android), Flutter, and Swift (iOS) codebases.",
      "Owned dual-platform Android and iOS releases and production stability fixes.",
    ],
    shippedProducts: ["QLola Mobile"],
    stack: ["Kotlin", "Flutter", "Swift", "TOTP Auth"],
  },
  {
    id: "fata-organa-solusi",
    role: "Android Developer",
    company: "Fata Organa Solusi",
    companyLogo: "/assets/images/fos.png",
    location: "Japan Market (via CAC)",
    startDate: "2025-06",
    endDate: null,
    periodLabel: "Jun 2025 — Present",
    isCurrent: true,
    url: "https://play.google.com/store/apps/details?id=jp.co.cac.kachimen",
    summary:
      "Shipping production Android apps for Japan with CAC across AI HR-Tech, emotion sensing, and enterprise ops.",
    highlights: [
      "Built Kachimen (KCM) AI interview and video analysis app live on Google Play Japan.",
      "Engineered KokoroSensor real-time camera pipelines and FACS micro-expression telemetry.",
      "Delivered OpeLab (OPE職見Lab), a restricted Japanese enterprise app with strict release stability.",
    ],
    shippedProducts: ["Kachimen (KCM)", "KokoroSensor", "OpeLab (OPE職見Lab)"],
    stack: ["Kotlin", "Camera & Media", "Clean Architecture", "REST API"],
  },
  {
    id: "stealth",
    role: "Android Developer",
    company: "Stealth",
    companyLogo: "/assets/images/stealth.png",
    location: "Remote · Multinational Team",
    startDate: "2025-03",
    endDate: "2025-05",
    periodLabel: "Mar 2025 — May 2025",
    isCurrent: false,
    url: "https://www.linkedin.com/company/stealth-startup-community/",
    summary:
      "Built core Android features and Firebase flows for a Russian-market consumer dating app.",
    highlights: [
      "Shipped Kotlin features with engineers across India, Egypt, and Russia.",
      "Translated product specs into clean Kotlin modules and Firebase integrations.",
    ],
    stack: ["Kotlin", "Firebase", "REST API"],
  },
  {
    id: "pt-otak-kanan",
    role: "Mobile Developer",
    company: "PT Otak Kanan",
    companyLogo: "/assets/images/otak-kanan.png",
    location: "Indonesia",
    startDate: "2024-02",
    endDate: "2024-06",
    periodLabel: "Feb 2024 — Jun 2024",
    isCurrent: false,
    url: "https://otakkanan.co.id/",
    summary:
      "Built internal and client mobile apps in Kotlin, Jetpack Compose, and Flutter.",
    highlights: [
      "Implemented WorkManager scheduling, push notifications, Firebase, and deep linking.",
      "Shipped responsive UI modules across Jetpack Compose and Flutter.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Flutter", "Dart", "Firebase"],
  },
  {
    id: "little-brain-boosters",
    role: "Android Developer",
    company: "Little Brain Boosters",
    companyLogo: "/assets/images/lbb.png",
    location: "Remote · Global",
    startDate: "2023-08",
    endDate: "2024-12",
    periodLabel: "Aug 2023 — Dec 2024",
    isCurrent: false,
    url: "https://www.dopalearn.com/",
    summary:
      "Developed the Dopalearn Android learning app with a global remote team.",
    highlights: [
      "Built responsive, maintainable Kotlin screens from product wireframes.",
      "Integrated Firebase services and tuned runtime performance for learner engagement.",
    ],
    shippedProducts: ["Dopalearn"],
    stack: ["Kotlin", "Firebase"],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: "mobile-cross-platform",
    index: "01",
    title: "Mobile & Cross-Platform",
    description:
      "Native Android & iOS engineering with shared Kotlin Multiplatform cores.",
    items: [
      "Kotlin",
      "Jetpack Compose",
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Flutter & Dart",
      "Swift / SwiftUI & Rust",
    ],
  },
  {
    id: "production-architecture",
    index: "02",
    title: "Production & Architecture",
    description:
      "Security-critical flows, real-time media pipelines, and dual-store release delivery.",
    items: [
      "Clean Architecture / MVI-MVVM",
      "TOTP & Auth Security",
      "Real-time Camera & AI SDKs",
      "Offline-first & WorkManager",
      "CI/CD & Maven Publishing",
      "Play Store & App Store Releases",
    ],
  },
  {
    id: "backend-web-engineering",
    index: "03",
    title: "Backend & Web Engineering",
    description:
      "Full-stack Kotlin APIs, cloud backends, and typed TypeScript web apps.",
    items: [
      "Ktor",
      "Firebase Ecosystem",
      "PostgreSQL",
      "TypeScript",
      "Next.js & React",
      "Tailwind CSS",
    ],
  },
];

export const GO_DEEPER_ITEMS: OpenSourceAwardItem[] = [
  {
    id: "isle",
    kind: "oss",
    badge: "MACOS · SWIFTUI + RUST",
    title: "Isle",
    subtitle: "macOS Dynamic Island & utility hub in SwiftUI + Rust",
    description:
      "Native macOS notch hub unifying Now Playing, system HUD, file shelf, clipboard history, and cleaner.",
    highlights: [
      "SwiftUI notch HUD for Now Playing & quick system controls.",
      "Rust core for file shelf, clipboard history, and cleaner.",
    ],
    stack: ["SwiftUI", "Rust", "macOS", "Native HUD"],
    url: "https://github.com/fanggadewangga/isle",
    linkLabel: "fanggadewangga/isle",
    iconPath: "/assets/store/isle/icon.png",
    previewImage: "/assets/store/isle/preview.jpg",
    codeSnippet: {
      language: "swift",
      filename: "IsleModule.swift",
      code: `struct IsleNotchHub: View {
  @State var shelf = RustShelf()
  var body: some View {
    NotchShell { FileShelf(shelf) }
  }
}`,
    },
  },
  {
    id: "volta",
    kind: "oss",
    badge: "KMP LIBRARY · MAVEN CENTRAL",
    title: "Volta",
    subtitle: "Compose Multiplatform Battery Intelligence Library",
    description:
      "Reactive KMP library on Maven Central exposing battery level, charging state, and power telemetry across Android, iOS, Desktop, and Web.",
    highlights: [
      "Unified Coroutines Flow API across 4 Compose targets.",
      "Zero-boilerplate rememberVolta() hook on Maven Central.",
    ],
    stack: ["Kotlin Multiplatform", "Compose Multiplatform", "Maven Central"],
    url: "https://github.com/techie-labs/volta",
    linkLabel: "techie-labs/volta",
    iconPath: "/assets/store/volta/logo.svg",
    previewImage: "/assets/store/volta/banner.svg",
    codeSnippet: {
      language: "kotlin",
      filename: "BatteryStatusBanner.kt",
      code: `@Composable fun BatteryBanner() {
  val v = rememberVolta()
  val s by v.state.collectAsState()
  Text("Power: \${s.level}%")
}`,
    },
  },
  {
    id: "kameleoon",
    kind: "oss",
    badge: "KMP TEMPLATE · TOOLING",
    title: "Kameleoon",
    subtitle: "Production KMP & Compose Multiplatform Library Template",
    description:
      "Open-source KMP library scaffold pre-wired with CI/CD, Maven Central publishing, Spotless, and Detekt.",
    highlights: [
      "Automated Maven Central signing and GitHub Actions CI/CD.",
      "Pre-configured Spotless formatting and Detekt static rules.",
    ],
    stack: ["KMP", "Maven Central", "CI/CD", "Spotless & Detekt"],
    url: "https://github.com/techie-labs/kameleoon",
    linkLabel: "techie-labs/kameleoon",
    iconPath: "/assets/store/kameleoon/logo.svg",
    previewImage: "/assets/store/kameleoon/banner.svg",
    codeSnippet: {
      language: "bash",
      filename: "publish-check.sh",
      code: `./gradlew spotlessCheck detekt \\
  allTests

./gradlew publishToMavenCentral \\
  --no-configuration-cache`,
    },
  },
  {
    id: "google-hackfest",
    kind: "award",
    badge: "3RD PLACE · GOOGLE HACKFEST",
    title: "Google HackFest",
    subtitle: "Stuntion — Android child nutrition & stunting prevention",
    description:
      "3rd Place at Google HackFest for Stuntion, a Jetpack Compose app backed by Ktor, PostgreSQL, and Firebase.",
    highlights: [
      "Built full-stack Android + Ktor + PostgreSQL growth tracker.",
      "Awarded 3rd Place among nationwide university teams.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Ktor", "PostgreSQL", "Firebase"],
    url: "https://github.com/fanggadewangga/Stuntion",
    linkLabel: "View Stuntion Repo",
    imageUrl: "/assets/images/hackfest.jpg",
    imageCaption:
      "Google HackFest 2023 — 3rd Place Winner (Rp2,500,000) with Team Killjoy (Stuntion)",
  },
];

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "stuntion",
    title: "Stuntion: Stunting Prevention",
    year: "2023",
    category: "Mobile · Top 100 GSC",
    summary:
      "Child nutrition & stunting prevention Android app with Jetpack Compose, Ktor, PostgreSQL, and Firebase.",
    stack: ["Kotlin", "Jetpack Compose", "Ktor", "PostgreSQL", "Firebase"],
    githubUrl: "https://github.com/fanggadewangga/Stuntion",
    repoStatus: "public",
    thumbnailUrl: "/assets/store/archive/stuntion.jpg",
  },
  {
    id: "kapas",
    title: "Kapas: Kerja Lepas",
    year: "2023",
    category: "Mobile · 1st MAGE 8 ITS",
    summary:
      "Location-based daily-work Android app with application tracking and employer reviews.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Ktor", "Google Maps"],
    githubUrl: "https://github.com/fanggadewangga/Kapas",
    repoStatus: "public",
    thumbnailUrl: "/assets/store/archive/kapas.jpg",
  },
  {
    id: "tangkis",
    title: "Tangkis",
    year: "2023",
    category: "Mobile",
    summary:
      "Safety and mental health Android app with emergency reporting and Google Maps.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Ktor", "Google Maps"],
    githubUrl: "https://github.com/fanggadewangga/Tangkis",
    repoStatus: "public",
    thumbnailUrl: "/assets/store/archive/tangkis.jpg",
  },
  {
    id: "bank-sampah-delima",
    title: "Bank Sampah Delima",
    year: "2023",
    category: "Mobile",
    summary:
      "Community waste-bank Android app for RW 5 Dinoyo tracking recycling deposits.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase"],
    githubUrl: "https://github.com/fahmigutawan/Jetpack-BankSampahRW5",
    repoStatus: "public",
    thumbnailUrl: "/assets/store/archive/delima.jpg",
  },
  {
    id: "asha",
    title: "Asha",
    year: "2022",
    category: "Mobile · 2nd GSC Prep",
    summary:
      "Social impact Android build awarded 2nd Best at GSC Preparation Camp UB.",
    stack: ["Kotlin", "Android", "Firebase"],
    githubUrl: "https://github.com/fanggadewangga/asha",
    repoStatus: "public",
  },
  {
    id: "hunter",
    title: "Hunter",
    year: "2022",
    category: "Mobile · 3rd Hackjam",
    summary:
      "Android build securing 3rd Winner at Raion Hackjam among university teams.",
    stack: ["Kotlin", "Android", "Firebase"],
    githubUrl: "https://github.com/fanggadewangga/Hunter",
    repoStatus: "public",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@fanggadewangga",
    url: "https://github.com/fanggadewangga",
    kind: "github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "faiqaryadewangga",
    url: "https://www.linkedin.com/in/faiqaryadewangga",
    kind: "linkedin",
  },
  {
    id: "email",
    label: "Email",
    handle: "faiqarya.dev@gmail.com",
    url: "mailto:faiqarya.dev@gmail.com",
    kind: "email",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@fanggadewangga",
    url: "https://www.instagram.com/fanggadewangga",
    kind: "instagram",
  },
];

/* ==========================================================================
   Priority-Separated Career Domains (Derived from Single Source of Truth)
   ========================================================================== */

const APP_BY_ID: Record<string, ShippedApp> = Object.fromEntries(
  SHIPPED_APPS.map((app) => [app.id, app])
);

export const PERSONAL_INDIE_APP: ShippedApp = APP_BY_ID.muslimpath;

export const FORMAL_EXPERIENCES: FormalExperienceItem[] = [
  {
    id: "bri",
    index: "01",
    role: "Mobile Developer",
    employmentType: "Full-Time",
    company: "Bank Rakyat Indonesia (BRI)",
    companyLogo: "/assets/images/bri.svg",
    location: "Jakarta, ID",
    periodLabel: "Aug 2025 – Present",
    isCurrent: true,
    url: APP_BY_ID.qlola.storeListing.storeUrl,
    ctaLabel: "Google Play",
    roleSummary: APP_BY_ID.qlola.roleSummary,
    roleContributions: APP_BY_ID.qlola.roleContributions,
    stack: APP_BY_ID.qlola.stack,
    shippedApp: APP_BY_ID.qlola,
    shippedApps: [APP_BY_ID.qlola],
  },
  {
    id: "fata-organa-solusi",
    index: "02",
    role: "Android Developer",
    employmentType: "Part-Time · Remote",
    company: "Fata Organa Solusi",
    companyLogo: "/assets/images/fos.png",
    location: "Japan (via CAC)",
    periodLabel: "Jun 2025 – Mar 2026",
    isCurrent: false,
    url: APP_BY_ID.kachimen.storeListing.storeUrl,
    ctaLabel: "Google Play",
    roleSummary:
      "Shipped 3 production Android apps for Japan with CAC across AI interview video, real-time emotion sensing, and enterprise operations.",
    roleContributions: APP_BY_ID.kachimen.roleContributions,
    stack: ["Kotlin", "Camera & Media", "Clean Architecture", "Firebase"],
    shippedApp: APP_BY_ID.kachimen,
    shippedApps: [
      APP_BY_ID.kachimen,
      APP_BY_ID.kokorosensor,
      APP_BY_ID.opelab,
    ],
  },
  {
    id: "stealth",
    index: "03",
    role: "Android Developer",
    employmentType: "Contract · Remote",
    company: "Stealth Startup",
    companyLogo: "/assets/images/stealth.png",
    location: "Remote · RU / IN / EG",
    periodLabel: "Mar 2025 – May 2025",
    isCurrent: false,
    url: "https://www.linkedin.com/company/stealth-startup-community/",
    ctaLabel: "Visit Stealth",
    roleSummary:
      "Built core Kotlin features, MVVM state flows, and backend API integrations for a consumer dating app with an international team.",
    roleContributions: [
      { icon: "code", title: "Core Kotlin Features", tag: "Consumer App" },
      { icon: "flame", title: "Firebase Integration", tag: "Auth & Realtime" },
      { icon: "globe", title: "Multinational Ops", tag: "RU · IN · EG" },
    ],
    stack: ["Kotlin", "MVVM", "Firebase", "REST API"],
    architectureVisual: {
      eyebrow: "MULTINATIONAL CONSUMER APP",
      title: "International Mobile Delivery",
      footerLeft: "KOTLIN · MVVM · FIREBASE",
      footerRight: "RU · IN · EG TEAM",
      modules: [
        {
          id: "features",
          title: "Core Kotlin UI",
          meta: "HIGH-FIDELITY UX",
          iconKind: "ui",
        },
        {
          id: "api",
          title: "Backend & Auth",
          meta: "REST & FIREBASE",
          iconKind: "api",
        },
        {
          id: "collab",
          title: "Global Async Ops",
          meta: "CROSS-BORDER TEAM",
          iconKind: "globe",
        },
      ],
    },
  },
  {
    id: "pt-otak-kanan",
    index: "04",
    role: "Mobile Developer",
    employmentType: "Internship",
    company: "PT Otak Kanan",
    companyLogo: "/assets/images/otak-kanan.png",
    location: "Surabaya, ID",
    periodLabel: "Feb 2024 – Jun 2024",
    isCurrent: false,
    url: "https://otakkanan.co.id/",
    ctaLabel: "Visit Website",
    roleSummary:
      "Built internal and client mobile apps across Kotlin (MVVM) and Flutter (GetX) with WorkManager, push notifications, and deep linking.",
    roleContributions: [
      { icon: "smartphone", title: "Flutter & Kotlin Apps", tag: "Compose · Dart" },
      { icon: "bell", title: "WorkManager & Push", tag: "Background Jobs" },
      { icon: "link", title: "Deep Linking & Firebase", tag: "App Routing" },
    ],
    stack: ["Kotlin", "Flutter", "Firebase", "REST API"],
    architectureVisual: {
      eyebrow: "INTERNAL & CLIENT DELIVERY",
      title: "Mobile Engineering Architecture",
      footerLeft: "KOTLIN · FLUTTER · FIREBASE",
      footerRight: "SURABAYA · ID",
      modules: [
        {
          id: "ui",
          title: "Compose & Flutter",
          meta: "MVVM · GETX",
          iconKind: "ui",
        },
        {
          id: "jobs",
          title: "WorkManager & Push",
          meta: "BACKGROUND SYNC",
          iconKind: "jobs",
        },
        {
          id: "links",
          title: "Deep Links & Cloud",
          meta: "FIREBASE ROUTING",
          iconKind: "links",
        },
      ],
    },
  },
  {
    id: "little-brain-boosters",
    index: "05",
    role: "Android Developer",
    employmentType: "Part-Time · Remote",
    company: "Little Brain Boosters",
    companyLogo: "/assets/images/lbb.png",
    location: "Amsterdam, NL",
    periodLabel: "Aug 2023 – Dec 2024",
    isCurrent: false,
    url: "https://www.dopalearn.com/",
    ctaLabel: "Visit Dopalearn",
    roleSummary:
      "Developed the Dopalearn Android learning app with a global remote team, shipping Kotlin screens, Google Play Billing, and Firebase flows.",
    roleContributions: [
      { icon: "smartphone", title: "Kotlin Mobile UI", tag: "Dopalearn App" },
      { icon: "credit-card", title: "Google Play Billing", tag: "IAP & Subs" },
      { icon: "flame", title: "Firebase Backend", tag: "Sync & Analytics" },
    ],
    stack: ["Kotlin", "Google Play Billing", "MVVM", "Firebase"],
    architectureVisual: {
      eyebrow: "DOPALEARN · GLOBAL EDTECH",
      title: "Subscription & Learning Platform",
      footerLeft: "KOTLIN · PLAY BILLING · MVVM",
      footerRight: "AMSTERDAM · NL",
      modules: [
        {
          id: "ui",
          title: "Dopalearn Mobile",
          meta: "KOTLIN SCREENS",
          iconKind: "ui",
        },
        {
          id: "billing",
          title: "Google Play Billing",
          meta: "IAP & SUBSCRIPTIONS",
          iconKind: "billing",
        },
        {
          id: "sync",
          title: "Firebase & State",
          meta: "MVVM DATA FLOW",
          iconKind: "api",
        },
      ],
    },
  },
];

export const FREELANCE_PROJECTS: FreelanceProjectItem[] = [
  {
    id: "mindtain",
    index: "01",
    name: "MinDTain",
    clientLabel: "Techie Labs × FKG Universitas Brawijaya & UNAIR",
    railMeta: "Health-Tech · 2025–Now",
    clientLogo: "/assets/store/mindtain/logo.svg",
    marketTag: "ID · HEALTH-TECH RESEARCH",
    periodLabel: "Jan 2025 – Present",
    startDate: "2025-01",
    statusBadge: "LIVE WEB & MOBILE",
    statusTone: "live",
    role: "Android & Platform Engineer",
    roleSummary:
      "Engineered pediatric Caries Risk Assessment (CRA) mobile & screening platform in collaboration with FKG UB & UNAIR (HKI SINTA 6671204).",
    roleContributions: [
      { icon: "activity", title: "Multilevel CRA", tag: "Ages 6–12" },
      { icon: "layers", title: "Multi-Module UI", tag: "Jetpack Compose" },
      { icon: "award", title: "HKI SINTA 6671204", tag: "UB × UNAIR" },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Multi-Module", "Firebase"],
    url: "https://mindtain.id",
    ctaLabel: "Visit MinDTain",
    visualPreview: {
      imagePath: "/assets/store/mindtain/screen-landing.jpg",
      alt: "MinDTain pediatric Caries Risk Assessment (CRA) landing screen",
      badge: "LIVE WEB & MOBILE",
      metadataLeft: "mindtain.id · HKI SINTA 6671204",
      metadataRight: "FKG UB × UNAIR",
      screens: [
        {
          id: "landing",
          label: "Landing",
          imagePath: "/assets/store/mindtain/screen-landing.jpg",
          alt: "MinDTain pediatric Caries Risk Assessment landing page",
        },
        {
          id: "dashboard",
          label: "Dashboard & DMFT",
          imagePath: "/assets/store/mindtain/screen-dashboard.jpg",
          alt: "MinDTain clinical DMFT dashboard and caries risk distribution",
        },
        {
          id: "research",
          label: "UB Research",
          imagePath: "/assets/store/mindtain/screen-research.jpg",
          alt: "Comparative analysis of CAMBRA and MinDTain research publication",
        },
      ],
    },
  },
  {
    id: "favorite-gadget",
    index: "02",
    name: "Favorite Gadget",
    clientLabel: "Techie Labs · Retail Client Web Platform",
    railMeta: "Web · 2024–Now",
    clientLogo: "/assets/images/techie-labs.png",
    marketTag: "ID · E-COMMERCE CATALOG",
    periodLabel: "Jun 2024 – Present",
    startDate: "2024-06",
    statusBadge: "CLIENT WEB APP",
    statusTone: "live",
    role: "Fullstack Developer",
    roleSummary:
      "Built a fullstack web catalog facilitating pre-owned smartphone inventory and sales with Next.js, TypeScript, and PostgreSQL.",
    roleContributions: [
      { icon: "globe", title: "Next.js Storefront", tag: "TypeScript UI" },
      { icon: "layers", title: "PostgreSQL Data", tag: "Catalog Schema" },
      { icon: "rocket", title: "Client Delivery", tag: "Techie Labs" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    url: "https://github.com/fanggadewangga/favorite-gadget",
    ctaLabel: "View Repository",
    visualPreview: {
      imagePath: "/assets/store/favorite-gadget/preview.jpg",
      alt: "Favorite Gadget pre-owned smartphone catalog web application preview",
      badge: "CLIENT WEB APP",
      metadataLeft: "Next.js · TypeScript · PostgreSQL",
      metadataRight: "Techie Labs",
    },
  },
  {
    id: "bananalyze",
    index: "03",
    name: "Bananalyze",
    clientLabel: "Techie Labs × Intelligent Systems Lab, FILKOM UB",
    railMeta: "ML Android · 2024",
    clientLogo: "/assets/images/techie-labs.png",
    marketTag: "ID · ON-DEVICE ML",
    periodLabel: "Aug 2024 – Dec 2024",
    startDate: "2024-08",
    statusBadge: "RESEARCH CLIENT",
    statusTone: "live",
    role: "Android Developer",
    roleSummary:
      "Built a multi-module Jetpack Compose Android app with TensorFlow Lite for real-time banana type and natural vs. chemical ripeness detection.",
    roleContributions: [
      { icon: "cpu", title: "TensorFlow Lite", tag: "Real-Time ML" },
      { icon: "layers", title: "Multi-Module", tag: "MVVM Clean" },
      { icon: "smartphone", title: "CameraX Vision", tag: "Jetpack Compose" },
    ],
    stack: ["Kotlin", "Jetpack Compose", "TensorFlow Lite", "CameraX"],
    url: "https://github.com/techie-labs/bananalyze-android",
    ctaLabel: "View on GitHub",
  },
  {
    id: "e-wak",
    index: "04",
    name: "E-Wak",
    clientLabel: "Techie Labs · Bedali Village Fisheries Client",
    railMeta: "Flutter · 2023",
    clientLogo: "/assets/images/techie-labs.png",
    marketTag: "ID · COMMUNITY CLIENT",
    periodLabel: "Jul 2023 – Aug 2023",
    startDate: "2023-07",
    role: "Mobile Developer",
    roleSummary:
      "Delivered a Flutter & Firebase educational mobile application empowering fisheries workers in Bedali village, Malang.",
    roleContributions: [
      { icon: "smartphone", title: "Flutter Client App", tag: "Dart · Android" },
      { icon: "flame", title: "Firebase Backend", tag: "Auth & Storage" },
      { icon: "compass", title: "Google Maps", tag: "Local Fisheries" },
    ],
    stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
    url: "https://github.com/fanggadewangga/E-Wak",
    ctaLabel: "View on GitHub",
    visualPreview: {
      imagePath: "/assets/store/e-wak/preview.jpg",
      alt: "E-Wak fisheries empowerment Flutter mobile app preview",
      badge: "CLIENT DELIVERY",
      metadataLeft: "Flutter · Firebase · Google Maps",
      metadataRight: "Bedali, Malang",
    },
  },
  {
    id: "nifia",
    index: "05",
    name: "Nifia",
    clientLabel: "Techie Labs · AI CKD Screening Platform",
    railMeta: "Health-Tech AI · Ongoing",
    clientLogo: "/assets/store/nifia/logo.svg",
    marketTag: "ONGOING · HEALTH-TECH AI",
    periodLabel: "Ongoing",
    startDate: "2026-01",
    statusBadge: "ONGOING",
    statusTone: "ongoing",
    role: "Fullstack & Mobile Engineer",
    roleSummary:
      "AI-assisted CKD screening platform analyzing retinal fundus images and clinical biomarkers with SHAP explainability and telemedicine.",
    roleContributions: [
      { icon: "scan", title: "Fundus AI Screening", tag: "CKD / DKD Stage" },
      { icon: "activity", title: "SHAP Explainability", tag: "Doctor Verification" },
      { icon: "globe", title: "Puskesmas Dashboard", tag: "Telemedicine" },
    ],
    stack: ["Next.js", "TypeScript", "AI / SHAP", "Telemedicine"],
    visualPreview: {
      imagePath: "/assets/store/nifia/screen-landing.jpg",
      alt: "NIFIA non-invasive retinal fundus CKD screening platform landing screen",
      badge: "FIGMA & ACTIVE BUILD",
      metadataLeft: "NIFIA · Non-Invasive Fundus Analyzer",
      metadataRight: "Techie Labs · Ongoing",
      screens: [
        {
          id: "landing",
          label: "Landing",
          imagePath: "/assets/store/nifia/screen-landing.jpg",
          alt: "NIFIA CKD screening landing page with retinal fundus analyzer",
        },
        {
          id: "dashboard",
          label: "Dashboard",
          imagePath: "/assets/store/nifia/screen-dashboard.jpg",
          alt: "NIFIA Puskesmas clinical screening dashboard and patient activity",
        },
        {
          id: "analysis",
          label: "AI & SHAP",
          imagePath: "/assets/store/nifia/screen-analysis.jpg",
          alt: "NIFIA AI prediction result with SHAP chart, retinal fundus viewer, and doctor verification",
        },
      ],
    },
  },
];

export const OPEN_SOURCE_LIBRARIES: OpenSourceAwardItem[] =
  GO_DEEPER_ITEMS.filter((item) => item.kind === "oss");

export const EDUCATION_DATA: EducationData = {
  institution: "Universitas Brawijaya",
  degree: "B.Sc. Informatics Engineering",
  period: "Aug 2021 – Jan 2025",
  gpaBadge: "GPA 3.99 / 4.00",
  badge: "B.SC. INFORMATICS ENGINEERING",
  highlight:
    "Lab TA (Algorithms & Data Structures, 40 students) · Focused on software & mobile engineering.",
  informalEducation: {
    badge: "INFORMAL EDUCATION",
    program: "IDCamp 2023",
    organizer: "Indosat × Dicoding",
    summary:
      "Selected from 3,000+ applicants · 6 Android / Kotlin / Compose / Dart Certifications.",
  },
  achievements: [
    {
      id: "gsc-hackfest",
      icon: "trophy",
      title: "Top 100 Finalist — Google Solution Challenge 2023",
      tag: "3rd Winner — Google HackFest · Stuntion",
    },
    {
      id: "national-hackathons",
      icon: "award",
      title: "1st Winner — MAGE 8 ITS (Kapas)",
      tag: "3rd Winner — Raion Hackjam (Hunter) · 2nd Best — GSC Prep Camp (Asha)",
    },
    {
      id: "community-leadership",
      icon: "users",
      title: "Lead of Mobile Dev — Raion Community",
      tag: "26 members · Android Core Team — GDSC UB (400+ members)",
    },
  ],
  photos: [
    {
      src: "/assets/images/hackfest.jpg",
      alt: "Google HackFest 2023 — 3rd Place Winner on stage with Team Killjoy",
      caption: "Google HackFest 2023 — 3rd Place",
    },
    {
      src: "/assets/images/about1.jpeg",
      alt: "Fa'iq Arya Dewangga speaking at GDSC UB Workshop",
      caption: "GDSC UB Workshop Speaker",
    },
    {
      src: "/assets/images/gscprep2.jpg",
      alt: "GSC Preparation Camp — 2nd Best Team at Universitas Brawijaya",
      caption: "GSC Prep Camp — 2nd Best Team",
      wide: true,
    },
  ],
};

export const TECH_STACK_ITEMS: TechStackItem[] = [
  // Mobile & Multiplatform (8)
  {
    id: "kotlin",
    name: "Kotlin",
    icon: "/assets/icons/kotlin.svg",
    category: "mobile",
    usedIn: [
      "QLola Mobile (BRI)",
      "Kachimen · KokoroSensor · OpeLab",
      "MuslimPath · MinDTain · Dopalearn",
    ],
  },
  {
    id: "jetpack-compose",
    name: "Jetpack Compose",
    icon: "/assets/icons/jetpack-compose.png",
    category: "mobile",
    usedIn: [
      "MuslimPath",
      "MinDTain · Bananalyze",
      "Stuntion · Kapas · PT Otak Kanan",
    ],
  },
  {
    id: "cmp",
    name: "Compose Multiplatform",
    icon: "/assets/icons/cmp.svg",
    category: "mobile",
    usedIn: [
      "Volta (Maven Central)",
      "Kameleoon KMP Template",
      "Android · iOS · Desktop Shared UI",
    ],
  },
  {
    id: "flutter",
    name: "Flutter",
    icon: "/assets/icons/flutter.svg",
    category: "mobile",
    usedIn: [
      "QLola Mobile (BRI)",
      "PT Otak Kanan (GetX)",
      "E-Wak Client App",
    ],
  },
  {
    id: "dart",
    name: "Dart",
    icon: "/assets/icons/dart.svg",
    category: "mobile",
    usedIn: [
      "QLola Mobile (BRI)",
      "PT Otak Kanan · E-Wak",
      "GDSC UB Flutter Modules",
    ],
  },
  {
    id: "swift",
    name: "Swift",
    icon: "/assets/icons/swift.svg",
    category: "mobile",
    usedIn: [
      "QLola Mobile iOS (BRI)",
      "Isle (SwiftUI + Rust macOS HUD)",
    ],
  },
  {
    id: "react-native",
    name: "React Native",
    icon: "/assets/icons/react-native.png",
    category: "mobile",
    usedIn: [
      "Cross-Platform Mobile Prototypes",
      "Techie Labs Client Experiments",
    ],
  },
  {
    id: "expo",
    name: "Expo",
    icon: "/assets/icons/expo.png",
    category: "mobile",
    usedIn: [
      "Rapid Cross-Platform Delivery",
      "Managed Mobile Builds & Previews",
    ],
  },
  // Web, Backend & Data (8)
  {
    id: "typescript",
    name: "TypeScript",
    icon: "/assets/icons/typescript.png",
    category: "web-backend",
    usedIn: [
      "Nifia (AI CKD Screening)",
      "Favorite Gadget",
      "Portfolio Web Architecture",
    ],
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "/assets/icons/javascript.svg",
    category: "web-backend",
    usedIn: [
      "Web Front-End & Client Tooling",
      "Interactive Browser Workflows",
    ],
  },
  {
    id: "nextjs",
    name: "Next.js",
    icon: "/assets/icons/nextjs.png",
    category: "web-backend",
    usedIn: [
      "Nifia · Techie Labs",
      "Favorite Gadget Storefront",
      "Portfolio (App Router)",
    ],
  },
  {
    id: "react",
    name: "React",
    icon: "/assets/icons/reactjs.png",
    category: "web-backend",
    usedIn: [
      "Nifia · MinDTain Web UI",
      "Favorite Gadget",
      "Design System Components",
    ],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: "/assets/icons/tailwind.svg",
    category: "web-backend",
    usedIn: [
      "Nifia · Favorite Gadget",
      "Mistral-Inspired Portfolio System",
    ],
  },
  {
    id: "ktor",
    name: "Ktor",
    icon: "/assets/icons/ktor.svg",
    category: "web-backend",
    usedIn: [
      "Stuntion (Top 100 GSC)",
      "Kapas (1st MAGE 8 ITS)",
      "Tangkis Kotlin REST APIs",
    ],
  },
  {
    id: "firebase",
    name: "Firebase",
    icon: "/assets/icons/firebase.png",
    category: "web-backend",
    usedIn: [
      "BRI & Fata Organa Solusi",
      "Dopalearn · PT Otak Kanan",
      "MinDTain · E-Wak · Stuntion",
    ],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    icon: "/assets/icons/postgresql.png",
    category: "web-backend",
    usedIn: [
      "Favorite Gadget (Techie Labs)",
      "Stuntion · Kapas Backends",
    ],
  },
];
