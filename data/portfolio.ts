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
    logoPath: "/assets/images/bri.svg",
    url: "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token",
  },
  {
    id: "fos",
    name: "Fata Organa Solusi",
    market: "JP · AI & Enterprise",
    logoPath: "/assets/images/fos.png",
    url: "https://play.google.com/store/apps/details?id=jp.co.cac.kachimen",
  },
  {
    id: "stealth",
    name: "Stealth",
    market: "RU · Consumer",
    logoPath: "/assets/images/stealth.png",
    url: "https://www.linkedin.com/company/stealth-startup-community/",
  },
  {
    id: "otak-kanan",
    name: "PT Otak Kanan",
    market: "ID · Software House",
    logoPath: "/assets/images/otak-kanan.png",
    url: "https://otakkanan.co.id/",
  },
  {
    id: "lbb",
    name: "Little Brain Boosters",
    market: "Global · EdTech",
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
      "Swift / iOS",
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
    id: "volta",
    kind: "oss",
    badge: "KMP LIBRARY · OPEN SOURCE",
    title: "Volta",
    subtitle: "Compose Multiplatform battery telemetry for 4 targets",
    description:
      "Reactive KMP library exposing battery level, charging state, and power-saving telemetry across Android, iOS, Desktop, and Web.",
    highlights: [
      "Unified Coroutines Flow API across 4 Compose targets.",
      "Zero-boilerplate rememberVolta() hook for Compose UI.",
    ],
    stack: ["Kotlin Multiplatform", "Compose Multiplatform", "Coroutines Flow"],
    url: "https://github.com/techie-labs/volta",
    linkLabel: "techie-labs/volta",
    codeSnippet: {
      language: "kotlin",
      filename: "BatteryStatusBanner.kt",
      code: `@Composable
fun BatteryBanner(
    volta: Volta = rememberVolta()
) {
    val state by volta.batteryState
        .collectAsState()
    Text(
        "Power: \${state.level}% " +
        "· \${state.chargingState}"
    )
}`,
    },
  },
  {
    id: "kameleoon",
    kind: "oss",
    badge: "KMP TEMPLATE · TOOLING",
    title: "Kameleoon",
    subtitle: "Production KMP & Compose Multiplatform library scaffold",
    description:
      "Open-source KMP library template pre-wired with Maven Central publishing, GitHub Actions CI/CD, Spotless, and Detekt.",
    highlights: [
      "Automated Maven Central signing and CI verification pipeline.",
      "Pre-configured Spotless formatting and Detekt static rules.",
    ],
    stack: ["KMP", "Maven Publishing", "GitHub Actions", "Spotless & Detekt"],
    url: "https://github.com/techie-labs/kameleoon",
    linkLabel: "techie-labs/kameleoon",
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
    category: "Mobile App",
    summary:
      "Android stunting prevention app with Jetpack Compose, Ktor, PostgreSQL, and Firebase.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Ktor", "PostgreSQL"],
    githubUrl: "https://github.com/fanggadewangga/Stuntion",
    repoStatus: "public",
    thumbnailUrl: "/assets/images/stuntion.png",
  },
  {
    id: "tangkis",
    title: "Tangkis: Tangani Kekerasan Seksual",
    category: "Mobile App",
    summary:
      "Safety and mental health Android app with emergency reporting and Google Maps.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Ktor", "Google Maps"],
    githubUrl: "https://github.com/fanggadewangga/Tangkis",
    repoStatus: "public",
    thumbnailUrl: "/assets/images/tangkis.png",
  },
  {
    id: "favorite-gadget",
    title: "Favorite Gadget",
    category: "Web App",
    summary:
      "Pre-owned smartphone storefront with Next.js SSR, TypeScript, Tailwind, and MongoDB.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    githubUrl: "https://github.com/fanggadewangga/favorite-gadget",
    repoStatus: "public",
    thumbnailUrl: "/assets/images/favorite-gadget.png",
  },
  {
    id: "e-wak",
    title: "E-Wak",
    category: "Mobile App",
    summary:
      "Fisheries education platform built with Flutter, Firebase, and Google Maps.",
    stack: ["Flutter", "Dart", "Firebase", "Google Maps"],
    githubUrl: "https://github.com/fanggadewangga/E-Wak",
    repoStatus: "public",
    thumbnailUrl: "/assets/images/e-wak.png",
  },
  {
    id: "bank-sampah-delima",
    title: "Bank Sampah Delima",
    category: "Mobile App",
    summary:
      "Community waste-bank Android app for RW 5 Dinoyo tracking recycling deposits.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase"],
    githubUrl: "https://github.com/fahmigutawan/Jetpack-BankSampahRW5",
    repoStatus: "public",
    thumbnailUrl: "/assets/images/delima.png",
  },
  {
    id: "kapas",
    title: "Kapas: Kerja Lepas",
    category: "Mobile App",
    summary:
      "Location-based daily-work Android app with application tracking and employer reviews.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Ktor", "Google Maps"],
    githubUrl: undefined,
    repoStatus: "private",
    thumbnailUrl: "/assets/images/kapas.png",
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
    company: "Bank Rakyat Indonesia (BRI)",
    companyLogo: "/assets/images/bri.svg",
    location: "Indonesia · Full-Time",
    periodLabel: "Aug 2025 – Present",
    isCurrent: true,
    url: APP_BY_ID.qlola.storeListing.storeUrl,
    ctaLabel: "Google Play",
    roleSummary: APP_BY_ID.qlola.roleSummary,
    roleContributions: APP_BY_ID.qlola.roleContributions,
    stack: APP_BY_ID.qlola.stack,
    shippedApp: APP_BY_ID.qlola,
  },
  {
    id: "pt-otak-kanan",
    index: "02",
    role: "Mobile Developer",
    company: "PT Otak Kanan",
    companyLogo: "/assets/images/otak-kanan.png",
    location: "Indonesia · Full-Time",
    periodLabel: "Feb 2024 – Jun 2024",
    isCurrent: false,
    url: "https://otakkanan.co.id/",
    ctaLabel: "Visit Website",
    roleSummary:
      "Built internal and client mobile apps across Kotlin, Jetpack Compose, and Flutter.",
    roleContributions: [
      {
        icon: "smartphone",
        title: "Flutter & Kotlin Apps",
        tag: "Compose · Dart",
      },
      {
        icon: "bell",
        title: "WorkManager & Push",
        tag: "Background Jobs",
      },
      {
        icon: "link",
        title: "Deep Linking & Firebase",
        tag: "App Routing",
      },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Flutter", "Dart", "Firebase"],
  },
];

