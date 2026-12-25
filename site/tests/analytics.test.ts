import { describe, expect, it } from "vitest";
import { CONSENT_KEY, parseConsent } from "../src/lib/analytics";

describe("cookie consent", () => {
  it("only accepts an explicit answer", () => {
    expect(parseConsent("granted")).toBe("granted");
    expect(parseConsent("denied")).toBe("denied");
    expect(parseConsent(null)).toBeNull();
    expect(parseConsent("yes")).toBeNull();
    expect(CONSENT_KEY).toBe("cerez-onayi");
  });
});
