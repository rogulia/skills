# Scope and project types

Covers section 2 of the skill. How the rules map onto different kinds of site, and which behaviour to pick before
choosing an implementation.

## 2.1 The universal contract

The browser receives HTML with links, images and a JSON manifest at public URLs. The contract is the same for a
static site, a server-rendered app, an SPA, a CMS and a site behind a reverse proxy. How the sources are organized
and how `<head>` is produced can differ; the requirements on the final resources do not.

Paths such as `public/`, `app/`, `docs/brand/` and `scripts/` in the examples are conventions for demonstration, not a
required repository layout. `/favicon.ico` is a URL from the root of the origin; `public/favicon.ico` is one possible
location of the source file. Do not confuse a public path with a file-system path or an asset-storage URL.

| Project type | Where to apply the rules | Special attention |
| --- | --- | --- |
| Static site / site generator | The assets source directory and the shared HTML template | The files must reach the published output; base URL and nested pages |
| SPA | Public assets and the initial HTML document | History fallback must not return HTML in place of a missing icon or manifest |
| SSR / backend templates | Public static serving and the shared layout | Links are available without client-side JavaScript; auth middleware does not intercept assets |
| CMS / site builder | Site-icon settings, the theme, media storage and whatever way the platform allows to publish a manifest | Which sizes and links the platform creates; do not duplicate them by hand or with a plugin |
| Framework with metadata conventions | Its supported APIs or special files | One owner per URL and per metadata field; check the generated HTML |
| Several apps / monorepo | A separate delivery per web application | Correct origin, scope, app identity; no mixing of brands |
| White label / tenant sites | A verified domain map and tenant-aware assets | Cache isolation, branding, identity of installable apps |

If the platform restricts changes to the manifest or `<head>`, use its built-in capabilities first. Do not present a
partial delivery as full compliance: record the concrete limitation and its consequences for the supported scenarios.

## 2.2 Pick the behaviour, then the implementation

- **Informational site, blog, portfolio, landing page:** a recognizable tab, search, bookmarks and a correct
  "add to home screen". `display: "browser"` is the starting choice (selection criteria: `manifest.md`, `display`).
- **Installable web product:** the same icon set plus verified app identity, scope, standalone navigation,
  authentication and updating of an already installed version.
- **Embedded UI:** the favicon belongs first of all to the top-level document. Do not promise that a favicon inside an
  iframe replaces the icon of the host site.
- **Several brands or apps:** first decide where there is one product and where there are separate installable
  entities. A different path or language alone does not require a new app ID.

The baseline file set (`file-matrix-and-source-art.md`) is a quality standard of this skill, not a claim that every
site must be a PWA. A project exception should state the reason and the affected scenario. [A]

## 2.3 Typical mistakes this skill prevents

| Mistake | General rule |
| --- | --- |
| An ordinary transparent logo is declared maskable | Prepare a separate opaque composition and check the safe circle |
| Several hand-maintained manifests in the repository | Keep one data source; first find out which endpoints are used |
| The image exists in the sources but not at a public URL | Check the published output and decode the file |
| Icons are pre-rounded and have transparent corners | Separate the browser favicon from full-bleed Apple/maskable compositions |
| Sizes are stated only in the file name | Read the PNG size and the ICO frames from the file itself |
| A generator produced a ZIP that was accepted unchecked | Check the purpose of each file, the manifest, links and rendering |
| A rebrand accidentally changed the app identity | Keep the computed app ID and test the update of an existing installation |
