# Verification, diagnostics and checklist (§10, §11, §13)

`[A]` unless tagged. Principle: every check must mean "stop and investigate", so there are few tests.

## 10. Verification

**Automated, in CI or locally after generation:**

1. Every sitemap entry has a file in the OG directory and a manifest entry.
2. All files are 1200×630, one extension, weight ≤ 600 KB (warning above 300 KB).
3. In the built HTML of every page there is exactly one `og:image` and one `twitter:image`, the URL is absolute, `https`,
   and the file exists.
4. `og:image:width`, `og:image:height` and `og:image:alt` are set and non-empty.

**Manual, once per project and after a template change:**

1. Open samples (home, article, product, service, the longest title, Cyrillic/diacritics) at 300×157 and at 100 px height.
2. After deploying to the real domain, check in the validators: Facebook Sharing Debugger, LinkedIn Post Inspector, X
   (cards are checked by publishing a test draft), opengraph.xyz, and send the link to yourself in Telegram and WhatsApp.
3. `curl -sI -A "facebookexternalhit/1.1" <og:image url>` → 200, correct `Content-Type`, no redirects (this checks the WAF).

**Do not test:** script bookkeeping (version, report hash) or comparison with a reference image snapshot. The template
legitimately changes and the snapshot goes red each time to no use.

## 11. Diagnostics

| Symptom | Likely cause | What to do |
|---|---|---|
| Preview is a small square on the left | size < 600×315, no `twitter:card=summary_large_image`, width < 300 (WhatsApp `[V]`) | check sizes and tags |
| No preview in WhatsApp/Telegram | weight, redirect, WAF blocks the bot, relative URL | `curl -A` as the bot, weight ≤ 300 KB |
| Old image after an edit | platform cache | the URL already changes via `?v=`; re-scrape in the debugger/inspector. On LinkedIn and for already published posts the preview stays old; this is expected `[2]` |
| Squares instead of letters | the font lacks glyphs | pick another font or a subset |
| Build runs out of memory | parallelism, huge photos | lower parallelism, shrink sources to ≤ 2000 px |
| Text does not fit | long title | shorten through `ogTitle`; do not drop the size below 28 px |

## 13. New-project checklist

- [ ] `.gitignore` has only the OG output directory and the manifest; the generator scripts and OG sources are in git.
- [ ] The generator is part of `build`, `dev` and every CI chain that imports the manifest.
- [ ] Every content page has an `ogTitle` following `marketing.md` (a result, a proof, or a question the page answers).
- [ ] A long cache for the OG directory is set in the header configuration.
- [ ] Fonts with the needed glyphs are in the repository.
- [ ] The OG logo is legible at 56 px height.
- [ ] Template: logo + domain + title, fixed positions, safe zone, contrast ≥ 4.5:1.
- [ ] A product template (with a photo) and a text template, both on the project's tokens.
- [ ] Script runs before the build, fail-fast, hash cache, limited parallelism.
- [ ] Metadata helper with `?v=`, size, type, alt, `twitter:card`.
- [ ] The four automated tests above.
- [ ] Manual validator check after the first deploy.
- [ ] The project's own documentation records the format, location and generation command.
