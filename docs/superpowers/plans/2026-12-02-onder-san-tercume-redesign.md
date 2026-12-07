# Önder San Tercüme Redesign Implementation Plan

> Reconstructed on 2026-12-07 after the project's root files were lost. It records the plan as it was carried out; every task below is done. The design is in `docs/superpowers/specs/2026-12-02-onder-san-tercume-redesign-design.md`.

**Goal:** Replace ondersantercume.com's Wix Editor frontend with a modern Astro frontend on Wix Headless, with the owner's logo and palette, WhatsApp contact and a document-upload quote form on Wix Forms.

**Architecture:** Wix-managed headless project (Wix CLI + Astro integration) bound to site `12c5f0bd-a3d4-4005-ae3d-896f95686db9` through editor migration, finalized on 2026-12-02. Pages are Astro routes built from section components and content data in `src/lib/content/`. The quote form is a React island on the shipped `useWixForm` hook. Documents upload through the shipped media-upload endpoint.

**Tech Stack:** Node.js, Wix CLI, Astro 7, Tailwind 4, React 18, `@wix/forms`, `@wix/media`, Vitest.

## Global Constraints

- Turkish only (`<html lang="tr">`). Company name exactly **Önder San Tercüme**.
- WhatsApp `https://wa.me/905434301469` with the default message "Merhaba, tercüme için bilgi almak istiyorum."
- Palette: `#012538` ink · `#1B768E` primary · `#FB9833` accent (decorative only on light bg) · `#FCEFEF` page bg · `#4D555B` muted. Logo: `design/logos/logo-c-*.svg`.
- Use the existing Wix Forms form "Teklif Talebi"; never name a form field in code except the upload target id in `quote-config.ts`.
- Uploaded files are never listed or linked on the public site.
- No prices, durations or figures in copy that the owner has not given.

## Tasks (all done)

1. **Prerequisites:** Node.js, migration started in Headless Settings, project downloaded, `wix login`, forms vertical deployed with `setup.mjs`.
2. **Logo:** explored several directions; owner chose the speech-bubble logo with wayfarer glasses and a mustache.
3. **Design system and layout:** `@theme` tokens in `src/styles/global.css`, `Layout.astro`, header, footer, floating WhatsApp button, `lib/contact.ts` (tested).
4. **Homepage sections:** hero, language marquee, trust strip, services, languages, how it works, quote, about, offices; reveal animation in `lib/reveal.ts` (tested, respects reduced motion).
5. **Quote form:** Wix Forms installed and form seeded from `forms-plan.json`; `components/forms/QuoteForm.tsx`; upload batching and validation in `lib/uploads.ts` (tested); Turkish messages in `lib/form-messages-tr.ts` (tested). Verified end to end with a live test submission.
6. **KVKK page:** `src/pages/kvkk.astro`.
7. **SEO:** `lib/seo.ts` (canonical, share image, Search Console token, JSON-LD; tested); service, language and FAQ pages from `lib/content/` (tested), one fixed `.astro` file per page.
8. **Redirects:** old Editor URLs in `lib/legacy-redirects.ts` + `src/middleware.ts` (tested) and in the dashboard's redirect manager.
9. **Go-live:** `npx @wix/cli@latest finalize-migration` (CLI ≥ 1.1.256 builds and releases; 1.1.254 only repoints `wix.config.json`).
