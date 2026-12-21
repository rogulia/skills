# Sources and confidence levels (§12)

Last checked: 2026-11-06. Re-check once a year or on preview complaints; verify sizes and limits against the platforms'
primary pages. When a validator shows something different, the actual preview in the validator wins.

## Tags

- `[V]` confirmed by a primary source.
- `[2]` secondary sources only (blogs, checkers). Not a platform norm.
- `[A]` the author's own recommendation or observation.

## Confirmed by a primary source `[V]`

- Next.js documentation (`opengraph-image`, `twitter-image`): supported formats `.jpg/.jpeg/.png/.gif`; `twitter-image` limit
  5 MB and `opengraph-image` limit 8 MB; generated images are statically optimized at build by default; width/height/type/alt tags.
  https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image
- Meta WhatsApp Link Previews: width ≥ 300 px, aspect ratio no more than 4:1, otherwise a small preview.
  https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/

## Secondary sources only `[2]`

Do not treat as platform norms:

- 1200×630 as a common size; 1200×627 on LinkedIn; a 600×315 minimum for a large Facebook card.
- X: `summary_large_image`, 5 MB, minimum 300×157 (X's primary page could not be checked).
- A ~300 KB limit on WhatsApp; Discord ~300 KB, soft. Outdated data, kept as a precaution.
- LinkedIn Post Inspector refreshes the preview only for new posts (published ones are not changed).
- 80% central safe zone, contrast 4.5:1, shrink test.
- Facebook shows the image at the first share only with explicit `og:image:width/height` (Facebook documentation did not open).
- Satori reads TTF/OTF/WOFF but not WOFF2; resvg writes PNG with an alpha channel; render determinism (from memory, not
  verified on a project).

## Author's method `[A]`

- The marketing principles (`marketing.md`) are a set of the author's rules and common practice; their effect on CTR has
  not been measured on any project and is to be tested with the measurement section.
- The pipeline (satori + resvg, static files, no on-request routes), the layout, the fixed brand positions, the weight
  limits, one format per project, the hash URL, and the fail-fast rules are the author's stack and taste. The principles
  are stack-neutral; the specific tools are one recommended way.
- The WebP-on-Reddit observation is a single test by the author.

## Not verified

Facebook documentation pages (the request did not open), Telegram (no official specification), exact cropping thresholds in apps.
