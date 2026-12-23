// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// Static build served by Netlify (see netlify.toml). Pages are emitted as `<path>.html` so the
// served URLs have no trailing slash, matching the canonical URLs in src/lib/seo.ts.
export default defineConfig({
  site: "https://www.ondersantercume.com",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  vite: { plugins: [tailwindcss()] },
  integrations: [react(), sitemap()],
});
