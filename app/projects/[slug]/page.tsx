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
    };
  }

  return {
    title: `${study.title} — Case Study · Fa'iq Arya Dewangga (Fangga)`,
    description: study.summary,
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(study.slug);

  return (
    <>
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
