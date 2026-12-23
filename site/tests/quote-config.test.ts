import { describe, expect, it } from "vitest";
import { EMPTY_QUOTE, SERVICE_CHOICES, todayIso, validateQuote, type QuoteValues } from "../src/lib/quote-config";
import { SERVICES } from "../src/lib/services";

const ok: QuoteValues = {
  ...EMPTY_QUOTE, "ad-soyad": "Ayşe Yılmaz", "e-posta": "ayse@ornek.com", hizmet: SERVICE_CHOICES[0], "dil-cifti": "Almanca → Türkçe", kvkk: true,
};

describe("validateQuote", () => {
  it("accepts a complete request", () => {
    expect(validateQuote(ok, "2026-12-23")).toEqual({});
  });
  it("requires name, email, service, language pair and consent", () => {
    expect(Object.keys(validateQuote(EMPTY_QUOTE, "2026-12-23")).sort())
      .toEqual(["ad-soyad", "dil-cifti", "e-posta", "hizmet", "kvkk"]);
  });
  it("checks the phone only when given", () => {
    expect(validateQuote({ ...ok, telefon: "+90 543 430 14 69" }, "2026-12-23")).toEqual({});
    expect(validateQuote({ ...ok, telefon: "123" }, "2026-12-23").telefon).toBeDefined();
  });
  it("rejects a delivery date in the past", () => {
    expect(validateQuote({ ...ok, "teslim-tarihi": "2026-12-22" }, "2026-12-23")["teslim-tarihi"]).toBeDefined();
    expect(validateQuote({ ...ok, "teslim-tarihi": "2026-12-23" }, "2026-12-23")).toEqual({});
  });
});

it("offers every service on the site", () => {
  expect(SERVICE_CHOICES).toEqual(SERVICES.map((s) => s.title));
});

it("formats today as YYYY-MM-DD", () => {
  expect(todayIso(new Date(2026, 0, 5))).toBe("2026-01-05");
});
