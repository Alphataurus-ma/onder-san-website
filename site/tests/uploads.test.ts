import { describe, expect, it, vi } from "vitest";
import { MAX_FILES, MAX_FILE_BYTES, fileKey, filesToValue, uploadAll, validateFiles } from "../src/lib/uploads";

const f = (name: string, size = 1000, type = "application/pdf") =>
  new File([new Uint8Array(Math.min(size, 10))], name, { type, lastModified: 1 }) as File & { size: number };
function sized(name: string, size: number, type = "application/pdf") {
  const file = f(name, 10, type);
  Object.defineProperty(file, "size", { value: size });
  return file;
}

describe("validateFiles", () => {
  it("accepts a normal PDF and an iPhone HEIC photo", () => {
    expect(validateFiles([f("a.pdf"), f("foto.heic", 10, "image/heic")])).toBe("");
  });
  it("rejects more than the file limit", () => {
    const many = Array.from({ length: MAX_FILES + 1 }, (_, i) => f(`${i}.pdf`));
    expect(validateFiles(many)).toBe(`En fazla ${MAX_FILES} dosya yükleyebilirsiniz.`);
  });
  it("names a file that is too large", () => {
    expect(validateFiles([sized("buyuk.pdf", MAX_FILE_BYTES + 1)])).toBe("buyuk.pdf 25 MB sınırını aşıyor.");
  });
  it("names a file of an unsupported type", () => {
    expect(validateFiles([f("arsiv.zip", 10, "application/zip")])).toBe("arsiv.zip desteklenmeyen bir dosya türü.");
  });
  it("treats a missing browser MIME type for .heic as HEIC", () => {
    expect(validateFiles([f("IMG_1.HEIC", 10, "")])).toBe("");
  });
});

describe("uploadAll", () => {
  it("uploads every file and returns their URLs in order", async () => {
    const upload = vi.fn(async (file: File) => ({ id: file.name, url: `https://x/${file.name}`, uploadUrl: "" }));
    const out = await uploadAll([f("a.pdf"), f("b.pdf")], upload);
    expect(out.map((u) => u.url)).toEqual(["https://x/a.pdf", "https://x/b.pdf"]);
  });
  it("fails as a whole when one upload fails", async () => {
    const upload = vi.fn(async (file: File) => {
      if (file.name === "b.pdf") throw new Error("boom");
      return { id: file.name, url: `https://x/${file.name}`, uploadUrl: "" };
    });
    await expect(uploadAll([f("a.pdf"), f("b.pdf"), f("c.pdf")], upload)).rejects.toThrow("b.pdf yüklenemedi");
  });
  it("does not upload the same file twice when a cache is passed", async () => {
    const cache = new Map();
    const upload = vi.fn(async (file: File) => ({ id: file.name, url: `https://x/${file.name}`, uploadUrl: "" }));
    const a = f("a.pdf");
    await uploadAll([a], upload, cache);
    await uploadAll([a], upload, cache);
    expect(upload).toHaveBeenCalledTimes(1);
    expect(cache.has(fileKey(a))).toBe(true);
  });
});

describe("filesToValue", () => {
  it("writes one line per file with its name and URL", () => {
    expect(filesToValue([{ name: "a.pdf", url: "https://x/a" }, { name: "b.png", url: "https://x/b" }]))
      .toBe("a.pdf — https://x/a\nb.png — https://x/b");
  });
});

describe("resolveUploadTarget", () => {
  it("prefers the configured id, else finds the documents field by id prefix or label", async () => {
    const { resolveUploadTarget } = await import("../src/lib/quote-config");
    expect(resolveUploadTarget([{ target: "x" }, { target: "belgeleriniz_8mvnx5" }])).toBe("belgeleriniz_8mvnx5");
    expect(resolveUploadTarget([{ target: "belgeleriniz_abc123" }], "belgeleriniz_old")).toBe("belgeleriniz_abc123");
    expect(resolveUploadTarget([{ target: "docs_1", label: "Belgeleriniz" }], "nope")).toBe("docs_1");
    expect(resolveUploadTarget([{ target: "ad_soyad" }], "nope")).toBeUndefined();
    expect(resolveUploadTarget(undefined)).toBeUndefined();
  });
});

describe("publicFileUrl", () => {
  it("swaps the usrfiles.com host for static.wixstatic.com", async () => {
    const { publicFileUrl } = await import("../src/lib/uploads");
    expect(publicFileUrl("https://1e9ad222-7a19-4e08-bf75-7f9a449c029f.usrfiles.com/ugd/4b098d_abc.pdf"))
      .toBe("https://static.wixstatic.com/ugd/4b098d_abc.pdf");
    expect(publicFileUrl("https://static.wixstatic.com/media/x.jpg")).toBe("https://static.wixstatic.com/media/x.jpg");
  });
});
