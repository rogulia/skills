# Layout and build pipeline (§2, §4, §5, §7)

Tags: `[A]` author's recommendation; see `sources.md`.

## 2. File layout `[A]`

```
scripts/og/
  generate-og.ts          # entry point: builds the page list, renders, writes files and the manifest
  template.tsx            # the single template (JSX for satori)
  tokens.ts               # colours, sizes, fonts, safe zone: imported from the project's design tokens
  fonts/                  # .ttf/.otf files the template really uses (in git)
images/og/
  logo.svg                # mark for OG (simplified, legible at 100 px)
  products/<product>.png  # product photo/screenshot, >= 1600 px on the long side
public/images/og/         # OUTPUT of the script; in .gitignore
  index.png               # home page
  default.png             # fallback
  <route>.png             # mirrors the URL: /blog/my-post -> public/images/og/blog/my-post.png
  <locale>/<route>.png    # when the project has localized URLs
<generated dir>/og-manifest.generated.json   # { "<route>": "<contentHash8>" }; in .gitignore
```

The directory names are a convention; use your project's equivalents, keep the structure.

Rules:

- File name = page path without the leading `/`, slug as in the URL, one extension per project. The home page is `index`.
- The output directory is never edited by hand. Anything that must be kept lives in the source directory (`images/og/`).
- Source and output are separate so the output can be ignored by git and rebuilt at any time.
- If a product photo already exists in the site's public images, the template reads it from there; do not keep a copy.
- Per-request generation is forbidden: no `opengraph-image.tsx`-style file convention and no image-generating API
  route. Reasons: resources spent on each scrape, a cold start on the first bot request, and (author's experience) a
  build/dev hang when a WASM renderer was colocated with dynamic route segments in one framework. The script runs as
  a separate Node process, not inside the web framework.
- If a project already keeps covers elsewhere, migrating to the layout above is a separate task needing the team's
  approval; until then keep the existing location and apply the other rules.

## 4. One format per project `[A]`

Default `.png`. If most pages carry a product photo and PNG is steadily above 300 KB, the whole project uses `.jpg`.
Mixing formats inside a project is forbidden: the manifest and tests assume one extension. WebP: see `image-spec.md`.

## 5. Generation: ahead of time, not on request `[A]`

The images are created by a script before any request, so no server resources are spent at runtime.

- **When:** the first step of the build chain, after content compilation (the page list comes from content).
- **Stack (recommended):** `satori` (JSX → SVG) + `@resvg/resvg-js` (SVG → PNG), `sharp` for JPEG and photo resizing.
  Chosen because the template is ordinary JSX over the project's tokens and needs no headless browser. A browser in
  the build costs memory and time, which matters on small build containers. An HTML-screenshot approach
  (for example Playwright) is acceptable only if the renderer cannot do the required layout; record that decision in
  the project.
- **Fonts:** pass fonts to satori as buffers; use TTF/OTF (satori does not read WOFF2 `[2]`, unconfirmed). Use the same
  families as the site, weights 600/700. For Cyrillic and diacritics, check the font file contains the glyphs, or you
  get "tofu" squares.
- **Idempotence and speed:** hash the input (page data + template + tokens + photo hash + script version) →
  `contentHash8`. If the hash matches, do not redraw. Keep the cache directory outside the public directory (for
  example `.cache/og/`). In a container build the cache survives only if the directory is mounted; otherwise a full
  redraw is normal; the target is ≤ 2 minutes for 500 pages.
- **Parallelism:** limited (default 4); memory matters more than speed.
- **Fail-fast:** missing font, missing product photo, empty title, or a title that does not fit at the minimum font size
  → the build fails and names the page. A silent fallback to `default` for a page with its own entity is forbidden.
  `default` is only for pages without an entity of their own (legal, utilities, service pages).
- **Determinism:** the same input must give the same file (no dates or random values on the image). Verify by running
  twice and comparing hashes; if the render turns out non-deterministic, compute `?v=` from the input, not the output.
  (Renderer determinism is unverified, see `sources.md`.)
- **Where the generator runs:** in **every** chain that needs the manifest or the images: `build`, `dev` (one fast cached
  run before the server starts), and a CI step if it imports the manifest. In production the metadata helper throws on
  a missing manifest entry; in development with no manifest it returns `default` and logs a warning, so a fresh clone
  does not break before the first run.

## 7. Page data `[A]`

The data source is the same content that renders the page (frontmatter, JSON, constants). The script reads content
directly and never parses built HTML. Minimal record:

```ts
type OgPage = {
  route: string;          // "/blog/my-post"
  title: string;          // <= 60 characters (ogTitle ?? title)
  kicker?: string;        // category/tag, <= 24 characters
  subtitle?: string;      // <= 90 characters
  productImage?: string;  // relative path inside images/og/products/
  locale?: string;
  alt: string;            // alt text of the image (see metadata-and-delivery.md)
};
```

The page list is built from the same sources as the sitemap: every sitemap entry → exactly one `OgPage`. A page missing
from the list makes test 1 (`verification.md`) fail.
