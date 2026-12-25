import { describe, expect, it } from "vitest";
import { EMAIL, OFFICES, WHATSAPP_NUMBER, whatsappUrl } from "../src/lib/contact";

describe("contact", () => {
  it("builds the default WhatsApp link with the Turkish greeting", () => {
    expect(whatsappUrl()).toBe(
      "https://wa.me/905434301469?text=Merhaba%2C%20terc%C3%BCme%20i%C3%A7in%20bilgi%20almak%20istiyorum.",
    );
  });

  it("encodes a custom message", () => {
    expect(whatsappUrl("a b")).toBe("https://wa.me/905434301469?text=a%20b");
  });

  it("uses the Dikmen number for WhatsApp", () => {
    expect(WHATSAPP_NUMBER).toBe("905434301469");
  });

  it("lists six offices with dialable numbers", () => {
    expect(OFFICES).toHaveLength(6);
    for (const o of OFFICES) expect(o.tel).toMatch(/^\+\d+$/);
  });

  it("has the business e-mail", () => {
    expect(EMAIL).toBe("info@ondersantercume.com.tr");
  });
});
