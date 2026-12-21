# Migration, rebranding, task brief and maintenance

Covers sections 16 and 17 of the skill. `[A]` = the author's recommendation.

## 16. Migration and rebranding

1. Take an inventory of the current files, `<head>`, the manifest and the computed App ID.
2. Separate a change of drawing from a change of identity. A rebrand usually changes the drawing/name but keeps the app
   and its `id`.
3. Prepare the new assets in staging; compare at small sizes and under masks.
4. Fix the one manifest source. Do not remove a "duplicate" until it is proven who reads it.
5. If URLs change, first provide the new files, then the links; keep the old ones for a transition period according to
   caching and the deployment process.
6. Check the root favicon / Apple fallback, old links and the already installed app.
7. Remove unused files only after checking links, middleware, caches and legacy clients.
8. Update the brand README and screenshots; record the OS-cache limitations.

Do not rename `android-chrome-*.png` for the sake of one taste if they work correctly. Do not add a service worker and an
install prompt under the guise of a favicon fix. A change of domain, app scope or localization principle is a separate
decision with its own migration.

## 17.1 Task brief template

A neutral brief to give an implementer (human or agent) [A]:

```text
Implement or audit favicons and the web app manifest.

Read the project's brand guide, routing, metadata and deployment instructions first.
Preserve working URL conventions and the installed application's identity.
Prepare separate tab, opaque Apple/app and opaque maskable compositions.
Supply SVG when a vector source exists, ICO frames 16/32/48, PNG 96, Apple 180,
any PNG 192/512 and separate maskable PNG 192/512.
Keep one manifest source and one manifest link per application page.
Verify actual files, maskable safe circle, rendered links, HTTP/CSP and supported devices.
Record the generation command, sources and evidence. State untested environments.
Do not broaden the task into offline support, push notifications or a redesign.
```

Before implementation fill in from the project: the brand, base path/origins, site type and display mode, the source of
the mark, the existing manifest endpoint, the supported browsers. Ask the site owner only for decisions that cannot be
reliably derived from approved materials.

## 17.2 Short implementation report

```text
Changed: [assets and the single metadata/manifest source].
Identity: [preserved ID or explicitly approved migration].
Validated: [file checks, HTTP, masks, browsers/devices and versions].
Not tested: [specific unavailable environments].
Evidence: [contact sheet / screenshots / report path].
```

## 17.3 Maintenance

On a rebrand update all compositions in one task. On a domain move, a basePath change, or a change of auth/i18n
middleware, CSP or CDN, repeat the HTTP/integration checks. On a framework major version change, re-read the metadata
conventions of the installed version. Do not run an external generator on every deploy and do not change icons without a
brand change.
