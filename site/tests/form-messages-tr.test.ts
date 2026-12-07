import { describe, expect, it } from "vitest";
import { tr } from "../src/lib/form-messages-tr";

describe("tr", () => {
  it("translates the shipped required-field messages", () => {
    expect(tr("Enter a first name.")).toBe("Adınızı yazın.");
    expect(tr("Choose an option.")).toBe("Bir seçenek seçin.");
    expect(tr("Check the box to continue.")).toBe("Devam etmek için kutuyu işaretleyin.");
  });
  it("passes unknown text and empty values through", () => {
    expect(tr("Talebiniz alındı.")).toBe("Talebiniz alındı.");
    expect(tr(undefined)).toBeUndefined();
  });
});
