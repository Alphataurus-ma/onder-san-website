// Document uploads for the quote form. Netlify Forms takes one file per field and at most 8 MB per
// submission (https://docs.netlify.com/manage/forms/setup/#file-uploads), so the form has
// MAX_FILES file fields, photos are shrunk in the browser first, and the total is checked.

export const MAX_FILES = 5;
/** Below Netlify's 8 MB request cap, leaving room for the text fields and multipart overhead. */
export const MAX_TOTAL_BYTES = 7.5 * 1024 * 1024;
/** One Netlify file field per document: belge-1 … belge-5. */
export const FILE_FIELDS: readonly string[] = Array.from({ length: MAX_FILES }, (_, i) => `belge-${i + 1}`);

export const ACCEPTED_TYPES: readonly string[] = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "image/jpeg", "image/png", "image/webp", "image/heic", "image/heif",
];
/** For the <input accept>: MIME types plus extensions, so iPhone HEIC photos show up in pickers. */
export const ACCEPT_ATTR = [...ACCEPTED_TYPES, ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"].join(",");

const EXT_TYPES: Record<string, string> = {
  pdf: "application/pdf", doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", heic: "image/heic", heif: "image/heif",
};

/** The browser's MIME type, or one derived from the extension when the browser leaves it empty (HEIC on Windows). */
export function mimeOf(file: File): string {
  if (file.type) return file.type;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return EXT_TYPES[ext] ?? "";
}

export const mb = (bytes: number) => (bytes / 1048576).toFixed(1);

/** "" when the selection is acceptable, else one Turkish message naming the problem. */
export function validateFiles(files: File[]): string {
  if (files.length > MAX_FILES) return `En fazla ${MAX_FILES} dosya yükleyebilirsiniz.`;
  for (const file of files) {
    if (!ACCEPTED_TYPES.includes(mimeOf(file))) return `${file.name} desteklenmeyen bir dosya türü.`;
  }
  const total = files.reduce((sum, f) => sum + f.size, 0);
  if (total > MAX_TOTAL_BYTES) {
    return `Dosyaların toplamı ${mb(total)} MB; en fazla ${mb(MAX_TOTAL_BYTES)} MB gönderilebilir. Daha büyük belgeleri e-posta veya WhatsApp ile iletebilirsiniz.`;
  }
  return "";
}

/** Photos the browser can redraw; HEIC is left as it is (most browsers cannot decode it). */
const SHRINKABLE = ["image/jpeg", "image/png", "image/webp"];
/** Photos above this size are redrawn as JPEG. */
export const SHRINK_ABOVE_BYTES = 1024 * 1024;
export const MAX_IMAGE_SIDE = 2400;

/** Width and height that fit inside `max` on the long side, never enlarged. */
export function fitWithin(width: number, height: number, max = MAX_IMAGE_SIDE): { width: number; height: number } {
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

export const needsShrink = (file: File) => SHRINKABLE.includes(mimeOf(file)) && file.size > SHRINK_ABOVE_BYTES;

/** Redraws a large photo as a readable JPEG (long side ≤ MAX_IMAGE_SIDE). Browser only; on any
 *  failure, or when the result is not smaller, the original file is returned. */
export async function shrinkImage(file: File): Promise<File> {
  if (!needsShrink(file)) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const { width, height } = fitWithin(bitmap.width, bitmap.height);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    ctx.fillStyle = "#fff"; // transparent PNG areas become white, not black
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!blob || blob.size >= file.size) return file;
    const name = file.name.replace(/\.(png|webp|jpe?g)$/i, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg", lastModified: file.lastModified });
  } catch {
    return file;
  }
}
