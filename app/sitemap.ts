import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/data/case-studies";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: absoluteUrl("/"),
    lastModified,
    changeFrequency: "weekly",
    priority: 1.0,
  };

  const projectEntries: MetadataRoute.Sitemap = CASE_STUDIES.map((study) => ({
    url: absoluteUrl(`/projects/${study.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [homeEntry, ...projectEntries];
}
