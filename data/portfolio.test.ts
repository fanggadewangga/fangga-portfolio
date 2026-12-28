import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  ARCHIVE_ITEMS,
  CAPABILITY_GROUPS,
  EDUCATION_DATA,
  EXPERIENCES,
  FORMAL_EXPERIENCES,
  FREELANCE_PROJECTS,
  GO_DEEPER_ITEMS,
  HERO_DATA,
  OPEN_SOURCE_LIBRARIES,
  PERSONAL_INDIE_APP,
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

    it("provides verified Google Play Store listings, local assets on disk, and crisp role contributions for all 5 apps", () => {
      const expectedPackages: Record<string, string> = {
        muslimpath: "com.muslimpath.team",
        kachimen: "jp.co.cac.kachimen",
        kokorosensor: "jp.rstaffing.kokorosensor",
        opelab: "jp.co.cac.ope_shokken_lab",
        qlola: "id.co.bri.biz.app.token",
      };

      const publicDir = path.resolve(process.cwd(), "public");

      for (const app of SHIPPED_APPS) {
        const expectedPkg = expectedPackages[app.id];
        expect(app.storeListing.packageId).toBe(expectedPkg);
        expect(app.storeListing.storeUrl).toBe(
          `https://play.google.com/store/apps/details?id=${expectedPkg}`
        );
        expect(app.links.map((l) => l.url)).toContain(
          app.storeListing.storeUrl
        );

        // Icon and all screenshots must exist on disk under public/
        const iconDiskPath = path.join(publicDir, app.storeListing.iconPath);
        expect(fs.existsSync(iconDiskPath), `Missing ${iconDiskPath}`).toBe(
          true
        );
        expect(app.storeListing.screenshots.length).toBeGreaterThanOrEqual(2);
        for (const shot of app.storeListing.screenshots) {
          const shotDiskPath = path.join(publicDir, shot);
          expect(fs.existsSync(shotDiskPath), `Missing ${shotDiskPath}`).toBe(
            true
          );
        }

        // Concise roleSummary (<= 14 words) and exactly 3 graphic role contributions
        const words = app.roleSummary.trim().split(/\s+/);
        expect(words.length).toBeGreaterThanOrEqual(5);
        expect(words.length).toBeLessThanOrEqual(14);
        expect(app.roleContributions).toHaveLength(3);
      }

      // OpeLab screenshots use .jpg matching JPEG MIME
      const opelab = SHIPPED_APPS.find((app) => app.id === "opelab")!;
      for (const shot of opelab.storeListing.screenshots) {
        expect(shot.endsWith(".jpg")).toBe(true);
      }

      // Zero hardcoded &hl=id locale locks across apps, trust logos, and experiences
      const allUrls = [
        ...SHIPPED_APPS.flatMap((a) => [
          a.storeListing.storeUrl,
          ...a.links.map((l) => l.url),
        ]),
        ...TRUST_LOGOS.map((t) => t.url ?? ""),
        ...EXPERIENCES.map((e) => e.url ?? ""),
      ];
      for (const url of allUrls) {
        expect(url).not.toContain("&hl=id");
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
    it("includes Isle, Volta, Kameleoon, and Google HackFest with rich metadata", () => {
      const titles = GO_DEEPER_ITEMS.map((item) => item.title);
      expect(titles).toEqual(["Isle", "Volta", "Kameleoon", "Google HackFest"]);

      const isle = GO_DEEPER_ITEMS.find((i) => i.title === "Isle");
      const volta = GO_DEEPER_ITEMS.find((i) => i.title === "Volta");
      const kameleoon = GO_DEEPER_ITEMS.find((i) => i.title === "Kameleoon");
      const hackfest = GO_DEEPER_ITEMS.find(
        (i) => i.title === "Google HackFest"
      );

      expect(isle?.url).toBe("https://github.com/fanggadewangga/isle");
      expect(isle?.codeSnippet?.filename).toBe("IsleModule.swift");
      expect(isle?.codeSnippet?.code.length).toBeGreaterThan(20);
      for (const line of isle!.codeSnippet!.code.split("\n")) {
        expect(line.length).toBeLessThanOrEqual(38);
      }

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
    it("includes all 9 verified personal & research builds with unique GitHub URLs including Bananalyze and Kapas", () => {
      expect(ARCHIVE_ITEMS).toHaveLength(9);
      const definedUrls = ARCHIVE_ITEMS.map((item) => item.githubUrl).filter(
        (url): url is string => Boolean(url)
      );

      expect(definedUrls).toHaveLength(9);
      expect(new Set(definedUrls).size).toBe(definedUrls.length);

      const bananalyze = ARCHIVE_ITEMS.find((item) => item.id === "bananalyze");
      expect(bananalyze).toBeDefined();
      expect(bananalyze?.githubUrl).toBe(
        "https://github.com/techie-labs/bananalyze-android"
      );
      expect(bananalyze?.summary).toContain("TensorFlow Lite");

      const favoriteGadget = ARCHIVE_ITEMS.find(
        (item) => item.id === "favorite-gadget"
      );
      expect(favoriteGadget?.stack).toContain("PostgreSQL");

      const kapas = ARCHIVE_ITEMS.find((item) => item.id === "kapas");
      expect(kapas).toBeDefined();
      expect(kapas?.githubUrl).toBe("https://github.com/fanggadewangga/Kapas");
      expect(kapas?.repoStatus).toBe("public");
    });
  });

  describe("Priority-Separated Domain Exports", () => {
    it("separates FORMAL_EXPERIENCES with BRI (current + QLola Mobile) first and PT Otak Kanan second", () => {
      expect(FORMAL_EXPERIENCES.map((e) => e.id)).toEqual([
        "bri",
        "pt-otak-kanan",
      ]);
      expect(FORMAL_EXPERIENCES[0].isCurrent).toBe(true);
      expect(FORMAL_EXPERIENCES[0].shippedApp?.id).toBe("qlola");
      expect(FORMAL_EXPERIENCES[0].roleContributions).toHaveLength(3);
      expect(FORMAL_EXPERIENCES[1].url).toBe("https://otakkanan.co.id/");
      expect(FORMAL_EXPERIENCES[1].roleContributions).toHaveLength(3);
    });

    it("separates FREELANCE_PROJECTS shipped-work-first across JP CAC apps, MinDTain, Stealth, Dopalearn, and Nifia (ongoing) last", () => {
      expect(FREELANCE_PROJECTS.map((p) => p.id)).toEqual([
        "kachimen",
        "kokorosensor",
        "opelab",
        "mindtain",
        "stealth",
        "dopalearn",
        "nifia",
      ]);

      expect(FREELANCE_PROJECTS.map((p) => p.index)).toEqual([
        "01",
        "02",
        "03",
        "04",
        "05",
        "06",
        "07",
      ]);

      const publicDir = path.resolve(process.cwd(), "public");

      // 3 JP CAC Play Store apps first
      expect(FREELANCE_PROJECTS[0].shippedApp?.storeListing.packageId).toBe(
        "jp.co.cac.kachimen"
      );
      expect(FREELANCE_PROJECTS[1].shippedApp?.storeListing.packageId).toBe(
        "jp.rstaffing.kokorosensor"
      );
      expect(FREELANCE_PROJECTS[2].shippedApp?.storeListing.packageId).toBe(
        "jp.co.cac.ope_shokken_lab"
      );

      // MinDTain with verified on-disk logo.svg & preview.svg
      const mindtain = FREELANCE_PROJECTS[3];
      expect(mindtain.url).toBe("https://mindtain.id");
      expect(mindtain.clientLogo).toBe("/assets/store/mindtain/logo.svg");
      expect(mindtain.visualPreview?.imagePath).toBe(
        "/assets/store/mindtain/preview.svg"
      );
      expect(
        fs.existsSync(path.join(publicDir, mindtain.clientLogo!)),
        "Missing public/assets/store/mindtain/logo.svg"
      ).toBe(true);
      expect(
        fs.existsSync(
          path.join(publicDir, mindtain.visualPreview!.imagePath)
        ),
        "Missing public/assets/store/mindtain/preview.svg"
      ).toBe(true);

      // Stealth & Dopalearn (with Google Play Billing)
      expect(FREELANCE_PROJECTS[4].url).toBe(
        "https://www.linkedin.com/company/stealth-startup-community/"
      );
      expect(FREELANCE_PROJECTS[5].url).toBe("https://www.dopalearn.com/");
      expect(
        FREELANCE_PROJECTS[5].roleContributions.map((c) => c.title)
      ).toContain("Google Play Billing");

      // Nifia (Ongoing) at last slot
      const nifia = FREELANCE_PROJECTS[6];
      expect(nifia.statusBadge).toBe("ONGOING");
      expect(nifia.periodLabel).toBe("Ongoing");
      expect(nifia.railMeta).toBe("In Progress");
      expect(nifia.ongoingSpec?.statusLabel).toBe("IN ACTIVE DEVELOPMENT");

      for (const item of FREELANCE_PROJECTS) {
        expect(item.railMeta.length).toBeGreaterThan(0);
        expect(item.roleContributions).toHaveLength(3);
      }
    });

    it("exposes PERSONAL_INDIE_APP (MuslimPath), OPEN_SOURCE_LIBRARIES (Isle, Volta, Kameleoon), and enriched EDUCATION_DATA with GPA 3.99 & IDCamp 2023", () => {
      expect(PERSONAL_INDIE_APP.id).toBe("muslimpath");
      expect(PERSONAL_INDIE_APP.storeListing.packageId).toBe(
        "com.muslimpath.team"
      );
      expect(PERSONAL_INDIE_APP.roleContributions).toHaveLength(3);

      expect(OPEN_SOURCE_LIBRARIES.map((lib) => lib.id)).toEqual([
        "isle",
        "volta",
        "kameleoon",
      ]);
      for (const lib of OPEN_SOURCE_LIBRARIES) {
        for (const line of lib.codeSnippet!.code.split("\n")) {
          expect(line.length).toBeLessThanOrEqual(38);
        }
      }

      expect(EDUCATION_DATA.institution).toBe("Universitas Brawijaya");
      expect(EDUCATION_DATA.period).toBe("Aug 2021 – Jan 2025");
      expect(EDUCATION_DATA.gpaBadge).toBe("GPA 3.99 / 4.00");
      expect(EDUCATION_DATA.informalEducation.program).toBe("IDCamp 2023");
      expect(EDUCATION_DATA.informalEducation.organizer).toBe("Indosat × Dicoding");
      expect(EDUCATION_DATA.achievements).toHaveLength(3);
      expect(EDUCATION_DATA.photos.map((p) => p.src)).toEqual([
        "/assets/images/hackfest.jpg",
        "/assets/images/about1.jpeg",
        "/assets/images/gscprep2.jpg",
      ]);

      const publicDir = path.resolve(process.cwd(), "public");
      for (const photo of EDUCATION_DATA.photos) {
        expect(fs.existsSync(path.join(publicDir, photo.src))).toBe(true);
      }
    });
  });
});
