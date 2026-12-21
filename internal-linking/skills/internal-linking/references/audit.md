# Auditing link direction (§3)

The procedure is the author's method `[A]`. It uses any crawler that can export a page-to-page link graph; no
specific tool is required. Link-graph "weights" from such a tool are a model of your own site's links, not a
prediction of search ranking.

## 3.1 Inputs

- The list of target pages and supporting pages, as classified by the team (see `../SKILL.md` §1).
- The sitemap, for the orphan diff.
- A crawl of the live or staging site that records, for each page, the pages it links to, with the link's location
  (body, header, footer) where the tool allows.

## 3.2 Checks

1. **Direction violations.** List every link whose source is a target page and whose destination is a supporting
   page. Each is a finding unless the team has a recorded, named exception.
2. **Weak inbound support for targets.** Rank target pages by number of contextual inbound links from supporting
   pages. A target with few or none is a finding. Fix with contextual links from relevant supporting pages, never with
   a nav or footer slot.
3. **Orphans.** Diff crawled pages against the sitemap. Pages in the sitemap with no inbound internal link are orphans.
   For each, apply the merit question (`navigation-and-orphans.md` §2.2): remove or merge, or add contextual links.
4. **Chrome contents.** Read the header and footer link lists. For each entry apply the nav-slot test. An entry that
   exists only to help a page rank is a finding.
5. **Supporting page CTAs.** For each supporting page, confirm the primary CTA points at a conversion step and that it
   links inward to at least one relevant target and sideways to siblings.
6. **Broken links.** List broken internal links with their referring pages.
7. **Sanity check the model.** Before trusting a weighted ranking from a crawler, confirm the top of the ranking
   matches your expectation of which pages the site links to most. If it does not, investigate (for example, links
   injected by JavaScript the crawler did not see) before drawing conclusions. Skip the model for very small sites and
   for sites whose links are generated client-side; check by hand instead.

Run the audit before and after any change to navigation, hubs or a cluster of pages.

## 3.3 Finding format

For each finding give: the source URL, the destination URL, which rule it breaks (§ number), the recommended
change, and whether a recorded team exception exists.

## 3.4 Checklist

- [ ] Target and supporting pages are classified and the list is written down.
- [ ] No target page links to a landing, FAQ or blog page (or each exception is recorded and named).
- [ ] Keyword phrases on a target's own page are plain text.
- [ ] Each supporting page links inward to a target and sideways to siblings.
- [ ] Primary CTAs of supporting pages are conversion steps.
- [ ] Header and footer pass the nav-slot test.
- [ ] No orphan in the sitemap; each was removed, merged or earned contextual links.
- [ ] No broken internal links.
- [ ] Inline links are visibly underlined and not styled as tooltips.
