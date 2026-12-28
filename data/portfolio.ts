import type {
  ArchiveItem,
  CapabilityGroup,
  ExperienceItem,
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
  role: "Mobile Engineer",
  eyebrow: "MOBILE ENGINEER · ANDROID · KMP · FLUTTER · iOS",
  headline: "Shipping production mobile apps across Indonesia & Japan.",
  subheadline:
    "Mobile Developer at Bank Rakyat Indonesia (BRI) and Android Engineer at Fata Organa Solusi delivering enterprise banking authentication, AI emotion-sensing pipelines, and Kotlin Multiplatform open-source libraries.",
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
    subtitle: "Daily Muslim companion with Quran audio, prayer schedule & Qibla",
    marketTag: "ID · CONSUMER",
    role: "Indie / End-to-End Mobile Engineer",
    organization: "Independent Release",
    summary:
      "End-to-end consumer Android application published on Google Play, engineered for fast offline Quran reading, synchronized audio playback, location-aware prayer schedules, Qibla compass calibration, and reliable daily notification reminders.",
    highlights: [
      "Built full Quran reading & audio streaming experience with offline caching and bookmark persistence.",
      "Implemented GPS-based prayer time calculation, Qibla compass sensor fusion, and exact-alarm daily reminders.",
      "Owned architecture, UI craft, Play Store release signing, and production crash monitoring end-to-end.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "WorkManager", "Location & Sensors"],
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
        "Sensor-Fused Qibla Compass",
        "Exact-Alarm Reminders",
      ],
    },
    links: [
      {
        label: "Google Play Search",
        url: "https://play.google.com/store/search?q=MuslimPath%20Sahabat%20Muslim&c=apps",
        kind: "playstore",
      },
    ],
  },
  {
    id: "kachimen",
    index: "02",
    name: "Kachimen (KCM)",
    subtitle: "AI interview coaching & selection video analysis for Japan",
    marketTag: "JP · AI / HR-TECH",
    role: "Android Engineer",
    organization: "Fata Organa Solusi × CAC",
    summary:
      "Production Android application live in the Japanese HR-Tech market, enabling job candidates to practice interviews and submit selection videos analyzed with AI facial expression and voice emotion telemetry.",
    highlights: [
      "Engineered stable video capture, upload resilience, and responsive interview playback flows in Kotlin.",
      "Integrated facial expression and voice emotion analysis results into actionable candidate feedback screens.",
      "Debugged device-specific camera/media edge cases across Japanese Android OEMs in dev and production.",
    ],
    stack: ["Kotlin", "Android Camera & Media", "AI Video Analysis", "REST API"],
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
        "AI Facial Expression Feedback",
        "Voice Emotion Telemetry",
        "Selection Video Recording",
        "Japanese OEM Stability",
      ],
    },
    links: [
      {
        label: "Google Play Store",
        url: "https://play.google.com/store/apps/details?id=jp.co.cac.kachimen",
        kind: "playstore",
      },
    ],
  },
  {
    id: "kokorosensor",
    index: "03",
    name: "KokoroSensor",
    subtitle: "Real-time AI facial micro-expression & emotion sensing app",
    marketTag: "JP · AI / EMOTION-TECH",
    role: "Android Engineer",
    organization: "Fata Organa Solusi × CAC",
    summary:
      "Emotion-sensing mobile application built for the Japanese market, running real-time camera and video frame pipelines to capture FACS facial micro-expressions and surface structured affective telemetry.",
    highlights: [
      "Implemented low-latency camera and video processing pipelines tuned for continuous frame analysis.",
      "Built telemetry visualization flows for FACS-derived micro-expression and emotion signals.",
      "Collaborated with Japanese product and QA teams to validate frame accuracy and release reliability.",
    ],
    stack: ["Kotlin", "CameraX / Media", "FACS Telemetry", "Clean Architecture"],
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
    links: [],
  },
  {
    id: "opelab",
    index: "04",
    name: "OpeLab (OPE職見Lab)",
    subtitle: "Enterprise IT engineer mobile platform for Japanese operations",
    marketTag: "JP · ENTERPRISE",
    role: "Android Engineer",
    organization: "Fata Organa Solusi × CAC",
    summary:
      "Restricted-access enterprise Android application supporting business and IT engineering workflows in Japan. Built for strict authentication boundaries, deterministic state handling, and zero-downtime production releases.",
    highlights: [
      "Delivered modular Kotlin feature layers aligned with enterprise security and restricted auth policies.",
      "Maintained high release stability through structured QA cycles and production issue triage.",
      "Engineered clean API integration boundaries with clear separation between auth, domain, and UI layers.",
    ],
    stack: ["Kotlin", "Enterprise Auth", "Clean Architecture", "CI/CD Delivery"],
    visualMode: "schematic",
    schematicSpec: {
      classification: "NDA-SAFE ARCHITECTURAL PREVIEW",
      architectureTitle: "Enterprise Client Boundary & Release Pipeline",
      modules: [
        {
          name: "Presentation & State",
          role: "Deterministic UI states, form validation, and role-gated navigation",
          layer: "client",
        },
        {
          name: "Restricted Auth Gate",
          role: "Enterprise token lifecycle, session expiry guard, and encrypted local store",
          layer: "security",
        },
        {
          name: "Domain & API Adapter",
          role: "Typed service contracts, retry policies, and offline-safe error mapping",
          layer: "platform",
        },
        {
          name: "QA & Release Track",
          role: "Staged dev/staging verification and stable Japanese enterprise rollouts",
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
        "Verified multi-environment staging before production promotion",
      ],
    },
    links: [],
    ndaNote:
      "Visual preview rendered as an NDA-safe architectural schematic. No proprietary screens or internal client data are exposed.",
  },
  {
    id: "qlola",
    index: "05",
    name: "QLola Mobile",
    subtitle: "Corporate banking Mobile Approval & TOTP security token",
    marketTag: "ID · ENTERPRISE BANKING",
    role: "Mobile Developer",
    organization: "Bank Rakyat Indonesia (BRI)",
    summary:
      "Enterprise corporate banking companion for Bank Rakyat Indonesia, powering high-trust Mobile Approval workflows and Time-Based One-Time Password (TOTP) authentication across Android, Flutter, and iOS.",
    highlights: [
      "Developed and maintained Mobile Approval features and TOTP cryptographic authentication flows.",
      "Contributed across native Android (Kotlin), Flutter, and native iOS (Swift) codebases.",
      "Managed dual-platform Android and iOS release pipelines alongside backend and QA teams.",
    ],
    stack: ["Kotlin", "Flutter", "Swift (iOS)", "TOTP Auth", "Release Engineering"],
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
        "TOTP Secure Authentication",
        "Cross-Platform Native + Flutter",
        "Dual-Store Release Pipeline",
      ],
    },
    links: [
      {
        label: "Google Play Store",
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
      "Building and releasing QLola Mobile corporate banking approval and TOTP authentication across Android, Flutter, and iOS.",
    highlights: [
      "Developed and maintained QLola Mobile Approval workflows and Time-Based One-Time Password (TOTP) authentication.",
      "Contributed across Android (Kotlin), Flutter, and iOS (Swift) platforms with backend and QA alignment.",
      "Managed dual-platform production release processes and resolved critical dev/prod stability issues.",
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
      "Shipping production Android applications for the Japanese market in partnership with CAC, spanning AI interview coaching, emotion sensing, and enterprise operations.",
    highlights: [
      "Developed and maintained Kachimen (KCM), an AI interview practice and selection video analysis app live on Google Play Japan.",
      "Engineered KokoroSensor real-time camera/video emotion-sensing features and FACS micro-expression telemetry flows.",
      "Delivered OpeLab (OPE職見Lab), a restricted-access Japanese enterprise mobile application with strict release stability.",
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
      "Engineered core Android features and Firebase integrations for a Russian-market consumer dating app in an international team.",
    highlights: [
      "Collaborated in English across engineers from India, Egypt, and Russia to ship core consumer features.",
      "Translated high-fidelity product designs into clean Kotlin modules and reliable backend integrations.",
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
      "Built internal and client mobile applications using Kotlin, Jetpack Compose, and Flutter with background work and deep linking.",
    highlights: [
      "Implemented WorkManager background scheduling, push notifications, Firebase services, and app deep linking.",
      "Delivered responsive UI across Jetpack Compose and Flutter codebases.",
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
      "Developed the Dopalearn Android application in a global remote product team.",
    highlights: [
      "Translated wireframes and visual designs into responsive, maintainable Kotlin code.",
      "Integrated Firebase services and optimized runtime performance for smooth learner engagement.",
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
      "Native-grade mobile engineering across Android, iOS, and shared Kotlin Multiplatform cores.",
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
      "Security-sensitive flows, real-time media pipelines, and repeatable multi-store release engineering.",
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
      "Full-stack Kotlin APIs, real-time cloud infrastructure, and typed TypeScript web interfaces.",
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
    subtitle: "Compose Multiplatform battery intelligence for 4 targets",
    description:
      "A lightweight Kotlin Multiplatform & Compose Multiplatform library exposing reactive battery level, charging state, and power-saving telemetry across Android, iOS, Desktop, and Web.",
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
      "Opinionated open-source template for publishing Kotlin Multiplatform libraries with Maven Central publishing, GitHub Actions CI/CD, Spotless formatting, and Detekt static analysis pre-wired.",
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
    subtitle: "Stuntion — Android stunting prevention & child nutrition app",
    description:
      "Awarded 3rd Place at Google HackFest for Stuntion, an Android Jetpack Compose application backed by Ktor, PostgreSQL, and Firebase helping parents monitor child growth and prevent stunting.",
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
      "Android stunting prevention and child nutrition companion supporting SDG 3 & 4 with Jetpack Compose, Firebase, Ktor, and PostgreSQL.",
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
      "Safety and mental health Android app offering emergency contacts, reporting workflows, legal resources, and Google Maps support.",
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
      "Pre-owned smartphone storefront built with Next.js SSR, TypeScript, Tailwind CSS, and MongoDB featuring filtered catalog search.",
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
      "Fisheries education mobile platform built with Flutter, Firebase, and Google Maps for sustainable practices and safety protocols.",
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
      "Community waste-bank Android app for RW 5 Dinoyo, Malang enabling residents to track recycling deposits and rewards.",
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
      "Daily-work discovery Android app with location-based listings, application tracking, and employer reviews.",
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
