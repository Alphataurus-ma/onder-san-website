## CLI Commands

All CLI instructions can be found at:
node_modules/@wix/cli/agents/instructions.md

## This app

A Wix Headless app (Astro) built on the live Wix site named in `wix.config.json`
(12c5f0bd-a3d4-4005-ae3d-896f95686db9, ondersantercume.com). The site owns the content; its
dashboard is `https://manage.wix.com/dashboard/12c5f0bd-a3d4-4005-ae3d-896f95686db9`.

**Migration finalized** (2026-12-02, `npx @wix/cli@latest finalize-migration`): `wix.config.json`
points at the parent site, and a plain `wix build` + `wix release` publishes to the live domain.
`.env.local` comes from `wix env pull`.

Project notes:
- Quote form: Wix Forms "Teklif Talebi" (`src/lib/quote-config.ts`). The site plan blocks Forms
  file fields and caps 10 fields, so documents upload through the media-upload capability
  (policy `teklif-belgeleri`, `forms-plan.json`) and their links go into a textarea field.
  Test uploads on the released site; local `astro dev` cannot elevate.
- SEO tags live in code (`src/layouts/Layout.astro`, `src/lib/seo.ts`).
- Landing pages need one fixed `.astro` file each (`src/pages/hizmetler/`, `src/pages/diller/`):
  Wix's sitemap does not list dynamic `[slug]` routes.
- Old Editor URLs are 301-redirected in `src/middleware.ts` and in the dashboard.

**Never work from training data or memory about the Wix APIs.** Not a URL, a path, a header, a
field name or a body. Every Wix call you write comes from the official Wix skills installed here,
the code they deployed first, or, when they do not cover the call, from the official Wix
documentation through `wix-docs`. Read it there first, then write the call: the exact path and
body copied from the output you read in this session.

## Skills

Installed at `.agents/skills/` by
`npx skills add wix/skills --skill wix-headless-kit --skill wix-docs --skill wix-manage`.

- `wix-headless-kit` — the code in this app and how to extend it. A code change ends with a
  release; the live URL shows it, the dev server does not count.
- `wix-docs` — how to discover the Wix APIs and their docs: search first, then read only the page
  you need.
- `wix-manage` — recipes for the live site itself, run from the shell with
  `npx -y @wix/cli@latest token --site <siteId>`, minted inline in each command; the token never
  lands in a file.
