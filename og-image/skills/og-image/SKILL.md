---
name: og-image
description: How to create, wire up, serve and verify social preview images (og:image and twitter:image) for a website. Use when adding or fixing link previews for Facebook, LinkedIn, X, Telegram, WhatsApp, Slack or Discord; when generating Open Graph images at build time instead of per request; when designing an OG template (size 1200x630, safe zone, logo, domain, title, contrast, text size); when writing the headline of a preview image; when choosing PNG vs JPEG vs WebP for og:image; when adding og:image width, height, type, alt, twitter:card summary_large_image; when a preview shows the wrong, old or no image; or when auditing a site's OG images.
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: mixed
---

# OG image

A method for social preview images (`og:image`, `twitter:image`): where the files live, how they are generated, what
is drawn on them, how they are wired into metadata and how they are verified.

**Basis.** Mixed. A few platform facts are confirmed by primary documentation, most size and weight figures come only
from secondary sources, and the design and pipeline rules are the author's own method. Every fact carries a tag
(see `references/sources.md`):

- `[V]` confirmed by a primary source (vendor documentation) when the skill was last checked, 2026-11-06.
- `[2]` secondary sources only (blogs, checkers). Do not treat as a platform norm.
- `[A]` the author's own recommendation. Not an official standard; reasonable practitioners differ, and a team's
  recorded decision overrides it.

The words "required" below mean "required by this method", not "required by the platforms", unless tagged `[V]`.

**Core rule `[A]`.** One 1200×630 image per indexable page, drawn by a script from one shared template **ahead of
time, at build**, not per request. At runtime it is an ordinary static file.

## Where the rest lives

| § | Topic | File |
|---|---|---|
| 2, 4, 5, 7 | File layout, one format per project, build-time generation, page data record | [references/layout-and-pipeline.md](references/layout-and-pipeline.md) |
| 3, 4 | Size, format, weight, colour, URL accessibility, the WebP question | [references/image-spec.md](references/image-spec.md) |
| 6.1–6.3 | Mandatory elements, product photo vs text, composition, safe zone, text limits | [references/content-and-design.md](references/content-and-design.md) |
| 6.4–6.6 | Marketing principles, approach per page type, measurement | [references/marketing.md](references/marketing.md) |
| 8, 9 | Metadata output, hash URL, serving, caching, bot access | [references/metadata-and-delivery.md](references/metadata-and-delivery.md) |
| 10, 11, 13 | Automated tests, manual validators, diagnostics, new-project checklist | [references/verification.md](references/verification.md) |
| 12 | Sources, confidence levels, what was not verified | [references/sources.md](references/sources.md) |

## 1. What the result looks like `[A]`

1. Every public indexable page has its own `og:image` (pages without an entity of their own share one `default`).
2. Images live in one directory that mirrors page URLs, in one format per project.
3. One script generates them from one template. Hand-made Figma/Canva images are allowed only as the source of a
   "product photo", not as the finished OG image.
4. One metadata helper emits the tags; pages never write `og:image` by hand.
5. CI checks sizes, weight and presence for every page.

## 2. Hard rules

- **Size** 1200×630 (1.91:1). The same file serves `og:image` and `twitter:image` `[2]` for the size; `[A]` for using one file.
- **Format** PNG by default, JPEG when the frame is a large product photo and PNG exceeds the weight limit. One
  extension per project. No WebP for `og:image`/`twitter:image` unless the checks in
  `references/image-spec.md` pass on the real domain.
- **Weight** target ≤ 300 KB, hard CI limit ≤ 600 KB `[A]` (the 300 KB figure is `[2]`, old and unconfirmed).
- **Opaque sRGB.** Remove the alpha channel from the final image.
- **Generation** ahead of time, deterministic, fail-fast. No per-request image routes (`opengraph-image.*` file
  convention, `/api/og`-style endpoints): they cost resources on every scrape, give a bot a cold start, and tie the
  image to a route segment `[A]`.
- **Mandatory on every image:** logo (height ≥ 56 px), site domain (≥ 28 px), one-message title (4–8 words, hard limit
  10, ≤ 60 characters in the data, ≤ 3 lines). Logo bottom-left, domain bottom-right, same place on every image of
  the project `[A]`.
- **Safe zone:** 60 px at the sides, 48 px top and bottom. All text and the logo inside it.
- **Text:** minimum 28 px for any text, title 64–80 px weight 700, contrast ≥ 4.5:1, no text on a photo without a
  solid backing, ≤ 20 words in total.
- **Product images are real:** screenshot, device photo, packaging. No stock images or AI pictures passed off as the
  product.
- **Title is not the `<title>`.** Write a separate image headline (`ogTitle`, ≤ 60 characters) per page. If it does
  not fit, the build fails; never truncate with an ellipsis.
- **Metadata:** absolute `https` URL, `?v=<contentHash8>` cache-buster from a build manifest, explicit
  `og:image:width`, `og:image:height`, `og:image:type`, `og:image:alt`, `twitter:card=summary_large_image`.
- **No redirects, no auth, not blocked** by `robots.txt` or a bot-blocking WAF for the social scrapers.

## 3. Pipeline in one paragraph `[A]`

Run the generator at build (before the framework build, after any content compilation, because the page list comes
from content). Recommended stack: `satori` (JSX → SVG) + `@resvg/resvg-js` (SVG → PNG), `sharp` for JPEG and photo
resize, run as a separate Node process, not inside the web framework. Reason: the template is plain JSX over the
project's design tokens and no headless browser is needed (a browser in the build costs memory and time; relevant on
small build containers). The principles (pre-render, one template, fixed positions, hash URL) are stack-neutral; a
Playwright screenshot of HTML is a valid alternative if the chosen renderer cannot do the layout. Hash the input
(page data + template + tokens + photo hash + script version) to skip unchanged files, limit parallelism (default 4),
and fail the build on a missing font or photo, an empty title, or a title that does not fit at the minimum size. Never
silently fall back to `default` for a page that has its own entity. Details in `references/layout-and-pipeline.md`.

## 4. Marketing in one paragraph `[A]`

An OG image is an ad creative in a feed, not a screenshot of the site. Formula: attention → concrete value → reason to
click; the decision takes 1–2 seconds. Result instead of product, one message, contrast with the feed, proof instead
of promise (only verified numbers), an information gap the page genuinely answers in the first screen (clickbait
without an answer is forbidden), no drawn buttons, statements only about what exists today. Approach differs per page
type. See `references/marketing.md`.

## 5. Verify

Four automated checks (every sitemap page has a file and manifest entry; all files 1200×630, one extension, ≤ 600 KB;
exactly one absolute `og:image` and `twitter:image` per built page; width/height/alt non-empty) plus a manual routine
(thumbnail readability at 300×157 and 100 px height, platform validators on the real domain, `curl -sI` with a
scraper user agent). Do not test script bookkeeping or compare against reference image snapshots. See
`references/verification.md`.

## 6. Related skills

- `visual-consistency`: scales for radius, shadow and colour the template should take from the project's tokens.
- `seo-geo-optimization`: robots, duplicate-URL and indexing context for the pages the images belong to.
- `testing-and-ci`: how to decide which checks are worth adding.
- `mobile-layout`, `forms`, `seo-cannibalization`, `faq-knowledge-base`, `internal-linking`, `code-review`,
  `favicon-and-web-app-manifest`: unrelated to this skill's rules; use them for their own topics.
