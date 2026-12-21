---
name: favicon-and-web-app-manifest
description: How to create, wire up, audit and verify website icons, covering the favicon (SVG, ICO 16/32/48, PNG 96), Apple Touch Icon 180, ordinary and maskable app icons 192/512, and the web app manifest (site.webmanifest). Use when adding or fixing a favicon, a rebrand of icons, "icon cropped on Android", "black corners on iOS", maskable safe zone, manifest id/start_url/scope/display/theme_color, choosing browser vs standalone, Next.js or plain HTML icon metadata, Content-Type/CSP/cache problems for icons, favicon not showing in Google Search, or installed-app icon not updating.
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: mixed
  verified: "2026-10-05"
---

# Favicon & web app manifest

Create, wire up and verify the tab favicon, the Apple Touch Icon, ordinary and maskable app icons and the web app
manifest, on any site and stack.

**Basis (read this first).** The skill mixes two kinds of rule.
- **Sourced:** rules tied to a specification, browser/platform documentation or a tool's own docs. They carry a source tag
  `[F1]`-`[F27]`, listed with URLs in `references/sources.md` (checked 2026-10-05).
- **`[A]`: the author's own recommendation**, not an official standard or a browser requirement: the exact file set,
  naming, which files count as "required", the static-manifest default, the `browser`/`standalone` decision procedure,
  cache defaults. Where reasonable practitioners differ, the text says so. A team's recorded decision overrides an `[A]`
  rule; record the deviation and its reason.

**Core rule.** One approved mark; separate compositions for the small tab, for Apple, and for maskable; one manifest
source; verify the real files, HTTP and rendering, not just that `purpose: "maskable"` appears in JSON.

## Where the rest lives

Read only the file the task needs.

| Topic | File |
|---|---|
| Which kinds of site/stack, picking behaviour (browser site vs installable app), typical mistakes | [references/scope-and-project-types.md](references/scope-and-project-types.md) |
| Standard file set, source structure, composition for 16 px, export quality | [references/file-matrix-and-source-art.md](references/file-matrix-and-source-art.md) |
| Maskable safe circle and formula, layout rules, Apple Touch Icon, SVG + dark theme, what not to include | [references/maskable-and-apple.md](references/maskable-and-apple.md) |
| Tools (favicon.io, RealFaviconGenerator, Maskable.app, Pillow/sharp), runnable generation script | [references/tools-and-generation.md](references/tools-and-generation.md) |
| Manifest fields, `id` stability, `display` choice, localization, subfolder/multi-origin/tenant setups | [references/manifest.md](references/manifest.md) |
| HTML `<link>` set, Next.js schemes, conflicts and middleware | [references/html-and-frameworks.md](references/html-and-frameworks.md) |
| Content-Type, CSP, caching, favicon in Google Search | [references/delivery-and-search.md](references/delivery-and-search.md) |
| Checklists A/B/C, runnable validator, devices, definition of done, diagnostics table | [references/verification-and-diagnostics.md](references/verification-and-diagnostics.md) |
| Rebrand/migration, task brief template, report template, maintenance | [references/migration-and-maintenance.md](references/migration-and-maintenance.md) |
| Sources F1-F27 and staleness | [references/sources.md](references/sources.md) |

## 1. Quick route for a new public site [A]

1. Read the brand guide, existing metadata/layout, routing and deployment config.
2. Find the source of the mark. Do not cut a logo out of a screenshot if a vector exists.
3. Prepare three compositions: `favicon.svg`, `app-icon.svg`, `maskable-icon.svg`. The Apple composition may coincide
   with the ordinary app composition if the geometry suits.
4. Generate: SVG + multi-size ICO + PNG 96 + Apple 180 + ordinary PNG 192/512 + **separate opaque maskable PNG 192/512**.
5. Create or fix one manifest. For static delivery, a public `/site.webmanifest`. If a framework or CMS already serves a
   correct manifest, keep that mechanism.
6. Link the icons and exactly one manifest link on every page of the app.
7. Verify: files, safe zone, light/dark tab, HTTP, CSP, a localized route, the installed-app start, iPhone and Android as
   far as devices are available.
8. Keep the sources, export settings, local checks and evidence in the project. Do not claim device checks from a single
   DevTools screenshot.

**Invariants [A]:**

- Maskable is a separate prepared drawing with an opaque background to the edges.
- Do not use `"any maskable"` to avoid a separate composition.
- PNG sizes and ICO frames are checked from the file; the extension proves nothing.
- Every `src` and `href` resolves; no HTML placeholder under a 200 status.
- The manifest is not an empty generator template; name and colours match the product.
- `id` is stable; for an installed app, investigate it before migrating.
- Neither the manifest nor the icons depend on the user, the session or a random build ID.
- The same public URL is not served from both a static directory and a framework route file.
- The report lists the checks done and the ones not possible.

A favicon does not require a manifest, and a manifest does not make a site an offline app. `standalone` is a product
behaviour choice, not decoration.

## 2. File set (summary) [A]

| File | Size | Purpose |
|---|---|---|
| `/favicon.svg` | square viewBox | Scalable tab icon (when a vector mark exists) |
| `/favicon.ico` | frames 16, 32, 48 | Compatibility, root-favicon lookups |
| `/favicon-96x96.png` | 96 | Stable raster candidate for search and large surfaces |
| `/apple-touch-icon.png` | 180, opaque | iOS/iPadOS Web Clip |
| `/icon-192.png`, `/icon-512.png` | 192, 512 | Ordinary app icons, `purpose: "any"` |
| `/maskable-icon-192.png`, `/maskable-icon-512.png` | 192, 512, opaque | `purpose: "maskable"` |
| `/site.webmanifest` | JSON | App metadata |

