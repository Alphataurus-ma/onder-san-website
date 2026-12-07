# Önder San Tercüme — Wix Headless site

The Astro app lives in `site/` (this folder). The repo root also holds `design/` (logo generator
scripts and final `logo-c-*.svg`, OG image source) and `docs/superpowers/` (design spec + plan).

## Commands

Run from `site/` (Node per `.nvmrc`).

- `npm run dev` — `wix dev` local server (media uploads do not work locally; see below)
- `npm test` — Vitest, `tests/**/*.test.ts`
- `npx vitest run tests/seo.test.ts` — one file; add `-t "<name>"` for one test
- `npm run build` then `npm run release` — build and publish to Wix hosting
- `npm run env -- pull` — regenerate `.env.local`

All CLI instructions: `node_modules/@wix/cli/agents/instructions.md`. Commands the project's CLI
lacks (e.g. `finalize-migration`, `token`) need `npx @wix/cli@latest`.

## Live site / migration status

Parent site `12c5f0bd-a3d4-4005-ae3d-896f95686db9` (ondersantercume.com, dashboard
`https://manage.wix.com/dashboard/12c5f0bd-a3d4-4005-ae3d-896f95686db9`); `wix.config.json` points
at it. The headless migration (id `1ddfd39f-7142-4c41-94ae-e9dc0371d8c9`) is **stuck on Wix's side**
(`completeCommit: FAILED_PRECONDITION: UNSAVED_CHILD_DOMAIN_ASSIGNMENT`): the domain still serves
the old child build (`eaf2e9bd-…`, released 2026-12-02), so releases to the parent do not show on
the domain yet. Do not run reverse-finalization or cancel the migration without the owner.

## Architecture

- Astro `output: "server"` on `@wix/astro-wix-hosting-adapter`; React only for the form island.
  Tailwind v4 with brand tokens in `src/styles/global.css` `@theme` (navy #012538, teal #1B768E,
  orange #FB9833, bg #FCEFEF).
- `src/pages/index.astro` is a one-page scroll composed of `components/sections/*`; anchors
  (`#hizmetler`, `#iletisim`, …) are linked from the header and redirects.
- Landing pages: copy lives in `src/lib/content/` (service/language pages, FAQ) and is rendered by
  `components/pages/ServiceRoute.astro` / `LanguageRoute.astro`. Each page still needs **one fixed
  `.astro` file** under `pages/hizmetler/` or `pages/diller/` — Wix's sitemap ignores dynamic
  `[slug]` routes (a test guards this). Content must not invent prices or turnaround times.
- SEO: all head tags in `src/layouts/Layout.astro` driven by `src/lib/seo.ts` (canonical, OG,
  JSON-LD ProfessionalService/Breadcrumb/FAQ; pages pass `extraJsonLd`).
- Legacy Editor URLs 301 via `src/middleware.ts` + `src/lib/legacy-redirects.ts` (also set in
  the dashboard).
- Icons live under `public/icons/`: Wix reserves `/favicon.ico` and `/favicon.svg` and serves a
  blank icon there, so never put site assets at those paths.
- Quote form: `components/forms/QuoteForm.tsx` uses `hooks/forms/useWixForm.ts` + `src/wix/forms/*`
  against Wix Forms "Teklif Talebi" (`src/lib/quote-config.ts`). The plan blocks file fields and
  caps forms at 10 fields, so files go through the media-upload capability
  (`src/wix/media-upload/`, `pages/api/wix/media-upload.ts`, policy `teklif-belgeleri` in
  `forms-plan.json`) and their URLs are written into a textarea field (`src/lib/uploads.ts`).
  Uploads only work on the released site. Shipped English validation messages are mapped to
  Turkish by `src/lib/form-messages-tr.ts`.
- Contact constants (WhatsApp number, offices, email) are centralized in `src/lib/contact.ts`.
- `src/wix/*` and `*.generated.ts` come from the Wix kit — extend, don't hand-rewrite.

## Wix API rule

**Never work from training data or memory about the Wix APIs.** Not a URL, a path, a header, a
field name or a body. Every Wix call comes from the official Wix skills installed here, the code
they deployed, or the official docs via `wix-docs` — read it in this session, then copy the exact
path and body.

## Skills

Installed at `.agents/skills/` by
`npx skills add wix/skills --skill wix-headless-kit --skill wix-docs --skill wix-manage`.

- `wix-headless-kit` — the code in this app and how to extend it. A code change ends with a
  release; the live URL shows it, the dev server does not count.
- `wix-docs` — discover Wix APIs: search first, then read only the page you need.
- `wix-manage` — recipes for the live site, run from the shell with
  `npx -y @wix/cli@latest token --site <siteId>` minted inline; the token never lands in a file.
