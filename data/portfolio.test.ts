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
    it("includes all 6 verified personal & competition builds with unique GitHub URLs including Stuntion and Kapas", () => {
      expect(ARCHIVE_ITEMS).toHaveLength(6);
      const definedUrls = ARCHIVE_ITEMS.map((item) => item.githubUrl).filter(
        (url): url is string => Boolean(url)
      );

      expect(definedUrls).toHaveLength(6);
      expect(new Set(definedUrls).size).toBe(definedUrls.length);

      const stuntion = ARCHIVE_ITEMS.find((item) => item.id === "stuntion");
      expect(stuntion).toBeDefined();
      expect(stuntion?.githubUrl).toBe(
        "https://github.com/fanggadewangga/Stuntion"
      );

      const kapas = ARCHIVE_ITEMS.find((item) => item.id === "kapas");
      expect(kapas).toBeDefined();
      expect(kapas?.githubUrl).toBe("https://github.com/fanggadewangga/Kapas");
      expect(kapas?.repoStatus).toBe("public");
    });
  });

  describe("Priority-Separated Domain Exports", () => {
    it("separates FORMAL_EXPERIENCES across all 5 full-time, part-time, contract, and internship roles", () => {
      expect(FORMAL_EXPERIENCES.map((e) => e.id)).toEqual([
        "bri",
        "fata-organa-solusi",
        "stealth",
        "pt-otak-kanan",
        "little-brain-boosters",
      ]);
      expect(FORMAL_EXPERIENCES[0].isCurrent).toBe(true);
      expect(FORMAL_EXPERIENCES[0].employmentType).toBe("Full-Time");
      expect(FORMAL_EXPERIENCES[0].shippedApps?.map((a) => a.id)).toEqual([
        "qlola",
      ]);

      // Fata Organa Solusi (Part-Time · Remote) bundles all 3 Japan Play Store apps
      expect(FORMAL_EXPERIENCES[1].employmentType).toBe("Part-Time · Remote");
      expect(FORMAL_EXPERIENCES[1].shippedApps?.map((a) => a.id)).toEqual([
        "kachimen",
        "kokorosensor",
        "opelab",
      ]);

      expect(FORMAL_EXPERIENCES[2].employmentType).toBe("Contract · Remote");
      expect(FORMAL_EXPERIENCES[3].employmentType).toBe("Internship");
      expect(FORMAL_EXPERIENCES[3].url).toBe("https://otakkanan.co.id/");
      expect(FORMAL_EXPERIENCES[4].employmentType).toBe("Part-Time · Remote");
      expect(FORMAL_EXPERIENCES[4].url).toBe("https://www.dopalearn.com/");

      for (const exp of FORMAL_EXPERIENCES) {
        expect(exp.roleContributions).toHaveLength(3);
      }
    });

    it("separates FREELANCE_PROJECTS into Techie Labs client software builds (MinDTain, Favorite Gadget, Bananalyze, E-Wak, Nifia)", () => {
      expect(FREELANCE_PROJECTS.map((p) => p.id)).toEqual([
        "mindtain",
        "favorite-gadget",
        "bananalyze",
        "e-wak",
        "nifia",
      ]);

      expect(FREELANCE_PROJECTS.map((p) => p.index)).toEqual([
        "01",
        "02",
        "03",
        "04",
        "05",
      ]);

      const publicDir = path.resolve(process.cwd(), "public");

      // MinDTain with verified on-disk logo.svg & 3 UI screens
      const mindtain = FREELANCE_PROJECTS[0];
      expect(mindtain.url).toBe("https://mindtain.id");
      expect(mindtain.clientLogo).toBe("/assets/store/mindtain/logo.svg");
      expect(mindtain.visualPreview?.imagePath).toBe(
        "/assets/store/mindtain/screen-landing.jpg"
      );
      expect(mindtain.visualPreview?.screens).toHaveLength(3);
      expect(
        fs.existsSync(path.join(publicDir, mindtain.clientLogo!)),
        "Missing public/assets/store/mindtain/logo.svg"
      ).toBe(true);
      for (const screen of mindtain.visualPreview!.screens!) {
        expect(
          fs.existsSync(path.join(publicDir, screen.imagePath)),
          `Missing ${screen.imagePath}`
        ).toBe(true);
      }

      // Favorite Gadget & E-Wak previews exist on disk
      expect(
        fs.existsSync(
          path.join(publicDir, FREELANCE_PROJECTS[1].visualPreview!.imagePath)
        )
      ).toBe(true);
      expect(FREELANCE_PROJECTS[2].url).toBe(
        "https://github.com/techie-labs/bananalyze-android"
      );
      expect(
        fs.existsSync(
          path.join(publicDir, FREELANCE_PROJECTS[3].visualPreview!.imagePath)
        )
      ).toBe(true);

      // Nifia (Ongoing) with 3 verified Figma UI screens
      const nifia = FREELANCE_PROJECTS[4];
      expect(nifia.statusBadge).toBe("ONGOING");
      expect(nifia.periodLabel).toBe("Ongoing");
      expect(nifia.railMeta).toBe("Health-Tech AI · Ongoing");
      expect(nifia.visualPreview?.screens).toHaveLength(3);
      for (const screen of nifia.visualPreview!.screens!) {
        expect(
          fs.existsSync(path.join(publicDir, screen.imagePath)),
          `Missing ${screen.imagePath}`
        ).toBe(true);
      }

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
