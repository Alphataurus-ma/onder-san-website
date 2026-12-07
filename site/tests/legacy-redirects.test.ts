import { describe, expect, it } from "vitest";
import { legacyTarget } from "../src/lib/legacy-redirects";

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
    expect(legacyTarget("/api/wix/media-upload")).toBeNull();
  });
});
