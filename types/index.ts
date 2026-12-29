export interface Technology {
    name: string;
    icon: string;
}

export interface Experience {
    role: string;
    projectUrl?: string;
    companyName: string;
    description: string | string[];
    start: string;
    end: string;
    companyLogo: string;
    stacks: Technology[];
    attachments?: string[];
}

export enum ProjectType {
    MobileApp = "MobileApp",
    Web = "Web"
}

export interface Project {
    title: string;
    description: string;
    thumbnailUrl: string;
    githubUrl?: string;
    playstoreUrl?: string;
    webUrl?: string;
    type: ProjectType;
    stacks: Technology[];
}

export interface Achievement {
    title: string;
    description: string;
    imageUrl: string;
    date: string;
    issuedBy: string;
}

export interface Contact {
    contact: string;
    type: "email" | "link";
    icon: string;
    description: string;
}

/* ==========================================================================
   Mistral Redesign — Typed Domain Data Interfaces
   ========================================================================== */

export type ShippedAppVisualMode = "device" | "schematic";

export type ShippedAppLinkKind = "playstore" | "web" | "github" | "nda";

export interface ShippedAppLink {
    label: string;
    url: string;
    kind: ShippedAppLinkKind;
}

export interface DeviceMetric {
    label: string;
    value: string;
}

export interface DeviceSpec {
    themeColor: string;
    accentColor: string;
    screenTitle: string;
    statusBadge: string;
    metrics: DeviceMetric[];
    features: string[];
}

export interface SchematicModule {
    name: string;
    role: string;
    layer: "client" | "security" | "platform" | "delivery";
}

export interface SchematicSpec {
    classification: string;
    architectureTitle: string;
    modules: SchematicModule[];
    dataFlow: string[];
    constraints: string[];
}

export type RoleContributionIcon =
    | "book"
    | "compass"
    | "rocket"
    | "video"
    | "smile"
    | "shield"
    | "scan"
    | "activity"
    | "layers"
    | "lock"
    | "cpu"
    | "check"
    | "key"
    | "smartphone"
    | "cloud"
    | "bell"
    | "link"
    | "flame"
    | "globe"
    | "code"
    | "credit-card"
    | "award";

export interface RoleContribution {
    icon: RoleContributionIcon;
    title: string;
    tag: string;
}

export type ArchitectureIconKind =
    | "ui"
    | "jobs"
    | "links"
    | "billing"
    | "api"
    | "globe";

export interface ExperienceArchitectureSpec {
    eyebrow: string;
    title: string;
    footerLeft: string;
    footerRight: string;
    modules: {
        id: string;
        title: string;
        meta: string;
        iconKind: ArchitectureIconKind;
    }[];
}

export interface FormalExperienceItem {
    id: string;
    index: string;
    role: string;
    employmentType: string;
    company: string;
    companyLogo: string;
    location: string;
    periodLabel: string;
    isCurrent: boolean;
    url: string;
    ctaLabel: string;
    roleSummary: string;
    roleContributions: RoleContribution[];
    stack: string[];
    shippedApp?: ShippedApp;
    shippedApps?: ShippedApp[];
    architectureVisual?: ExperienceArchitectureSpec;
}

export interface ProjectPreviewScreen {
    id: string;
    label: string;
    imagePath: string;
    alt: string;
}

export interface ProjectVisualPreview {
    imagePath: string;
    alt: string;
    badge: string;
    metadataLeft: string;
    metadataRight: string;
    screens?: ProjectPreviewScreen[];
}

export interface ProjectOngoingSpec {
    statusLabel: string;
    headline: string;
    pillars: {
        label: string;
        value: string;
    }[];
    metadataLeft: string;
    metadataRight: string;
}

export interface FreelanceProjectItem {
    id: string;
    index: string;
    name: string;
    clientLabel: string;
    railMeta: string;
    clientLogo?: string;
    marketTag: string;
    periodLabel: string;
    startDate: string;
    statusBadge?: string;
    statusTone?: "ongoing" | "live";
    role: string;
    roleSummary: string;
    roleContributions: RoleContribution[];
    stack: string[];
    url?: string;
    ctaLabel?: string;
    shippedApp?: ShippedApp;
    visualPreview?: ProjectVisualPreview;
    ongoingSpec?: ProjectOngoingSpec;
}

export type EducationAwardIcon = "trophy" | "award" | "users";

export interface EducationAwardItem {
    id: string;
    icon: EducationAwardIcon;
    title: string;
    tag: string;
}

export interface EducationPhoto {
    src: string;
    alt: string;
    caption: string;
    wide?: boolean;
}

export interface InformalEducationItem {
    badge: string;
    program: string;
    organizer: string;
    summary: string;
}

