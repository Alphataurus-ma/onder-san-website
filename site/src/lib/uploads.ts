// Document uploads for the quote form. The site plan does not allow a Wix Forms file field, so
// files go to the site's Wix Media through the shipped media-upload endpoint (policy below) and
// the form stores one "name — URL" line per file in its documents field.
import { mediaUploadPolicies } from "../wix/media-upload/policies.generated";

export const UPLOAD_POLICY_ID = "teklif-belgeleri";
const policy = mediaUploadPolicies.find((p) => p.id === UPLOAD_POLICY_ID)!;
export const MAX_FILES = 10;
export const MAX_FILE_BYTES: number = policy.maxBytes;
export const ACCEPTED_TYPES: readonly string[] = policy.accept;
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

/** "" when the selection is acceptable, else one Turkish message naming the problem. */
export function validateFiles(files: File[]): string {
  if (files.length > MAX_FILES) return `En fazla ${MAX_FILES} dosya yükleyebilirsiniz.`;
  for (const file of files) {
    if (!ACCEPTED_TYPES.includes(mimeOf(file))) return `${file.name} desteklenmeyen bir dosya türü.`;
    if (file.size > MAX_FILE_BYTES) return `${file.name} 25 MB sınırını aşıyor.`;
  }
  return "";
}

export type Uploaded = { id: string; url?: string; uploadUrl: string };
export type Uploader = (file: File, mimeType: string) => Promise<Uploaded>;
export type UploadedFile = { name: string; url: string };

export const fileKey = (file: File) => `${file.name}:${file.size}:${file.lastModified}`;

/** Uploads every file (sequentially, to keep mobile connections stable). Any failure rejects the
 *  whole batch, naming the file, so a submission is never sent with documents missing. */
export async function uploadAll(files: File[], upload: Uploader, cache?: Map<string, UploadedFile>): Promise<UploadedFile[]> {
  const out: UploadedFile[] = [];
  for (const file of files) {
    const hit = cache?.get(fileKey(file));
    if (hit) { out.push(hit); continue; }
    let res: Uploaded;
    try {
      res = await upload(file, mimeOf(file));
    } catch {
      throw new Error(`${file.name} yüklenemedi. Lütfen tekrar deneyin.`);
    }
    if (!res.url) throw new Error(`${file.name} yüklenemedi. Lütfen tekrar deneyin.`);
    const item = { name: file.name, url: publicFileUrl(res.url) };
    cache?.set(fileKey(file), item);
    out.push(item);
  }
  return out;
}

/** Wix returns links on <siteId>.usrfiles.com, which some Turkish connections cannot open (the
 *  TLS handshake is cut, seen 2026-12-25). The same file is served by static.wixstatic.com, so the
 *  form stores that link instead. Other URLs pass through unchanged. */
export function publicFileUrl(url: string): string {
  const m = url.match(/^https:\/\/[^/]+\.usrfiles\.com\/ugd\/([^/?#]+)/);
  return m ? `https://static.wixstatic.com/ugd/${m[1]}` : url;
}

export function filesToValue(files: UploadedFile[]): string {
  return files.map((f) => `${f.name} — ${f.url}`).join("\n");
}
