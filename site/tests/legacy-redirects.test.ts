import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { legacyTarget, netlifyRules } from "../src/lib/legacy-redirects";

describe("legacyTarget", () => {
  it("maps the old pages to their sections", () => {
    expect(legacyTarget("/blank")).toBe("/");
    expect(legacyTarget("/blank-1")).toBe("/#hakkimizda");
    expect(legacyTarget("/blank-2/")).toBe("/#iletisim");
  });
  it("sends every old service page to the services section", () => {
    expect(legacyTarget("/services")).toBe("/#hizmetler");
    expect(legacyTarget("/Services/noter-onayli-tercume")).toBe("/#hizmetler");
  });
  it("leaves new pages alone", () => {
    expect(legacyTarget("/")).toBeNull();
    expect(legacyTarget("/kvkk")).toBeNull();
    expect(legacyTarget("/servicesx")).toBeNull();
  });
});

describe("netlify.toml", () => {
  const toml = readFileSync("netlify.toml", "utf8");
  it("serves every legacy rule as a forced 301", () => {
    for (const { from, to } of netlifyRules()) {
      expect(toml, from).toContain(`from = "${from}"\n  to = "${to}"\n  status = 301\n  force = true`);
    }
  });
});
