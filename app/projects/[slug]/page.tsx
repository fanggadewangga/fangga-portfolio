import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import {
  CASE_STUDIES,
  CASE_STUDY_SLUGS,
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
} from "@/data/case-studies";
import {
  SEO_ENTITY,
  absoluteUrl,
  getProjectJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: ProjectDetailPageProps): Metadata {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    return {
      title: "Project Not Found — Fa'iq Arya Dewangga (Fangga)",
      robots: { index: false, follow: false },
    };
  }

  const pageTitle = `${study.title} — Case Study · Fa'iq Arya Dewangga (Fangga)`;
  const canonicalPath = `/projects/${study.slug}`;
  const description = `${study.title} by ${SEO_ENTITY.legalName} (${SEO_ENTITY.asciiName} / ${SEO_ENTITY.shortName}): ${study.summary}`;

  return {
    title: {
      absolute: pageTitle,
    },
    description,
    keywords: [
      study.title,
      SEO_ENTITY.legalName,
      SEO_ENTITY.asciiName,
      SEO_ENTITY.shortName,
      study.organization,
      ...study.stack,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: absoluteUrl(canonicalPath),
      siteName: SEO_ENTITY.siteName,
      title: pageTitle,
      description,
      authors: [SEO_ENTITY.legalName],
      tags: study.stack,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      creator: `@${SEO_ENTITY.handle}`,
    },
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(study.slug);
  const projectJsonLd = getProjectJsonLd(study);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd) }}
      />
      <SiteNavbar />
      <ProjectDetailView
        study={study}
        prev={prev}
        next={next}
        totalCount={CASE_STUDIES.length}
      />
      <SiteFooter homeHrefPrefix="/" />
    </>
  );
}
