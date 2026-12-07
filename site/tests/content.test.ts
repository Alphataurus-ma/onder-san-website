import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SERVICE_PAGES } from "../src/lib/content/service-pages";
import { LANGUAGE_PAGES } from "../src/lib/content/language-pages";
import { FAQ_GROUPS } from "../src/lib/content/faq";
import { SERVICES } from "../src/lib/services";
import { legacyTarget } from "../src/lib/legacy-redirects";

const all = [...SERVICE_PAGES, ...LANGUAGE_PAGES];

describe("landing page content", () => {
  it("has one page per service, in the same order", () => {
    expect(SERVICE_PAGES.map((p) => p.slug)).toEqual(SERVICES.map((s) => s.slug));
  });
  it("uses unique, URL-safe slugs", () => {
    const slugs = all.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
  it("keeps titles ≤ 60 and descriptions ≤ 155 characters", () => {
    for (const p of all) {
      expect(p.title.length, p.slug).toBeLessThanOrEqual(60);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(155);
    }
  });
  it("gives every page real content and at least one FAQ", () => {
    for (const p of all) {
      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(1);
    }
  });
  it("never collides with an old-site redirect", () => {
    for (const p of SERVICE_PAGES) expect(legacyTarget(`/hizmetler/${p.slug}`)).toBeNull();
    for (const p of LANGUAGE_PAGES) expect(legacyTarget(`/diller/${p.slug}`)).toBeNull();
    expect(legacyTarget("/sss")).toBeNull();
  });
  it("has a fixed page file for every service and language (so Wix lists it in the sitemap)", () => {
    for (const p of SERVICE_PAGES) expect(existsSync(`src/pages/hizmetler/${p.slug}.astro`), p.slug).toBe(true);
    for (const p of LANGUAGE_PAGES) expect(existsSync(`src/pages/diller/${p.slug}.astro`), p.slug).toBe(true);
  });
  it("has FAQ groups with questions", () => {
    expect(FAQ_GROUPS.flatMap((g) => g.items).length).toBeGreaterThanOrEqual(10);
  });
});
