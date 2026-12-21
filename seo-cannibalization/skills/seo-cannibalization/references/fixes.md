# Fixing cannibalization

## Decision table

| Verdict | Fix | Basis |
|---|---|---|
| Different intents, pages blur together | Sharpen the difference: content, title, H1, structure; add contextual links between them (article to commercial page) | `[A]` |
| Same intent, one page should be primary | Consolidate the useful content into the primary page; permanently redirect the other URL to it | `[A]`; redirect behaviour `[G]` |
| Same intent, both pages must stay for non-search reasons | Differentiate by intent anyway (e.g. one becomes a comparison or guide); link the weaker page to the primary; do not rely on canonical | `[A]` |
| Wrong page ranks for a commercial query | Strengthen the commercial page (content, title/H1, inward links from supporting pages); keep the article informational | `[A]` |
| No evidence of a conflict | Do nothing | `[A]` |

## Consolidation

- Move what is valuable (facts, sections, answers) into the primary page first, then redirect.
- Use a permanent redirect. Google: permanent redirects tell it that the redirected URL is a worse version of the
  target; use this method to get rid of existing duplicate pages `[G]`:
  https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Redirect to the single most relevant page, not to the home page.
- Update internal links to point to the new URL directly; update sitemaps.
- Do not merge articles that rank for different informational queries just because they are on the same broad
  topic. Merging removes ranking pages; it is for same-intent duplicates only. `[A]`

## Canonical is not the tool

- Google lists redirects, `rel="canonical"` and sitemap inclusion as methods of different strength for
  indicating a preferred URL among duplicate or very similar pages, and states none of them is required `[G]`
  (URL above).
- The documentation is about choosing which duplicate URL to index. It does not describe canonical as a way to
  declare which URL owns a keyword. Pointing canonical from a genuinely different page to another one asks the
  engine to treat them as the same page, which they are not; the engine may disregard it. `[A]` (author's
  reading of the documentation)
- Use canonical for true duplicates (tracking parameters, print versions, syndicated copies). Use intent
  separation or consolidation for competing pages.

## After the fix

- Wait for recrawl; compare the same query cluster's page-by-query data before and after.
- If both URLs still split impressions, the intents were not separated enough; revisit [diagnosis.md](diagnosis.md).
