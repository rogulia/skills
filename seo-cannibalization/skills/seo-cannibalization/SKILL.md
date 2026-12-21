---
name: seo-cannibalization
description: A working method for preventing and fixing SEO keyword cannibalization on any site. Use when two or more pages seem to compete for the same query, when a blog post outranks a service, product or landing page, when rankings flip between URLs, when planning new articles or pages on a topic a commercial page already covers, when deciding between differentiating, merging or redirecting overlapping pages, or when someone proposes rel=canonical to fix competing pages. Covers one-intent-one-URL ownership, commercial vs informational intent, evidence from query-to-page data, consolidation with redirects, and the limits of canonical.
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: "author-method"
---

# SEO cannibalization: one intent, one primary URL

**Basis.** This is the author's working method, not an official standard and not a consensus of all SEOs. Rules
tagged `[G]` are backed by Google Search documentation (URL given). Rules tagged `[A]` are the author's own
recommendation: the reasoning is stated and, where reasonable practitioners differ, that is stated too. Where the
site team has a recorded decision that contradicts a rule, the team's decision wins; record the deviation.

**The one sentence.** A blog post and a commercial page that both touch a topic is not a problem. The problem
starts when two pages on the site answer the **same search intent**, so the search engine has no clear primary.

## Where the details live

| Topic | File |
|---|---|
| How to confirm real cannibalization from data; false positives | [references/diagnosis.md](references/diagnosis.md) |
| Fix options, decision table, canonical limits, redirects | [references/fixes.md](references/fixes.md) |
| Gate before creating content; target vs supporting pages; linking | [references/new-content-gate.md](references/new-content-gate.md) |

## Rules

**R1. One query cluster, one priority page. `[A]`**
For every important query cluster, pick one priority landing page. Everything else touching the topic must serve
a different intent, not a weaker copy of the same one. Reason: with two near-equal answers, the engine alternates
or splits signals; a single clear owner is easier for both the engine and the reader. Practitioners differ:
some deliberately occupy several results for a query with several pages. This skill assumes the goal is a clear
owner for commercial queries.

**R2. Commercial intent belongs to the commercial page. `[A]`**
Queries such as "order", "price", "service", "company", "specialist", "repair X", "buy X" belong to the
service/product/landing page. A blog post is not the primary URL for them.

**R3. An article may cover a commercial topic; it must not be a second sales page. `[A]`**
Do not refuse a topic just because it contains commercial keywords. Refuse duplication of the landing page. A
supporting article answers a different, informational intent: explain the topic, compare options, walk through
the process, break down cost drivers, list common mistakes, help the reader choose.

**R4. Informational pages link to the commercial page. `[A]` + `[G]`**
From an informational article, link contextually to the relevant commercial page with descriptive anchor text.
It gives the reader the next step and gives the engine a structural signal about which page matters for the
topic. Google documents that every page you care about should be linked from at least one other page, and that
good anchor text is descriptive, reasonably concise and relevant to the page it is on, and that links must be
`<a>` elements with an `href`: https://developers.google.com/search/docs/crawling-indexing/links-crawlable

**R5. Diagnose intent before touching anything. `[A]`**
Keyword overlap alone proves nothing. Confirm that the pages really compete: look at the live results for the
cluster and at your own query-to-page data (see diagnosis reference). No evidence of a conflict, no fix.

**R6. Fix by case. `[A]`**
- Different intents: make the difference sharper (content, title, H1, structure, internal links). Do not merge.
- Same intent: consolidate onto the page that should be primary and redirect the other. A permanent redirect
  tells Google the redirected URL is the worse version of the target and fits getting rid of existing duplicate
  pages `[G]` https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

**R7. `rel="canonical"` is not a cannibalization fix. `[G]` + `[A]`**
Google documents canonicalization methods (redirects, `rel="canonical"`, sitemap inclusion) as signals of
different strength for choosing a canonical among duplicate or very similar pages, and none is required `[G]`
(same URL as R6). It is not a way to assign a keyword to a URL. Using it between two genuinely different pages
hides the conflict instead of resolving it, and the engine may ignore it. The last two sentences are the
author's reading of that documentation `[A]`.

**R8. Prevent, don't just cure. `[A]`**
Before creating a page or article, run the gate in [references/new-content-gate.md](references/new-content-gate.md):
does its primary intent already belong to an existing page or a planned one?

**R9. Target pages own phrases; supporting pages feed them. `[A]`**
Landings, comparison pages, FAQ and the blog support the target pages (home, product, pricing, category,
service) and do not own a phrase. If a supporting page outranks the target for a phrase, strengthen the target
(content, title/H1, inward links from supporting pages) rather than promoting the supporting page. This is a
site-architecture preference; a site whose business is the content itself (a publisher) would invert it.

## Quick procedure

1. Name the query cluster and its intent (commercial / informational / navigational).
2. Choose the one priority URL. If none fits, that is a missing page, not a cannibalization.
3. List every other URL that gets impressions for the cluster; classify each as same intent or different.
4. Same intent: consolidate + redirect. Different intent: sharpen and link inward.
5. Re-check the query-to-page data after the search engine has recrawled (weeks, not days).

## What this skill does not do

It does not pick keywords, estimate volume, write the content, or audit technical SEO in general. For the wider
SEO/GEO ruleset see the sibling skill `seo-geo-optimization`; for link direction and orphan checks see
`internal-linking`; for answering one question across the site see `faq-knowledge-base`.
