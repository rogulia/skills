# SEO packaging, canonicals and verification

## Derived per question, automatically `[A]`

Because each question is its own page, each gets the full on-page treatment, derived from the single source entry
so it is never forgotten:

- **Title**: the question (or the SEO-title override) plus the brand.
- **Meta description**: generated from the answer: markup stripped, trimmed to a clean length that ends on a complete
  sentence, not mid-word.
- **Canonical URL**: the main answer page points to itself; the FAQ index and other distinct pages also point to
  themselves.
- **Social preview**: title, description and share image.
- **Sitemap**: include the canonical, indexable question URLs to help discovery.
- **Structured data**: optional (see below).

Adding a question is all it takes: no per-question SEO chore, no page that shipped without a canonical or a
description.

## Canonicals are hints `[S]`

Google documents canonicalization methods as signals, not directives: a redirect and `rel="canonical"` are strong
signals, sitemap inclusion is a weak one; combining methods strengthens the preference
([Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)).
Therefore:

- Canonical is not a guarantee of indexing, and meaningful content differences must support the intended
  separation between pages.
- Do not point the canonical of a whole landing page to an FAQ because it embeds that question. Canonical applies to
  the page, not an individual block.
- Do not use `noindex` or robots.txt to force an engine to index the desired answer page.
- Keep internal links, canonicals, sitemap entries and language alternates consistent with the intended URLs.

## Structured data: what is and is not supported `[S]`

- Google states the FAQ rich result feature no longer appears in Google Search (starting May 7, 2026) and later removed
  its documentation ([Search updates](https://developers.google.com/search/updates), entries of May 8 and June 15,
  2026). Do not build an FAQ, or promise stakeholders, "FAQ rich results" in Google.
- Older guides recommending `FAQPage` markup for rich results are outdated for Google. Other consumers of
  structured data may still read it; this skill does not claim any benefit for them.
- If you still emit markup, `[A]`: it must describe content actually visible on that page; a short-answer surface must
  not publish the hidden full article in its markup; choose types that fit the content; markup does not guarantee
  indexing or any enhanced result. Safe default: omit it.

## When a search engine picks a different canonical `[A]`

Inspect both the main answer page and all repeated blocks, especially related questions. Check the returned and
rendered HTML, status codes, canonical tags, indexability, internal links and the sitemap. Fix the content overlap or
conflicting signals before requesting another crawl. Assess the result after a fresh crawl. Never promise that a
canonical tag or a content-length target will force a particular selection.