export interface EducationData {
    institution: string;
    degree: string;
    period: string;
    gpaBadge: string;
    badge: string;
    highlight: string;
    informalEducation: InformalEducationItem;
    achievements: EducationAwardItem[];
    photos: EducationPhoto[];
}

export type TechStackCategory = "mobile" | "web-backend";

export interface TechStackItem {
    id: string;
    name: string;
    icon: string;
    category: TechStackCategory;
    usedIn: string[];
}

export interface StoreListingData {
    iconPath: string;
    packageId: string;
    storeUrl: string;
    storeLabel: string;
    publisher: string;
    screenshots: string[];
}

export interface ShippedApp {
    id: string;
    index: string;
    name: string;
    subtitle: string;
    marketTag: string;
    role: string;
    roleSummary: string;
    roleContributions: RoleContribution[];
    organization: string;
    summary: string;
    highlights: string[];
    stack: string[];
    storeListing: StoreListingData;
    visualMode: ShippedAppVisualMode;
    deviceSpec?: DeviceSpec;
    schematicSpec?: SchematicSpec;
    links: ShippedAppLink[];
    ndaNote?: string;
}

export interface ExperienceItem {
    id: string;
    role: string;
    company: string;
    companyLogo: string;
    location: string;
    /** ISO YYYY-MM used for deterministic newest-first sorting */
    startDate: string;
    /** ISO YYYY-MM or null when ongoing */
    endDate: string | null;
    periodLabel: string;
    isCurrent: boolean;
    url?: string;
    summary: string;
    highlights: string[];
    shippedProducts?: string[];
    stack: string[];
}

export interface CapabilityGroup {
    id: string;
    index: string;
    title: string;
    description: string;
    items: string[];
}

export interface CodeSnippet {
    language: string;
    filename: string;
    code: string;
}

export interface OpenSourceAwardItem {
    id: string;
    kind: "oss" | "award";
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    highlights?: string[];
    stack: string[];
    url?: string;
    linkLabel?: string;
    iconPath?: string;
    previewImage?: string;
    codeSnippet?: CodeSnippet;
    imageUrl?: string;
    imageCaption?: string;
}

export interface ArchiveItem {
    id: string;
    title: string;
    year: string;
    category: string;
    summary: string;
    stack: string[];
    githubUrl?: string;
    repoStatus: "public" | "private";
    thumbnailUrl?: string;
}

export interface HeroMetric {
    value: string;
    label: string;
}

export interface HeroData {
    name: string;
    shortName: string;
    role: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    location: string;
    education: string;
    availability: string;
    metrics: HeroMetric[];
    aboutPhotos: {
        src: string;
        alt: string;
        caption: string;
        wide?: boolean;
    }[];
}

export type TrustCountryCode = "ID" | "JP" | "RU" | "NL";

export interface TrustLogo {
    id: string;
    name: string;
    market: string;
    countryCode: TrustCountryCode;
    countryName: string;
    roleSummary: string;
    logoPath: string;
    url?: string;
}

export interface SocialLink {
    id: string;
    label: string;
    handle: string;
    url: string;
    kind: "github" | "linkedin" | "email" | "instagram";
}

/* ==========================================================================
   Dedicated Project Detail / Case Study Interfaces (/projects/[slug])
   ========================================================================== */

export type CaseStudyCategory =
    | "Formal Employment"
    | "Techie Labs · Client"
    | "Personal & Open Source";

export type CaseStudyVisualKind = "phones" | "screens" | "schematic" | "code";

export type CaseStudyStatusTone = "live" | "ongoing" | "enterprise" | "oss";

export interface CaseStudySpec {
    label: string;
    value: string;
    note?: string;
}

export interface CaseStudyFlowStep {
    step: string;
    title: string;
    detail: string;
}

export interface CaseStudyScreen {
    id: string;
    label: string;
    imagePath: string;
    alt: string;
}

export interface CaseStudyCta {
    label: string;
    url: string;
    external?: boolean;
}

export interface ProjectCaseStudy {
    slug: string;
    index: string;
    title: string;
    subtitle: string;
    category: CaseStudyCategory;
    marketTag: string;
    statusLabel: string;
    statusTone: CaseStudyStatusTone;
    role: string;
    organization: string;
    period: string;
    market: string;
    iconPath?: string;
    summary: string;
    challenge: string;
    approach: string;
    specs: CaseStudySpec[];
    roleContributions: RoleContribution[];
    architectureTitle: string;
    architectureFlow: CaseStudyFlowStep[];
    schematicSpec?: SchematicSpec;
    highlights: string[];
    visualKind: CaseStudyVisualKind;
    screens?: CaseStudyScreen[];
    codeSnippet?: CodeSnippet;
    stack: string[];
    ndaNote?: string;
    primaryCta?: CaseStudyCta;
    backSectionHref: string;
    backSectionLabel: string;
}