export const FREELANCE_PROJECTS: FreelanceProjectItem[] = [
  {
    id: "kachimen",
    index: "01",
    name: APP_BY_ID.kachimen.name,
    clientLabel: "Fata Organa Solusi × CAC · Japan",
    clientLogo: "/assets/images/fos.png",
    marketTag: APP_BY_ID.kachimen.marketTag,
    periodLabel: "Jun 2025 – Present",
    startDate: "2025-06",
    role: APP_BY_ID.kachimen.role,
    roleSummary: APP_BY_ID.kachimen.roleSummary,
    roleContributions: APP_BY_ID.kachimen.roleContributions,
    stack: APP_BY_ID.kachimen.stack,
    url: APP_BY_ID.kachimen.storeListing.storeUrl,
    ctaLabel: APP_BY_ID.kachimen.storeListing.storeLabel,
    shippedApp: APP_BY_ID.kachimen,
  },
  {
    id: "kokorosensor",
    index: "02",
    name: APP_BY_ID.kokorosensor.name,
    clientLabel: "Fata Organa Solusi × CAC · Japan",
    clientLogo: "/assets/images/fos.png",
    marketTag: APP_BY_ID.kokorosensor.marketTag,
    periodLabel: "Jun 2025 – Present",
    startDate: "2025-06",
    role: APP_BY_ID.kokorosensor.role,
    roleSummary: APP_BY_ID.kokorosensor.roleSummary,
    roleContributions: APP_BY_ID.kokorosensor.roleContributions,
    stack: APP_BY_ID.kokorosensor.stack,
    url: APP_BY_ID.kokorosensor.storeListing.storeUrl,
    ctaLabel: APP_BY_ID.kokorosensor.storeListing.storeLabel,
    shippedApp: APP_BY_ID.kokorosensor,
  },
  {
    id: "opelab",
    index: "03",
    name: APP_BY_ID.opelab.name,
    clientLabel: "Fata Organa Solusi × CAC · Japan",
    clientLogo: "/assets/images/fos.png",
    marketTag: APP_BY_ID.opelab.marketTag,
    periodLabel: "Jun 2025 – Present",
    startDate: "2025-06",
    role: APP_BY_ID.opelab.role,
    roleSummary: APP_BY_ID.opelab.roleSummary,
    roleContributions: APP_BY_ID.opelab.roleContributions,
    stack: APP_BY_ID.opelab.stack,
    url: APP_BY_ID.opelab.storeListing.storeUrl,
    ctaLabel: APP_BY_ID.opelab.storeListing.storeLabel,
    shippedApp: APP_BY_ID.opelab,
  },
  {
    id: "stealth",
    index: "04",
    name: "Stealth Dating App",
    clientLabel: "Multinational Team · RU / IN / EG",
    clientLogo: "/assets/images/stealth.png",
    marketTag: "RU · CONSUMER",
    periodLabel: "Mar 2025 – May 2025",
    startDate: "2025-03",
    role: "Android Developer · Freelance",
    roleSummary:
      "Built core Kotlin features and Firebase flows with engineers across RU, IN, and EG.",
    roleContributions: [
      {
        icon: "code",
        title: "Core Kotlin Features",
        tag: "Consumer App",
      },
      {
        icon: "flame",
        title: "Firebase Integration",
        tag: "Auth & Realtime",
      },
      {
        icon: "globe",
        title: "English Multinational Ops",
        tag: "RU · IN · EG",
      },
    ],
    stack: ["Kotlin", "Firebase", "REST API"],
    url: "https://www.linkedin.com/company/stealth-startup-community/",
    ctaLabel: "Visit Stealth",
  },
  {
    id: "dopalearn",
    index: "05",
    name: "Dopalearn",
    clientLabel: "Little Brain Boosters · Global EdTech",
    clientLogo: "/assets/images/lbb.png",
    marketTag: "GLOBAL · EDTECH",
    periodLabel: "Aug 2023 – Dec 2024",
    startDate: "2023-08",
    role: "Android Developer · Remote",
    roleSummary:
      "Developed responsive Kotlin screens and Firebase backend flows for global learners.",
    roleContributions: [
      {
        icon: "smartphone",
        title: "Kotlin Mobile UI",
        tag: "Responsive UX",
      },
      {
        icon: "flame",
        title: "Firebase Backend",
        tag: "Sync & Analytics",
      },
      {
        icon: "globe",
        title: "Global Remote Delivery",
        tag: "EdTech Product",
      },
    ],
    stack: ["Kotlin", "Firebase", "Android SDK"],
    url: "https://www.dopalearn.com/",
    ctaLabel: "Visit Dopalearn",
  },
];

