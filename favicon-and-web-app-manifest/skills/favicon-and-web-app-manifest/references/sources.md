# Sources and staleness

Primary documents, last checked by the author on 2026-10-05. Explanations, templates, geometric derivations and
recommendations tagged `[A]` in this skill are the author's own synthesis, not a promise that every platform requires the
same files. Re-check support and generators when a source changes materially, when a project has a different device
matrix, and when a discrepancy is found. A newer verification date must mean the sources were actually re-read.

- **F1.** [W3C Web Application Manifest — icon masks and safe zone](https://www.w3.org/TR/appmanifest/#icon-masks): the normative mask model; at the date of checking the document is a Working Draft, so new fields should be checked against implementations.
- **F2.** [web.dev — Adaptive icon support in PWAs with maskable icons](https://web.dev/articles/maskable-icon): the safe circle and practical checking.
- **F3.** [MDN — icons](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/icons): src/sizes/type/purpose, monochrome and image CSP.
- **F4.** [Apple — Configuring Web Applications](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html): archived Apple documentation on Touch Icons; not a source of promises about each new iOS version.
- **F5.** [MDN — prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme): colour scheme and SVG.
- **F6.** [Apple — Creating Pinned Tab Icons](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/pinnedTabs/pinnedTabs.html): archived, specialised Safari mask-icon.
- **F7.** [favicon.io — Favicon Converter](https://favicon.io/favicon-converter/): stated inputs, outputs and conversion method.
- **F8.** [RealFaviconGenerator](https://realfavicongenerator.net/): the service's own documentation of features and the checker.
- **F9.** [sharp — Resizing images](https://sharp.pixelplumbing.com/api-resize/): resize semantics, contain/cover/fill.
- **F10.** [Pillow — ICO file format](https://pillow.readthedocs.io/en/stable/handbook/image-file-formats.html#ico): saving and reading a multi-size ICO.
- **F11.** [MDN — Web application manifest](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest): format, fields and MIME type.
- **F12.** [MDN — id](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/id): computation and stability of identity.
- **F13.** [MDN — start_url](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/start_url): app start.
- **F14.** [MDN — scope](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/scope): the app's URL area.
- **F15.** [MDN — display](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/display): window mode and fallback.
- **F16.** [MDN — background_color](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/background_color): startup background.
- **F17.** [MDN — theme_color](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/theme_color): colour of the environment.
- **F18.** [MDN — Making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable): installation, manifest link and credentials.
- **F19.** [MDN — rel: icon](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel#icon): how icon candidates are chosen.
- **F20.** [Next.js — generateViewport](https://nextjs.org/docs/app/api-reference/functions/generate-viewport): viewport/themeColor.
- **F21.** [Next.js — favicon, icon, apple-icon](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons): file conventions.
- **F22.** [Next.js — manifest.json](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/manifest): manifest conventions.
- **F23.** [MDN — CSP manifest-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/manifest-src): CSP for manifest loading.
- **F24.** [MDN — HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching): revalidation and immutable.
- **F25.** [Google Search Central — favicon in search results](https://developers.google.com/search/docs/appearance/favicon-in-search): hostname, availability, sizes, formats and URL stability; the page was updated 2026-08-28.
- **F26.** [Chrome DevTools — Debug Progressive Web Apps](https://developer.chrome.com/docs/devtools/progressive-web-apps): checking the manifest and icons.
- **F27.** [Maskable.app](https://maskable.app/): a mask preview tool.
