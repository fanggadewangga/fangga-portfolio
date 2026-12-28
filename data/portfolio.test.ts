import { describe, expect, it } from "vitest";
import {
  ARCHIVE_ITEMS,
  CAPABILITY_GROUPS,
  EXPERIENCES,
  GO_DEEPER_ITEMS,
  HERO_DATA,
  RESUME_DRIVE_URL,
  RESUME_URL,
  SHIPPED_APPS,
  SOCIAL_LINKS,
  TRUST_LOGOS,
} from "./portfolio";

describe("portfolio domain data", () => {
  describe("HERO_DATA, TRUST_LOGOS, SOCIAL_LINKS & RESUME_URL", () => {
    it("exposes verified hero identity, resume paths, and social links", () => {
      expect(HERO_DATA.name).toContain("Fa'iq Arya Dewangga");
      expect(HERO_DATA.shortName).toBe("Fangga");
      expect(HERO_DATA.location).toContain("Indonesia");
      expect(HERO_DATA.education).toContain("Universitas Brawijaya");
      expect(HERO_DATA.education).not.toContain("University of Brawijaya");
      expect(HERO_DATA.metrics.length).toBeGreaterThanOrEqual(3);
      expect(HERO_DATA.aboutPhotos).toHaveLength(3);
      expect(HERO_DATA.aboutPhotos.map((p) => p.src)).toEqual([
        "/assets/images/about1.jpeg",
        "/assets/images/about2.jpg",
        "/assets/images/gscprep2.jpg",
      ]);
      for (const photo of HERO_DATA.aboutPhotos) {
        expect(photo.caption.length).toBeGreaterThan(10);
      }

      expect(RESUME_URL).toBe(
        "/assets/documents/Resume - Fa'iq Arya Dewangga.pdf"
      );
      expect(RESUME_DRIVE_URL).toBe(
        "https://drive.google.com/file/d/1cLQIT60i8sb0swiFM_nfccPvQbuZt-6c/view?usp=sharing"
      );

      const socialUrls = SOCIAL_LINKS.map((s) => s.url);
      expect(socialUrls).toContain("https://github.com/fanggadewangga");
      expect(socialUrls).toContain(
        "https://www.linkedin.com/in/faiqaryadewangga"
      );
      expect(socialUrls).toContain("mailto:faiqarya.dev@gmail.com");
      expect(socialUrls).toContain("https://www.instagram.com/fanggadewangga");
    });

    it("includes verified company trust logos with local asset paths", () => {
      expect(TRUST_LOGOS.length).toBeGreaterThanOrEqual(5);
      for (const logo of TRUST_LOGOS) {
        expect(logo.name.length).toBeGreaterThan(0);
        expect(logo.logoPath.startsWith("/assets/images/")).toBe(true);
      }
    });
  });

  describe("SHIPPED_APPS", () => {
    it("contains all 5 core shipped apps in indexed order 01..05", () => {
      expect(SHIPPED_APPS.map((app) => app.id)).toEqual([
        "muslimpath",
        "kachimen",
        "kokorosensor",
        "opelab",
        "qlola",
      ]);
      expect(SHIPPED_APPS.map((app) => app.index)).toEqual([
        "01",
        "02",
        "03",
        "04",
        "05",
      ]);
    });

    it("enforces valid visualMode with required deviceSpec or schematicSpec", () => {
      for (const app of SHIPPED_APPS) {
        expect(["device", "schematic"]).toContain(app.visualMode);

        if (app.visualMode === "device") {
          expect(app.deviceSpec).toBeDefined();
          expect(app.deviceSpec?.screenTitle.length).toBeGreaterThan(0);
          expect(app.deviceSpec?.metrics.length).toBeGreaterThan(0);
          expect(app.deviceSpec?.features.length).toBeGreaterThan(0);
        }

        if (app.visualMode === "schematic") {
          expect(app.schematicSpec).toBeDefined();
          expect(app.schematicSpec?.modules.length).toBeGreaterThanOrEqual(3);
          expect(app.schematicSpec?.dataFlow.length).toBeGreaterThanOrEqual(3);
          expect(app.schematicSpec?.constraints.length).toBeGreaterThanOrEqual(
            2
          );
        }
      }

      const opelab = SHIPPED_APPS.find((app) => app.id === "opelab");
      expect(opelab?.visualMode).toBe("schematic");
      expect(opelab?.ndaNote).toBeDefined();
    });

    it("uses verified localized Play Store URLs (without &hl=id) and Mistral accent stops", () => {
      const qlola = SHIPPED_APPS.find((app) => app.id === "qlola");
      const kachimen = SHIPPED_APPS.find((app) => app.id === "kachimen");
      const muslimpath = SHIPPED_APPS.find((app) => app.id === "muslimpath");

      expect(qlola?.links.map((l) => l.url)).toContain(
        "https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token"
      );
      expect(kachimen?.links.map((l) => l.url)).toContain(
        "https://play.google.com/store/apps/details?id=jp.co.cac.kachimen"
      );
      expect(muslimpath?.links.map((l) => l.url)).toContain(
        "https://play.google.com/store/search?q=MuslimPath%20Sahabat%20Muslim&c=apps"
      );

      // Zero hardcoded &hl=id locale locks across apps, trust logos, and experiences
      const allUrls = [
        ...SHIPPED_APPS.flatMap((a) => a.links.map((l) => l.url)),
        ...TRUST_LOGOS.map((t) => t.url ?? ""),
        ...EXPERIENCES.map((e) => e.url ?? ""),
      ];
      for (const url of allUrls) {
        expect(url).not.toContain("&hl=id");
      }

      // Device accent colors aligned strictly to Mistral warm stops
      const mistralStops = ["#ffaf01", "#ff8204", "#fa500f"];
      for (const app of SHIPPED_APPS) {
        if (app.deviceSpec) {
          expect(mistralStops).toContain(app.deviceSpec.accentColor);
        }
      }
    });
  });

  describe("EXPERIENCES", () => {
    it("is strictly sorted newest-first by startDate", () => {
      expect(EXPERIENCES.map((e) => e.startDate)).toEqual([
        "2025-08",
        "2025-06",
        "2025-03",
        "2024-02",
        "2023-08",
      ]);

      for (let i = 1; i < EXPERIENCES.length; i++) {
        expect(EXPERIENCES[i - 1].startDate > EXPERIENCES[i].startDate).toBe(
          true
        );
      }

      expect(EXPERIENCES.map((e) => e.company)).toEqual([
        "Bank Rakyat Indonesia",
        "Fata Organa Solusi",
        "Stealth",
        "PT Otak Kanan",
        "Little Brain Boosters",
      ]);
    });

    it("documents Kachimen, KokoroSensor, and OpeLab under Fata Organa Solusi", () => {
      const fos = EXPERIENCES.find((e) => e.company === "Fata Organa Solusi");
      expect(fos).toBeDefined();
      const combinedText = [
        fos?.summary ?? "",
        ...(fos?.highlights ?? []),
        ...(fos?.shippedProducts ?? []),
      ].join(" ");

      expect(combinedText).toContain("Kachimen");
      expect(combinedText).toContain("KokoroSensor");
      expect(combinedText).toContain("OpeLab");
    });
  });

  describe("CAPABILITY_GROUPS", () => {
    it("has exactly 3 balanced groups with zero junior filler tools", () => {
      expect(CAPABILITY_GROUPS).toHaveLength(3);

      const counts = CAPABILITY_GROUPS.map((g) => g.items.length);
      expect(new Set(counts).size).toBe(1);
      expect(counts[0]).toBeGreaterThanOrEqual(5);

      const forbidden = ["vs code", "android studio", "html", "css"];
      const allItemsLower = CAPABILITY_GROUPS.flatMap((g) =>
        g.items.map((item) => item.toLowerCase())
      );

      for (const filler of forbidden) {
        expect(allItemsLower.includes(filler)).toBe(false);
      }
    });
  });

  describe("GO_DEEPER_ITEMS", () => {
    it("includes Volta, Kameleoon, and Google HackFest with rich metadata", () => {
      const titles = GO_DEEPER_ITEMS.map((item) => item.title);
      expect(titles).toEqual(["Volta", "Kameleoon", "Google HackFest"]);

      const volta = GO_DEEPER_ITEMS.find((i) => i.title === "Volta");
      const kameleoon = GO_DEEPER_ITEMS.find((i) => i.title === "Kameleoon");
      const hackfest = GO_DEEPER_ITEMS.find(
        (i) => i.title === "Google HackFest"
      );

      expect(volta?.url).toBe("https://github.com/techie-labs/volta");
      expect(volta?.codeSnippet?.code.length).toBeGreaterThan(20);
      for (const line of volta!.codeSnippet!.code.split("\n")) {
        expect(line.length).toBeLessThanOrEqual(38);
      }

      expect(kameleoon?.url).toBe("https://github.com/techie-labs/kameleoon");
      expect(kameleoon?.codeSnippet?.code.length).toBeGreaterThan(20);
      for (const line of kameleoon!.codeSnippet!.code.split("\n")) {
        expect(line.length).toBeLessThanOrEqual(38);
      }

      expect(hackfest?.imageUrl).toBe("/assets/images/hackfest.jpg");
      expect(hackfest?.imageCaption).toContain("Google HackFest 2023");
      expect(hackfest?.imageCaption).toContain("Team Killjoy");
    });
  });

  describe("ARCHIVE_ITEMS", () => {
    it("has zero duplicate GitHub URLs and fixes the Kapas -> Tangkis bug", () => {
      const definedUrls = ARCHIVE_ITEMS.map((item) => item.githubUrl).filter(
        (url): url is string => Boolean(url)
      );

      expect(new Set(definedUrls).size).toBe(definedUrls.length);

      const kapas = ARCHIVE_ITEMS.find((item) =>
        item.title.toLowerCase().includes("kapas")
      );
      expect(kapas).toBeDefined();
      expect(kapas?.githubUrl).toBeUndefined();
      expect(kapas?.repoStatus).toBe("private");
    });
  });
});