export const OPEN_SOURCE_LIBRARIES: OpenSourceAwardItem[] =
  GO_DEEPER_ITEMS.filter((item) => item.kind === "oss");

export const EDUCATION_DATA: EducationData = {
  institution: "Universitas Brawijaya",
  degree: "B.Sc. Computer Science / Informatics Engineering",
  badge: "B.SC. COMPUTER SCIENCE",
  highlight:
    "Focused on software engineering, mobile architecture, and active developer community leadership.",
  achievements: [
    {
      id: "google-hackfest",
      icon: "trophy",
      title: "Google HackFest 2023 — 3rd Place Winner",
      tag: "Stuntion · Team Killjoy · Rp2.5M",
    },
    {
      id: "gsc-prep",
      icon: "award",
      title: "GSC Preparation Camp — 2nd Best Team",
      tag: "Universitas Brawijaya",
    },
    {
      id: "technical-leadership",
      icon: "users",
      title: "Technical Leadership",
      tag: "GDSC UB Workshop Speaker & Raion Community",
    },
  ],
  photos: [
    {
      src: "/assets/images/hackfest.jpg",
      alt: "Google HackFest 2023 — 3rd Place Winner on stage with Team Killjoy",
      caption: "Google HackFest 2023 — 3rd Place Winner on stage",
    },
    {
      src: "/assets/images/about1.jpeg",
      alt: "Fa'iq Arya Dewangga speaking at GDSC UB Workshop",
      caption: "GDSC UB Workshop Speaker",
    },
    {
      src: "/assets/images/gscprep2.jpg",
      alt: "GSC Preparation Camp — 2nd Best Team at Universitas Brawijaya",
      caption: "GSC Preparation Camp — 2nd Best Team · Universitas Brawijaya",
      wide: true,
    },
  ],
};
