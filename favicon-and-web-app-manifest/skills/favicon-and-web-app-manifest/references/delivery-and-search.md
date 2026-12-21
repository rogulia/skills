# Delivery, security, caching and favicon in search

Covers sections 12 and 13 of the skill. Tags `[F18]`... refer to `sources.md`; `[A]` = the author's recommendation.

## 12.1 HTTP contract

| Resource | Expected Content-Type |
| --- | --- |
| `.webmanifest` | `application/manifest+json` |
| `.svg` | `image/svg+xml` |
| `.png` | `image/png` |
| `.ico` | `image/vnd.microsoft.icon` or the compatible, widely used `image/x-icon` |

Check GET, the body and decoding, not only HEAD. An SPA-fallback error often looks like `200 text/html`. This skill
prefers direct serving without redirects, authentication, a consent gate or a bot challenge [A]. The path must work when a
deep page of the site is open.

## 12.2 CSP and origin

Fetching the manifest is governed by `manifest-src` (fallback `default-src`); loading its icons by the corresponding
`img-src`. With same-origin assets the existing `'self'` in those directives is usually enough. This is a fragment for
analysing an existing policy, **not a command to replace the whole CSP** or to set `*`. [F23][F3]

Prefer same-origin assets [A]: simpler HTTP, caching, bot access and portability. If a manifest on another origin is
really necessary, check CORS and the credential mode. A manifest that requires credentials needs
`crossorigin="use-credentials"` even when same-origin, but the default here is a public manifest with no dependence on
cookies. [F18]

An SVG is a verified static brand file. Do not insert a user-supplied SVG into the inline DOM unprocessed. Do not connect
external fonts, scripts or third-party tracking URLs for a favicon. Do not weaken the site-wide CSP because of a wrongly
exported image.

## 12.3 Caching and updates

There are independent layers: CDN -> HTTP cache -> browser favicon cache -> OS / installed-app icon cache. Changing a file
does not guarantee an instant update of all layers.

Operational defaults [A]:

- The manifest at a stable URL with revalidation; `Cache-Control: no-cache` means store but revalidate, not "do not
  store".
- Stable favicon URLs: revalidation or a moderate TTL according to the deployment policy.
- `immutable` and a one-year TTL only for content-addressed files that are never overwritten. Update the links, keeping
  the old assets for the transition. [F24]
- Do not add a random query on every request or a timestamp on every build.
- Keep the public URL used for the search favicon especially stable.
- On a rebrand, purge the relevant CDN cache within the permitted deployment process.
- An existing service worker may serve old files; check its cache strategy rather than disabling the worker for all users
  for diagnostics.

Reinstalling the app is a useful control check of the new package, but not proof that updating an already installed app
works. Check both scenarios separately. Do not promise a specific refresh time of the launcher icon on all OSes.

## 13. Favicon in search

According to Google Search Central at the date of checking:

- The favicon is tied to the hostname, not to each subfolder.
- The home page needs an accessible link to the favicon; Googlebot must be able to crawl the home page and
  Googlebot-Image the image.
- The image is square; minimum 8x8, recommendation: **larger than 48x48**.
- The current format list includes ICO/PNG and other raster formats; SVG is not listed. So do not rely on SVG alone: the
  separate 96x96 PNG is linked explicitly.
- The URL must be stable; after a change a recrawl delay of days to weeks is possible.
- Compliance with the rules does not guarantee display. [F25]

Do not present the old "must be a multiple of 48" as a current Google rule. 96 is chosen as a practical size that satisfies
the recommendation, not as the only permitted one. Do not confuse the favicon with the Organization logo in structured
data, a social preview, or an ads logo. `site.webmanifest` by itself does not replace a link discoverable on the home page
for Search.

When the icon is missing, first check the home page, HTTP and crawlability; do not change the URL daily, do not create
dozens of variants and do not claim the problem is necessarily the size. (For Search appearance in general see the
`seo-geo-optimization` skill.)
