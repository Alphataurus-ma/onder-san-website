# Önder San Tercüme — static site on Netlify

The Astro app lives in `site/` (this folder). The repo root also holds `design/` (logo generator
scripts and final `logo-c-*.svg`, OG image source in `design/share/`) and `docs/superpowers/`
(design spec + plan).

## Commands

Run from `site/` (Node per `.nvmrc`).

- `npm run dev` — local dev server (the form renders but cannot submit: Netlify Forms only exists on Netlify)
- `npm test` — Vitest, `tests/**/*.test.ts`
- `npx vitest run tests/seo.test.ts` — one file; add `-t "<name>"` for one test
- `npm run build` — static build into `dist/`; Netlify runs the same on every push (`netlify.toml`)

## Hosting status

Moved off Wix on 2026-12-23: the Wix Headless setup (adapter, Wix Forms, media uploads,
`wix.config.json`, `forms-plan.json`) was removed; it is in git history before that date.
Netlify: connect this repo with base directory `site`; `netlify.toml` sets the build, cache headers
and the legacy 301s. ondersantercume.com is registered at Wix (owner's account) and must be
pointed at Netlify by the owner. Email forwarding for info@ is ImprovMX (MX + SPF TXT records):
keep those records when DNS moves.

## Architecture

- Astro `output: "static"`, `build.format: "file"`, `trailingSlash: "never"`, so URLs have no
  trailing slash and match the canonical URLs in `src/lib/seo.ts`. React only for the form island.
  Tailwind v4 with brand tokens in `src/styles/global.css` `@theme` (navy #012538, teal #1B768E,
  orange #FB9833, bg #FCEFEF). `@astrojs/sitemap` writes `sitemap-index.xml`; `public/robots.txt`
  points to it.
- `src/pages/index.astro` is a one-page scroll composed of `components/sections/*`; anchors
  (`#hizmetler`, `#iletisim`, …) are linked from the header and redirects.
- Landing pages: copy lives in `src/lib/content/` (service/language pages, FAQ) and is rendered by
  `components/pages/ServiceRoute.astro` / `LanguageRoute.astro`, one fixed `.astro` file per page
  under `pages/hizmetler/` or `pages/diller/` (a test guards this). Content must not invent prices
  or turnaround times.
- SEO: all head tags in `src/layouts/Layout.astro` driven by `src/lib/seo.ts` (canonical, OG image
  `public/og-image.png`, JSON-LD ProfessionalService/Breadcrumb/FAQ; pages pass `extraJsonLd`).
- Legacy Wix Editor URLs: rules in `src/lib/legacy-redirects.ts`, served as 301s from
  `netlify.toml`; a test checks the two agree.
- Quote form: `components/forms/QuoteForm.tsx`, posted to **Netlify Forms** (form name `teklif`).
  Netlify detects it from the built HTML, so field names (`src/lib/quote-config.ts`) are the
  submission columns; the service choices follow `src/lib/services.ts`. Files go in hidden fields
  `belge-1` … `belge-5`: Netlify allows one file per field and 8 MB per request, so
  `src/lib/uploads.ts` caps the total at 7.5 MB and shrinks large JPEG/PNG/WebP photos in the
  browser. Submission emails are set in the Netlify UI (Forms → notifications).
- Contact constants (WhatsApp number, offices, email) are centralized in `src/lib/contact.ts`.
