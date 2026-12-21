---
name: internal-linking
description: "An author's method for the direction of internal links on a site that mixes conversion pages with search and marketing pages. Use when planning, adding or auditing internal links, site architecture, navigation, header and footer contents, related-content blocks, FAQ or blog linking, hub and cluster structure, or when a landing page is an orphan with no inbound links. Decides which pages may link to which: supporting pages (landings, FAQ, blog, comparisons, glossary, use-cases) link inward to target pages (sign-up, pricing, product, checkout), target pages do not link back out, and sitewide navigation is never used to boost a page."
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: "author-method"
---

# Internal linking: direction of link flow

Rules for **which pages may link to which**. The mechanics (framework, CMS, routing) vary per site; the direction of flow does not.

**Basis, read this first.** This is the **author's own method**, not an official search-engine requirement and not
consensus. It cites no external source. Every rule is tagged `[A]` (author's recommendation). The reasons are business
reasoning (where visitors and link emphasis should go), not documented engine behaviour. Where practitioners differ,
the difference is stated in `references/direction-rules.md` §1.4. A team's recorded decision overrides a rule here;
record the deviation and the reason.

**The one sentence.** `[A]` Links flow inward, from supporting pages to target pages, never the reverse. A site can have
many landing pages for search, but each exists to push visitors toward the pages where the commercial action happens.
The target pages do not push back out to them.

## Where the rest lives

| § | Topic | File |
|---|---|---|
| 1 | Page classes, the direction rule, what targets must not do, what supporting pages do, reasons, where practitioners differ | [references/direction-rules.md](references/direction-rules.md) |
| 2 | Navigation chrome (header, footer), orphan pages, link styling | [references/navigation-and-orphans.md](references/navigation-and-orphans.md) |
| 3 | Audit procedure, finding format, checklist | [references/audit.md](references/audit.md) |

## Rules at rule level

### 1. Classify every public page `[A]`
- **Target page:** where the commercial action is expected (sign-up, purchase, pricing, the product itself, the
  API or integration entry, the dashboard, checkout). It is the destination and the primary home of the topics it owns.
- **Supporting page:** exists to attract, explain or reassure (SEO landing pages, FAQ, blog, comparisons, glossary or
  help pages, use-case pages, localized keyword pages). Its job is to catch intent and funnel it inward.
- The team names which exact URLs are targets and what the navigation contains. This skill governs only the direction.

### 2. The direction rule `[A]`
- A supporting page links **inward** to target pages and **sideways** to sibling supporting pages (topic clustering).
- A target page does **not** link out to supporting pages: no inline-prose link, no "see also" or "related resources"
  block, no CTA that lands on a supporting page.
- Target pages may link to other target pages (product, then pricing, then sign-up). That moves the visitor forward.
- On a target page, the keyword phrase that a landing page is built around is **plain text**, not a link back to
  that landing. The target page is already the primary home of the phrase.

### 3. Supporting pages `[A]`
- The main CTA of a supporting page is a conversion step (sign up, see pricing, start), never another landing.
- Free tools and free tiers may appear in the body, but the prominent call to action still points at the target.
- FAQ answers link inward to product pages and sideways to sibling questions. Product pages do not link back to the
  FAQ. (For FAQ page structure see the `faq-knowledge-base` skill.)

### 4. Navigation is for users, not a link-emphasis lever `[A]`
- Header and primary nav list what a visitor wants from any page: product, pricing, docs or API, sign-in, core hubs.
- The footer holds only links a visitor genuinely wants from any page: product navigation, a developer entry, legally
  required pages.
- Never add marketing or SEO landing pages to sitewide chrome to boost them.
- Test for a nav or footer slot: does a visitor, from any page, actually want to go here to get their job done? If
  the honest answer is "no, but it would help the page rank", it does not belong there.

### 5. Orphan pages are a merit question `[A]`
- Never fix an orphan by adding it to the header or footer.
- Ask first: does the page deserve its own URL (real, distinct demand)? If not, merge or remove it.
- If it does, let it earn contextual links from relevant blog posts, use-case pages or sibling landings.
- Two pages competing for one intent are a different problem; see the `seo-cannibalization` skill.

### 6. Link styling `[A]`
- Inline body links use the site's standard link treatment with a visible underline for accessibility.
- Do not dress an internal link as a glossary tooltip (dotted underline); it obscures that it is a link and where it goes.
- Standalone CTA and nav links keep their own button or nav styling.

### 7. Verify direction `[A]`
- Crawl the site and check weak inbound support for target pages, orphans (diff against the sitemap) and broken links
  with their referrers. Run it before and after any change to navigation, hubs or a page cluster.
- Fix a weak target page with contextual links from supporting pages, never with a nav or footer slot. Procedure in
  [references/audit.md](references/audit.md).

## Quick self-check before finishing a change

- Does any target page now link to a landing, FAQ or blog page? Remove it.
- Does every new supporting page link inward to at least one relevant target and sideways to siblings?
- Did a sitewide nav or footer change add a page only to help it rank? Revert it.
- Is every new landing reachable through contextual links from other pages, not only from the sitemap?
- Is the primary CTA of each supporting page a conversion step?

Related skills: `seo-cannibalization`, `faq-knowledge-base`, `seo-geo-optimization`.
