import { CASE_STUDIES } from "@/data/case-studies";
import { EDUCATION_DATA, HERO_DATA, SOCIAL_LINKS } from "@/data/portfolio";
import type { ProjectCaseStudy } from "@/types";

const DEFAULT_SITE_URL = "https://fangga.my.id";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

export const SITE_URL = getSiteUrl();

export const SEO_ENTITY = {
  legalName: HERO_DATA.name,
  /** Plain-ASCII spelling without apostrophe so both "Fa'iq" and "Faiq" queries match cleanly */
  asciiName: "Faiq Arya Dewangga",
  shortName: HERO_DATA.shortName,
  handle: "fanggadewangga",
  alternateNames: [
    "Faiq Arya Dewangga",
    "Fangga",
    "fanggadewangga",
    "Fangga Dewangga",
    "Fa'iq Dewangga",
  ],
  jobTitle: HERO_DATA.role,
  siteName: "Fa'iq Arya Dewangga (Fangga)",
  defaultTitle: "Fa'iq Arya Dewangga (Fangga) — Software & Mobile Engineer",
  defaultDescription:
    "Official portfolio of Fa'iq Arya Dewangga (Faiq Arya Dewangga / Fangga) — Software & Mobile Engineer at BRI building Android, Kotlin Multiplatform (KMP), Flutter, iOS & Next.js products across Indonesia & Japan.",
  keywords: [
    "Fa'iq Arya Dewangga",
    "Faiq Arya Dewangga",
    "Fangga",
    "fanggadewangga",
    "Fangga Dewangga",
    "Software Engineer Indonesia",
    "Mobile Developer BRI",
    "Android Developer Kotlin",
    "Kotlin Multiplatform",
    "Compose Multiplatform",
    "Jetpack Compose",
    "Flutter Developer",
    "QLola Mobile",
    "MuslimPath",
    "Techie Labs",
    "Volta KMP",
    "Isle macOS",
    "Universitas Brawijaya Informatics",
  ],
  sameAs: [
    "https://github.com/fanggadewangga",
    "https://www.linkedin.com/in/faiqaryadewangga",
    "https://www.instagram.com/fanggadewangga",
    "https://github.com/techie-labs",
    "https://play.google.com/store/apps/details?id=com.muslimpath.team",
  ],
  knowsAbout: [
    "Android Development",
    "Kotlin",
    "Jetpack Compose",
    "Kotlin Multiplatform (KMP)",
    "Compose Multiplatform",
    "Flutter",
    "Dart",
    "Swift",
    "SwiftUI",
    "Rust",
    "Next.js",
    "TypeScript",
    "React",
    "Firebase",
    "Ktor",
    "PostgreSQL",
    "Mobile Security & TOTP Authentication",
    "Clean Architecture",
  ],
} as const;

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Safe JSON-LD serializer preventing accidental </script> breakout */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Authoritative Entity Home JSON-LD graph for the homepage (`/`).
 * Connects WebSite + ProfilePage + Person (with all name variants & sameAs proofs)
 * + ItemList of all 9 case studies for rich Google sitelink discovery.
 */
export function getHomeJsonLd(): Record<string, unknown> {
  const baseUrl = getSiteUrl();
  const personId = `${baseUrl}/#person`;
  const websiteId = `${baseUrl}/#website`;
  const profilePageId = `${baseUrl}/#profilepage`;
  const projectsId = `${baseUrl}/#projects`;
  const emailUrl =
    SOCIAL_LINKS.find((s) => s.kind === "email")?.url ??
    "mailto:faiqarya.dev@gmail.com";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: baseUrl,
        name: SEO_ENTITY.siteName,
        alternateName: SEO_ENTITY.alternateNames,
        description: SEO_ENTITY.defaultDescription,
        inLanguage: ["en", "id"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: baseUrl,
        name: SEO_ENTITY.defaultTitle,
        description: SEO_ENTITY.defaultDescription,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SEO_ENTITY.legalName,
        givenName: "Fa'iq Arya",
        familyName: "Dewangga",
        alternateName: SEO_ENTITY.alternateNames,
        url: baseUrl,
        email: emailUrl,
        image: {
          "@type": "ImageObject",
          url: absoluteUrl("/assets/images/user-avatar.jpg"),
        },
        jobTitle: SEO_ENTITY.jobTitle,
        description: SEO_ENTITY.defaultDescription,
        worksFor: {
          "@type": "Organization",
          name: "PT Bank Rakyat Indonesia (Persero) Tbk",
          alternateName: "BRI",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: EDUCATION_DATA.institution,
          sameAs: "https://ub.ac.id/",
        },
        homeLocation: {
          "@type": "Place",
          name: HERO_DATA.location,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lamongan",
            addressRegion: "East Java",
            addressCountry: "ID",
          },
        },
        knowsAbout: SEO_ENTITY.knowsAbout,
        award: [
          "Top 100 Finalist — Google Solution Challenge 2023",
          "3rd Winner — Google HackFest 2023 (Stuntion)",
          "1st Winner — MAGE 8 ITS (Kapas)",
          "HKI SINTA 6671204 (MinDTain)",
        ],
        sameAs: SEO_ENTITY.sameAs,
      },
      {
        "@type": "ItemList",
        "@id": projectsId,
        name: "Featured Software & Mobile Engineering Case Studies",
        numberOfItems: CASE_STUDIES.length,
        itemListElement: CASE_STUDIES.map((study, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: study.title,
          url: absoluteUrl(`/projects/${study.slug}`),
        })),
      },
    ],
  };
}

/**
 * Per-case-study JSON-LD graph (`/projects/[slug]`):
 * BreadcrumbList + SoftwareApplication linked to the canonical Person @id.
 */
export function getProjectJsonLd(
  study: ProjectCaseStudy
): Record<string, unknown> {
  const baseUrl = getSiteUrl();
  const personId = `${baseUrl}/#person`;
  const pageUrl = absoluteUrl(`/projects/${study.slug}`);
  const previewImage =
    study.screens?.[0]?.imagePath ??
    study.iconPath ??
    "/assets/images/user-avatar.jpg";

  const operatingSystem =
    study.slug === "isle"
      ? "macOS"
      : study.slug === "volta"
        ? "Android, iOS, Desktop, Web"
        : study.slug === "nifia"
          ? "Web"
          : study.slug === "qlola-mobile"
            ? "Android, iOS"
            : "Android";

  const appCategory =
    study.slug === "qlola-mobile"
      ? "FinanceApplication"
      : study.slug === "nifia" || study.slug === "mindtain"
        ? "HealthApplication"
        : study.visualKind === "code"
          ? "DeveloperApplication"
          : "BusinessApplication";

  const isGithub = Boolean(study.primaryCta?.url.includes("github.com"));
  const isPlayStore = Boolean(
    study.primaryCta?.url.includes("play.google.com")
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SEO_ENTITY.legalName,
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: study.category,
            item: absoluteUrl(study.backSectionHref),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software`,
        name: study.title,
        headline: study.subtitle,
        description: study.summary,
        url: pageUrl,
        image: absoluteUrl(previewImage),
        applicationCategory: appCategory,
        operatingSystem,
        keywords: study.stack.join(", "),
        author: {
          "@type": "Person",
          "@id": personId,
          name: SEO_ENTITY.legalName,
          url: baseUrl,
        },
        creator: { "@id": personId },
        ...(isGithub && study.primaryCta
          ? { codeRepository: study.primaryCta.url }
          : {}),
        ...(isPlayStore && study.primaryCta
          ? { downloadUrl: study.primaryCta.url }
          : {}),
      },
    ],
  };
}
