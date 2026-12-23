import { describe, expect, it } from "vitest";
import { FILE_FIELDS, MAX_FILES, MAX_TOTAL_BYTES, fitWithin, needsShrink, validateFiles } from "../src/lib/uploads";

const f = (name: string, type = "application/pdf") =>
  new File([new Uint8Array(10)], name, { type, lastModified: 1 });
function sized(name: string, size: number, type = "application/pdf") {
  const file = f(name, type);
  Object.defineProperty(file, "size", { value: size });
  return file;
}

describe("validateFiles", () => {
  it("accepts a normal PDF and an iPhone HEIC photo", () => {
    expect(validateFiles([f("a.pdf"), f("foto.heic", "image/heic")])).toBe("");
  });
  it("rejects more than the file limit", () => {
    const many = Array.from({ length: MAX_FILES + 1 }, (_, i) => f(`${i}.pdf`));
    expect(validateFiles(many)).toBe(`En fazla ${MAX_FILES} dosya yükleyebilirsiniz.`);
  });
  it("rejects a selection over Netlify's request size", () => {
    const msg = validateFiles([sized("a.pdf", MAX_TOTAL_BYTES / 2), sized("b.pdf", MAX_TOTAL_BYTES / 2 + 1)]);
    expect(msg).toMatch(/^Dosyaların toplamı 7\.5 MB; en fazla 7\.5 MB/);
  });
  it("names a file of an unsupported type", () => {
    expect(validateFiles([f("arsiv.zip", "application/zip")])).toBe("arsiv.zip desteklenmeyen bir dosya türü.");
  });
  it("treats a missing browser MIME type for .heic as HEIC", () => {
    expect(validateFiles([f("IMG_1.HEIC", "")])).toBe("");
  });
});

describe("file fields", () => {
  it("has one Netlify field per allowed file", () => {
    expect(FILE_FIELDS).toEqual(["belge-1", "belge-2", "belge-3", "belge-4", "belge-5"]);
  });
});

describe("image shrinking", () => {
  it("fits the long side and never enlarges", () => {
    expect(fitWithin(4800, 3600)).toEqual({ width: 2400, height: 1800 });
    expect(fitWithin(1000, 3000)).toEqual({ width: 800, height: 2400 });
    expect(fitWithin(800, 600)).toEqual({ width: 800, height: 600 });
  });
  it("shrinks only large JPEG/PNG/WebP photos", () => {
    expect(needsShrink(sized("p.jpg", 3e6, "image/jpeg"))).toBe(true);
    expect(needsShrink(sized("p.jpg", 5e5, "image/jpeg"))).toBe(false);
    expect(needsShrink(sized("p.heic", 3e6, "image/heic"))).toBe(false);
    expect(needsShrink(sized("d.pdf", 3e6))).toBe(false);
  });
});
