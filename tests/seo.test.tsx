import React from "react";
import { readFileSync } from "fs";
import { resolve } from "path";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render } from "@testing-library/react";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import manifest from "@/app/manifest";
import Page from "@/app/page";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { CASE_STUDIES } from "@/data/case-studies";
import {
  SEO_ENTITY,
  SITE_URL,
  getHomeJsonLd,
  getProjectJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

describe("Technical & Personal Entity SEO", () => {
  afterEach(() => {
    cleanup();
  });

  it("configures canonical fangga.my.id metadata, both Fa'iq/Faiq name variants, OG profile & Twitter large card", () => {
    expect(SITE_URL).toBe("https://fangga.my.id");
    expect(SEO_ENTITY.defaultDescription).toContain("Fa'iq Arya Dewangga");
    expect(SEO_ENTITY.defaultDescription).toContain("Faiq Arya Dewangga");
    expect(SEO_ENTITY.defaultDescription).toContain("Fangga");
    expect(SEO_ENTITY.alternateNames).toContain("Faiq Arya Dewangga");
    expect(SEO_ENTITY.alternateNames).toContain("fanggadewangga");

    const layoutSource = readFileSync(
      resolve(process.cwd(), "app/layout.tsx"),
      "utf-8"
    );
    expect(layoutSource).toContain("metadataBase: new URL(getSiteUrl())");
    expect(layoutSource).toContain('canonical: "/"');
    expect(layoutSource).toContain('type: "profile"');
    expect(layoutSource).toContain('card: "summary_large_image"');
    expect(layoutSource).toContain("googleBot:");
    expect(layoutSource).toContain("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION");
  });

  it("generates crawl-ready robots.txt, manifest.webmanifest, and full 10-URL sitemap.xml", () => {
    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toBe("https://fangga.my.id/sitemap.xml");
    expect(robotsConfig.host).toBe("https://fangga.my.id");

    const sitemapEntries = sitemap();
    expect(sitemapEntries).toHaveLength(1 + CASE_STUDIES.length);
    expect(sitemapEntries[0].url).toBe("https://fangga.my.id");
    expect(sitemapEntries[0].priority).toBe(1.0);
    for (const study of CASE_STUDIES) {
      expect(
        sitemapEntries.some(
          (entry) => entry.url === `https://fangga.my.id/projects/${study.slug}`
        )
      ).toBe(true);
    }

    const webManifest = manifest();
    expect(webManifest.short_name).toBe("Fangga");
    expect(webManifest.theme_color).toBe("#fa500f");
  });

  it("builds valid Entity Home JSON-LD graph (WebSite, ProfilePage, Person with alternateNames & sameAs, ItemList)", () => {
    const graph = getHomeJsonLd()["@graph"] as Array<Record<string, unknown>>;
    expect(graph).toHaveLength(4);

    const person = graph.find((node) => node["@type"] === "Person");
    expect(person).toBeDefined();
    expect(person?.name).toBe("Fa'iq Arya Dewangga");
    expect(person?.alternateName).toContain("Faiq Arya Dewangga");
    expect(person?.alternateName).toContain("Fangga");
    expect(person?.alternateName).toContain("fanggadewangga");
    expect(person?.sameAs).toContain("https://github.com/fanggadewangga");
    expect(person?.sameAs).toContain(
      "https://www.linkedin.com/in/faiqaryadewangga"
    );

    const itemList = graph.find((node) => node["@type"] === "ItemList");
    expect(itemList?.numberOfItems).toBe(CASE_STUDIES.length);

    // XSS-safe serialization escapes '<'
    expect(serializeJsonLd({ test: "</script>" })).not.toContain("</script>");
  });

  it("builds valid BreadcrumbList + SoftwareApplication JSON-LD for every project case study", () => {
    for (const study of CASE_STUDIES) {
      const graph = getProjectJsonLd(study)["@graph"] as Array<
        Record<string, unknown>
      >;
      const breadcrumb = graph.find(
        (node) => node["@type"] === "BreadcrumbList"
      );
      const software = graph.find(
        (node) => node["@type"] === "SoftwareApplication"
      );
      expect(breadcrumb).toBeDefined();
      expect(software?.name).toBe(study.title);
      expect(software?.url).toBe(`https://fangga.my.id/projects/${study.slug}`);
    }
  });

  it("embeds homepage JSON-LD script and rel='me' social identity links in rendered DOM", () => {
    const { container } = render(
      <ThemeProvider>
        <Page />
      </ThemeProvider>
    );
    const ldScript = container.querySelector(
      'script[type="application/ld+json"]'
    );
    expect(ldScript).toBeInTheDocument();
    expect(ldScript?.textContent).toContain("Fa'iq Arya Dewangga");
    expect(ldScript?.textContent).toContain("Faiq Arya Dewangga");
    cleanup();

    const { container: footerContainer } = render(
      <ThemeProvider>
        <SiteFooter />
      </ThemeProvider>
    );
    const meLinks = footerContainer.querySelectorAll('a[rel~="me"]');
    expect(meLinks.length).toBeGreaterThanOrEqual(3);
  });
});
