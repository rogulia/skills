---
name: faq-knowledge-base
description: Method for building, auditing or restructuring an FAQ, help center or knowledge base as an organic-search asset. Use when creating FAQ pages, deciding whether each question gets its own URL, choosing slugs and ids, writing full versus short answers, embedding FAQ accordions on product or landing pages, avoiding duplicate answer content across pages, setting canonicals and metadata for question pages, deciding whether to use FAQPage structured data, adding, renaming, merging or retiring questions, or measuring which questions matter.
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: "mixed"
---

# FAQ & knowledge base

How to build an FAQ so that each question can be found, linked to, ranked and maintained on its own.

**Basis.** Mixed. Rules tagged `[A]` are the **author's own method and recommendation**, not an official standard and
not industry consensus; reasonable practitioners also run one-page FAQs. Rules tagged `[S]` cite an official source
(only Google Search Central pages the author opened; see "Sources" below). Untagged rules are plain consequences of the
tagged ones. A team's recorded decision overrides a rule here; record the deviation and its reason.

## Index

| Topic | File |
|---|---|
| Permanent URL, slug, internal id, redirects, unknown addresses | [references/urls-and-ids.md](references/urls-and-ids.md) |
| Which questions to write, categories, how to write the full answer | [references/questions-and-answers.md](references/questions-and-answers.md) |
| Index and detail surfaces, short vs full answers, accordions, related questions | [references/surfaces-and-short-answers.md](references/surfaces-and-short-answers.md) |
| Titles, meta, canonicals, structured data, sitemap, verification | [references/seo-packaging.md](references/seo-packaging.md) |
| Popularity counting, featured and related questions | [references/popularity-and-curation.md](references/popularity-and-curation.md) |
| Add / change / retire checklist | [references/checklist.md](references/checklist.md) |

## Core rules

1. **One question = one page = one permanent URL.** `[A]` Search engines rank pages, not paragraphs. A question
   buried as one of forty accordion items on a single page cannot have its own title, snippet, link target or metrics.
   A page must justify its own URL with real depth; a one-line answer does not. If the FAQ is small and answers are
   one-liners, a single page is the reasonable choice. Do not split for the sake of splitting.
2. **The slug is immutable once shipped.** `[A]` Renaming it breaks inbound links, discards earned signals and resets
   any per-URL counters. Wording tweak: edit the question text, keep the slug. Fundamentally different question: new
   entry, new slug, redirect from the old URL.
3. **Keep a separate internal id** `[A]` that other parts of the site use to point at a question (featured, related).
   Never renumber it and never reuse a retired id.
4. **Only curated questions produce a page.** A mistyped or invented address returns a clean 404, never an
   auto-generated empty page.
5. **Write real questions** from support and sales conversations, objections, verified search demand and
   definitional/brand queries. Do not invent questions nobody asks. Group them by the reader's intent in a small,
   stable category set. See [questions-and-answers](references/questions-and-answers.md).
6. **The main page holds the complete answer.** First sentence is the direct answer; then conditions, steps,
   examples, limits, next actions. Depth comes from useful detail, not padding; there is no word count target.
7. **Every other surface shows a separately written short answer plus an ordinary `<a href>` to the main page**
   `[A]`. Never reuse the full article as an accordion body, never embed other questions' full answers as "related",
   never truncate mechanically. Short answers on product and conversion pages link to the full answer too.
8. **One source of truth, two answer fields.** Each entry has `id`, `slug`, `question`, `category`, `fullAnswer`,
   `shortAnswer`. Index, detail pages, sitemap, metadata and structured data derive from it; no hand-maintained
   second list. Update both answers when facts change.
9. **Do not hide content for users and show it to crawlers, or the reverse.** Collapsed content is still content; an
   accordion is not a duplication strategy. Render the short version from the start in HTML on secondary surfaces.
10. **Self-referencing canonicals; verify, don't promise.** The main answer page, the FAQ index and other distinct
    pages each canonicalize to themselves. Canonical is a hint, not a command `[S]`. Never canonicalize a whole
    landing page to an FAQ because it embeds one question; never use `noindex` or robots.txt to push a preferred
    answer page.
11. **Structured data is optional and not the reason to build an FAQ.** Google's changelog states the FAQ rich result
    feature no longer appears in Google Search (since May 7, 2026) `[S]`. If you add markup, it must describe content
    visible on that page and must not include hidden full answers. See [seo-packaging](references/seo-packaging.md).
12. **Measure and prune.** `[A]` Count opens per question, show a number only past a threshold, and use the data to
    decide what to feature, rewrite or retire. Retired URLs redirect; they never start 404ing silently.

## Anti-patterns

- One long FAQ page with anchors as the only addresses, when questions have separate search intent.
- Renaming slugs to "clean up" wording.
- Same full answer pasted into the index, a product page and a related block (near-duplicate pages compete and a
  search engine may pick a different canonical than intended).
- Link nested inside the accordion button, or a link click intercepted to toggle the accordion.
- Technical details that an adversary could exploit (detection thresholds, rule internals) in a public answer: describe
  the outcome and what the result means, not the mechanism.
- Padding a thin answer with product cards, shared navigation and repeated related answers to make it look long.

## Sources

- Google Search Central, [Consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls):
  canonicalization methods are signals, not directives; redirects and `rel="canonical"` are strong signals, sitemap
  inclusion is a weak one. Opened 2026-12-21.
- Google Search Central, [Search updates](https://developers.google.com/search/updates): entries "Deprecating the FAQ
  rich result feature" (May 8, 2026: no longer appears in Google Search starting May 7, 2026) and "Removing
  documentation for the FAQ rich result feature" (June 15, 2026). Opened 2026-12-21. The former FAQPage
  documentation page is no longer maintained, so older guides describing FAQ rich results are outdated.
- Everything else in this skill is the author's method (`[A]`).
