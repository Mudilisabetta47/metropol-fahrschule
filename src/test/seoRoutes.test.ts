import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { guideArticles } from "@/data/guideData";

const root = resolve(__dirname, "../..");
const sitemap = readFileSync(resolve(root, "public/sitemap.xml"), "utf8");
const robots = readFileSync(resolve(root, "public/robots.txt"), "utf8");
const indexHtml = readFileSync(resolve(root, "index.html"), "utf8");
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

describe("SEO-Routen und Sitemap", () => {
  it("enthält jeden Ratgeber genau einmal unter seiner kanonischen URL", () => {
    for (const article of guideArticles) {
      const path = article.path ?? `/ratgeber/${article.slug}`;
      const url = `https://fahrschule-metropol.de${path}`;
      expect(locations.filter((entry) => entry === url), article.slug).toHaveLength(1);
    }
  });

  it("enthält alle drei eigenständigen Standort-Preislisten", () => {
    for (const location of ["hannover", "garbsen", "bremen"]) {
      expect(locations).toContain(`https://fahrschule-metropol.de/preise/${location}`);
    }
  });

  it("enthält keine doppelten Sitemap-URLs oder internen Bereiche", () => {
    expect(new Set(locations).size).toBe(locations.length);
    expect(locations.some((url) => /\/(dashboard|login|messe)/.test(url))).toBe(false);
  });

  it("schließt interne Bereiche für Crawler aus", () => {
    expect(robots).toContain("Disallow: /dashboard");
    expect(robots).toContain("Disallow: /login");
    expect(robots).toContain("Disallow: /messe");
  });

  it("verwendet eindeutige, aussagekräftige Ratgeber-Metadaten", () => {
    expect(new Set(guideArticles.map((article) => article.seoTitle)).size).toBe(guideArticles.length);
    for (const article of guideArticles) {
      expect(article.seoTitle.length).toBeGreaterThan(25);
      expect(article.description.length).toBeGreaterThan(80);
      expect(article.sections.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("enthält keine öffentlich geladenen Platzhalter für Conversion-Tracking", () => {
    expect(indexHtml).not.toContain("AW-XXXXXXXXXX");
    expect(indexHtml).not.toContain("googletagmanager.com/gtag/js");
  });
});
