import type { APIRoute } from "astro";
import { canonicalUrl } from "../lib/seo";

// Our own sitemap. Wix's generated /sitemap.xml can be missing (it returned 404 after the
// .com.tr domain was connected), and Wix reserves /sitemap.xml and every *-sitemap.xml path,
// so this one lives at /site-haritasi.xml and is the one submitted to Google Search Console.
// It lists every .astro page under src/pages, so new pages are picked up automatically.
const pages = Object.keys(import.meta.glob("./**/*.astro"));

export function sitemapPaths(files: string[]): string[] {
  return files
    .map((f) => f.replace(/^\.\//, "/").replace(/\.astro$/, "").replace(/\/index$/, "/"))
    .filter((p) => !p.includes("[") && !p.split("/").some((s) => s.startsWith("_")))
    .map((p) => (p === "/index" ? "/" : p))
    .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));
}

export const GET: APIRoute = () => {
  const urls = sitemapPaths(pages)
    .map((p) => `  <url><loc>${canonicalUrl(p)}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
};