Names are the standard for a new project; do not rename working URLs. Details and optional files (16/32 PNG, Safari
pinned tab, splash screens): `references/file-matrix-and-source-art.md`.

## 3. Maskable in one paragraph

The guaranteed safe zone is a **circle centred on the image with a radius of 40% of the side** (192 px: 76.8 px;
512 px: 204.8 px), not a square with a 10% margin. A point is safe when `(x - S/2)^2 + (y - S/2)^2 <= (0.4*S)^2`. A
square mark is guaranteed to fit when its side is at most about `0.5657*S`. Fill the whole square with an opaque
background, draw no rounding, keep all recognizable elements inside the circle, export 192 and 512 separately, and check
in Maskable.app and on an Android launcher. Do not confuse manifest `maskable`, `monochrome` and Safari `mask-icon`.
[F1][F2][F3] Full rules: `references/maskable-and-apple.md`.

## 4. Manifest essentials

- Link through `<link rel="manifest">`; preferred MIME `application/manifest+json`. [F11]
- Required in this skill's baseline [A]: `id`, `name`, `short_name`, `start_url`, `scope`, `display`, plus `icons` with
  four PNG entries (any 192/512, maskable 192/512). `purpose` is a string of tokens; relative `src` resolves against the
  manifest URL. [F3]
- `id` is resolved against the origin of `start_url`; changing it can create a different app. Preserve the computed App ID
  on a rebrand or migration. [F12]
- `scope` is a URL area, not a security boundary; `start_url` has no secrets or one-time tokens. [F13][F14]
- `display`: `browser` unless the product is a repeatedly used tool/app whose navigation is fully inside `scope` and whose
  auth/external returns were tested in the app window; in doubt, `browser`. The decision procedure is the author's
  `[A]`: `references/manifest.md`. [F15]
- `background_color` and `theme_color` are opaque hex hints, not repainting of page CSS; a page-level
  `meta name="theme-color"` can override. [F16][F17]
- Do not add `shortcuts`, `screenshots`, `share_target`, `display_override` and similar without a scenario; a service worker
  is not a universal install condition. [F18]
- One manifest source. Static `public/site.webmanifest` is the author's default [A]; a framework-generated one is fine
  when it is already adopted or must be built from configuration.

## 5. HTML and framework linking

```html
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96">
<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#17324d">
```

Browser choice among icon candidates depends on `type`, `sizes`, `media` and its own support: check the actual result.
[F19] Do not add a duplicate `shortcut icon`. Do not attach maskable through a plain `rel="icon"`. Per-framework (Next.js
App Router schemes A/B, conflicts, middleware): `references/html-and-frameworks.md`. [F20][F21][F22]

## 6. Delivery, CSP, caching, search

- GET each resource (not only HEAD): right Content-Type, decodable body, no redirect, login, consent gate or bot challenge;
  an SPA fallback often returns `200 text/html`. Works from a deep page.
- Manifest fetch is governed by `manifest-src` (fallback `default-src`), its icons by `img-src`; same-origin assets
  usually need only existing `'self'`. Do not replace the whole CSP or add `*`. [F23]
- Layers: CDN, HTTP cache, browser favicon cache, OS/installed-app cache. Manifest at a stable URL with revalidation;
  `immutable` only for content-addressed files; no random query per request. [F24][A]
- Google Search: favicon per hostname, link on the home page, square, minimum 8x8, recommended larger than 48x48, ICO/PNG
  and other raster formats listed (SVG not listed, hence the explicit 96 px PNG), stable URL, a recrawl takes days to
  weeks, no guarantee of display. [F25]

## 7. Verification

Three levels, all in `references/verification-and-diagnostics.md`:

- **A, files:** real PNG sizes, ICO frames decode, SVG square and self-contained, Apple/maskable opaque, safe circle,
  16/32 px legible on light and dark, generation command exists. A runnable validator is included.
- **B, HTML and HTTP:** exactly one manifest link, links present in delivered HTML, GET 200 with right type, no CSP errors,
  public address checked (not only localhost).
- **C, browsers and devices:** Chrome DevTools Application > Manifest [F26], Chromium/Firefox/Safari desktop, Safari
  iPhone/iPad, Chrome Android; new install and update of an existing install tested separately. Emulation does not replace a
  real device; a Lighthouse PWA score is not a sole criterion.

"Verified on iOS and Android" needs both. State untested environments. Diagnostic order: the chosen URL, file body,
metadata, HTTP/CSP, cache, OS.

## 8. Do not [A]

- Declare an ordinary transparent logo maskable, or use a pre-rounded icon with transparent corners for Apple.
- Use a 10% square instead of the 40% circle.
- Keep several hand-maintained manifests, or add `browserconfig.xml`, Windows tile sizes, `apple-touch-icon-precomposed`,
  `fullscreen` or a locked `orientation` without a requirement.
- Add a service worker or install prompt as part of an icon fix.
- Change `id` on a rebrand, create a new `id` per locale, or change the `display` of an installed app without testing the
  update.
- Run an external favicon generator on every deploy, or change icons without a brand change.
- Treat a generator's ZIP as correct without checking each file.

Related skills: `og-image` (social previews are a different artifact), `seo-geo-optimization` (search appearance in
general), `testing-and-ci` (turning the checks into a regression guard).
