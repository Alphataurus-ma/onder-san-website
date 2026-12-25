import { describe, expect, it } from "vitest";
import { SITE_URL, canonicalUrl, structuredData } from "../src/lib/seo";

describe("canonicalUrl", () => {
  it("keeps the root slash and drops trailing slashes elsewhere", () => {
    expect(canonicalUrl("/")).toBe(`${SITE_URL}/`);
    expect(canonicalUrl("/kvkk")).toBe(`${SITE_URL}/kvkk`);
    expect(canonicalUrl("/kvkk/")).toBe(`${SITE_URL}/kvkk`);
  });
});

describe("structuredData", () => {
  it("describes the business with its six services", () => {
    const d = structuredData("x");
    const site = d["@graph"][0] as any;
    const biz = d["@graph"][1] as any;
    expect(site["@type"]).toBe("WebSite");
    expect(site.name).toBe("Önder San Tercüme");
    expect(biz["@type"]).toBe("ProfessionalService");
    expect(biz.hasOfferCatalog.itemListElement).toHaveLength(7);
    expect(d["@graph"]).toHaveLength(2);
  });
});

describe("site-haritasi.xml", () => {
  it("lists every fixed page with the root first and skips dynamic routes", async () => {
    const { sitemapPaths } = await import("../src/pages/site-haritasi.xml");
    expect(
      sitemapPaths(["./index.astro", "./sss.astro", "./diller/almanca.astro", "./x/[slug].astro", "./_hidden.astro"]),
    ).toEqual(["/", "/diller/almanca", "/sss"]);
  });
});
