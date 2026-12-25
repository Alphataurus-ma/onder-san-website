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

## Live site

Site **ondersantercume.com.tr** (named "Newsite" until 2026-12-25) `1e9ad222-7a19-4e08-bf75-7f9a449c029f` in Mert's own Wix account (Site Owner),
dashboard `https://manage.wix.com/dashboard/1e9ad222-7a19-4e08-bf75-7f9a449c029f`;
`wix.config.json` points at it. Quote form "Teklif Talebi" `808d199b-fafe-4faa-b022-d405cc03988a`.
The old migrated sites (`12c5f0bd-…`, `eaf2e9bd-…`) belonged to the owner's Wix account, which was
closed on 2026-12-24; do not deploy to them. ondersantercume.com is still registered at Wix in that
closed account; it can only be connected after the owner recovers the account. The site's domain
is now **ondersantercume.com.tr** (registered at Natro, nameservers ns10/ns11.wixdns.net, so DNS is
managed in Wix); `SITE_URL` in `src/lib/seo.ts` is `https://www.ondersantercume.com.tr`. The contact
email is info@ondersantercume.com.tr (`src/lib/contact.ts`): ImprovMX free plan (one domain, Mert's
account) forwards it to mertakyuzlu@gmail.com and ondermesutsan@gmail.com via MX mx1/mx2.improvmx.com
and an SPF value in the apex TXT record (which also holds the Search Console token). The old
ondersantercume.com was removed from ImprovMX on 2026-12-25, so mail to it no longer forwards.
Google Analytics 4: measurement ID in `src/lib/analytics.ts`, loaded only after the visitor accepts
the cookie banner (`components/CookieConsent.astro`); the KVKK page has the matching #cerezler section.
The `master` branch holds the static Netlify version of the same site; this `wix` branch is the
Wix Headless version.

## Architecture

- Astro `output: "server"` on `@wix/astro-wix-hosting-adapter`; React only for the form island.
  Tailwind v4 with brand tokens in `src/styles/global.css` `@theme` (navy #1A2E40, steel #4B6B88,
  sage #5D7260, sand #DECBB7, charcoal #2C2E35, ochre #C89241, bg #F7F4EF).
- Logo (since 2026-12-25): the A1 seal ring with a realistic tawny owl inside (round navy
  spectacles, handlebar moustache, black pipe with gold trim, perched on a book whose cover reads "1982"), drawn in
  `design/logos/baykus/owl.mjs`. Generator `design/logos/baykus/build.mjs` writes `logo.svg`,
  `logo-koyu.svg`, `simge-koyu.svg`, `logo-simge.svg`, the text-free `simge.svg` and `og.svg`
  (`node build.mjs . ../../share/og-a1.svg`); copy them to `public/` and `public/icons/`, then
  `node render.cjs <site>/node_modules/sharp <site>/public` renders the PNG icons and
  `og-image.png`. The previous glasses-and-moustache face is in `design/logos/rozet/` (`a1-*.svg`).
- `src/pages/index.astro` is a one-page scroll composed of `components/sections/*`; anchors
  (`#hizmetler`, `#iletisim`, …) are linked from the header and redirects.
- Landing pages: copy lives in `src/lib/content/` (service/language pages, FAQ) and is rendered by
  `components/pages/ServiceRoute.astro` / `LanguageRoute.astro`. Each page still needs **one fixed
  `.astro` file** under `pages/hizmetler/` or `pages/diller/` — Wix's sitemap ignores dynamic
  `[slug]` routes (a test guards this). Content must not invent prices or turnaround times.
- SEO: all head tags in `src/layouts/Layout.astro` driven by `src/lib/seo.ts` (canonical, OG,
  JSON-LD ProfessionalService/Breadcrumb/FAQ; pages pass `extraJsonLd`). Wix's Astro middleware
  also injects dashboard SEO tags (`wix-seo-tag="true"`, "Page | <site name>"); a user SEO pattern for
  `STATIC_PAGE` with every tag `disabled: true` (set 2026-12-25, incl. the homepage WebSite schema
  `static-page-home-page-schema`) switches them off; `structuredData` holds our own WebSite entry so the code
  stays the only source. Wix's `/sitemap.xml` returned 404 on the .com.tr domain, so
  `pages/site-haritasi.xml.ts` serves our own sitemap; that URL is the one submitted in Google
  Search Console (Domain property `ondersantercume.com.tr`, verified by a DNS TXT record in the
  Wix DNS zone, owned by Mert's Google account).
- Legacy Editor URLs 301 via `src/middleware.ts` + `src/lib/legacy-redirects.ts` (also set in
  the dashboard).
- Icons live under `public/icons/`: Wix reserves `/favicon.ico` and `/favicon.svg` and serves a
  blank icon there, so never put site assets at those paths.
- Quote form: `components/forms/QuoteForm.tsx` uses `hooks/forms/useWixForm.ts` + `src/wix/forms/*`
  against Wix Forms "Teklif Talebi" (`src/lib/quote-config.ts`). The plan blocks file fields and
  caps forms at 10 fields, so files go through the media-upload capability
  (`src/wix/media-upload/`, `pages/api/wix/media-upload.ts`, policy `teklif-belgeleri` in
  `forms-plan.json`) and their URLs are written into a textarea field (`src/lib/uploads.ts`).
  Uploads only work on the released site. The documents field is found by `resolveUploadTarget`
  (`src/lib/quote-config.ts`): field ids change when a form is recreated (on this site it is
  `belgeleriniz_8mvnx5`; the old `belgeleriniz_4zcln2` left the site without a file picker until
  2026-12-25). Stored links use static.wixstatic.com (`publicFileUrl`), because `*.usrfiles.com`
  links did not open from a Turkish connection. Wix sends submission emails to the site owner
  (mertakyuzlu@gmail.com) from notifications@wix-forms.com; a Gmail filter there (from that
  address, subject "Teklif Talebi") forwards a copy to ondermesutsan@gmail.com (set 2026-12-25). Shipped English validation messages are mapped to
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
