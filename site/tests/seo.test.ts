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
    const biz = d["@graph"][0] as any;
    expect(biz["@type"]).toBe("ProfessionalService");
    expect(biz.hasOfferCatalog.itemListElement).toHaveLength(7);
    expect(d["@graph"]).toHaveLength(1);
  });
});
