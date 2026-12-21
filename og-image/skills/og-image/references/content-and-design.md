# Content and design of the image (§6.1–§6.3)

All of this is `[A]` (the author's method) except where tagged. Platform cropping behaviour is `[2]`.

## 6.1 Mandatory elements (every image)

1. **Logo** (mark, or mark + wordmark; the simplified version from the OG source directory), height ≥ 56 px.
2. **Site address**: the domain without `https://` and `www` (for example `example.com`), size ≥ 28 px.
3. **Title**: one message, 4–8 words (hard limit 10), ≤ 60 characters in the data, ≤ 3 lines in the frame; written by
   the rules in `marketing.md`, not copied from `<title>`.

Logo and domain sit in a bottom "brand strip" at **fixed positions** (logo left, domain right): the same place on all of
a project's images is the main mechanism of recognition in a feed.

Why the domain: Facebook and LinkedIn show the domain under the card and Telegram shows the site name `[2]`, but when a
link is reposted as a screenshot, retold by someone else or sent in a messenger without a caption, the domain on the
image is the only pointer to the source.

## 6.2 Optional elements, by page type

| Page type | Left/main part | Right part | Extra |
|---|---|---|---|
| About a product (case, product page, product landing) | Title + one promise line | **Real photo/screenshot of the product** in a frame, large (≥ 45% of the width) | Category tag badge |
| Article, service, FAQ, other text | Title large, up to 3 lines | Nothing, or a simple graphic motif from the tokens | Topic tag, author name (article) |
| Home, section, `default` | Name + brand slogan | Brand motif | — |

Rules for a product:

- Only real material: an interface screenshot, a device photo, packaging. Stock images and AI pictures posing as the
  product are forbidden (they deceive expectations and hurt trust).
- Crop the screenshot to the meaningful fragment, not the whole page: small UI is unreadable in a 300 px preview.
- The photo is inside the safe zone, with corner radii from the project's scale (see `visual-consistency`), a soft
  shadow, and no "glass" effects the renderer cannot draw.

## 6.3 Composition and safe zone

- Canvas 1200×630. **Safe zone:** an inner rectangle with 60 px at the sides and 48 px top and bottom; all text and the
  logo inside it. Platforms crop edges and round corners (Telegram, Slack, LinkedIn mobile).
- Hierarchy: title → product/visual → brand. At most one accent colour.
- Contrast with the feed (see `marketing.md`, principle 3): a saturated or dark background colour from the tokens, not
  white or light grey, otherwise the card merges with a light feed; large type, one main visual object, free space around it.
- Title: 64–80 px, weight 700, line height 1.1–1.15, left-aligned. Subline: 32–36 px. The minimum size of any text on
  the image is **28 px** (shown at 300 px width that is about 7 px, the limit of legibility).
- Text/background contrast ≥ **4.5:1** (WCAG AA), from the project's tokens; a light and a dark background variant are
  allowed if both are defined as tokens. No text over a photo without a solid backing.
- Word count: title 4–8 words (limit 10), ≤ 20 words on the whole image. An OG image is not a page, it is a hook.
- The image title differs from `<title>`: the platform already shows `og:title` under the image (for SEO), so the image
  carries a separate wording. A data field `ogTitle` (≤ 60 characters) is **required** for pages with their own content;
  if it is missing, `title` is used and the script warns that the hook is not written. If it does not fit, the build
  fails (see `layout-and-pipeline.md`); it never truncates with "…".
- Typography of the image text follows the project's typography rules: non-breaking spaces, correct dashes and quotes.
- The image language is the page language. Localized pages get their own images (`layout-and-pipeline.md`).
