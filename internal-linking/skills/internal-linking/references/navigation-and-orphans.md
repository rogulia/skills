# Navigation chrome, orphans and link styling (§2)

All rules here are the author's method `[A]`.

## 2.1 Navigation chrome is for the user, not a link-emphasis lever

Header, primary nav and footer are **product navigation for the visitor**. They are not real estate for promoting
landing pages.

- **The header and primary nav** list what a visitor actually wants from anywhere on the site: the product, pricing,
  docs or API, sign-in, the core content hubs. Not a rotating cast of SEO landings.
- **The footer** contains only links the user genuinely wants from any page: product navigation, a developer entry,
  and the legal pages required by law. Do not add marketing or SEO landing pages to the sitewide footer to boost
  their internal link emphasis.

Why: sitewide links appear on every page, so putting a landing there is exactly the "everything links to it" pattern
this method discourages, and it buries the links the user came for. (This is the author's reasoning. Whether a
sitewide link is worth more or less than a contextual one is not documented here; the user-value test below does not
depend on it.)

**The test for a nav or footer slot:** does a visitor, from any page, actually want to go here to get their job done?
If the honest answer is "no, but it would help the page rank", it does not belong in the chrome.

Landing pages earn their traffic from the sitemap, from external sources, and from narrative inline links from other
supporting pages, not from taking over sitewide navigation.

## 2.2 An orphan landing is a merit question, not a nav problem

If a marketing or SEO page has no internal links pointing to it (an orphan), the fix is **never** "add it to the
footer or header". Ask instead:

1. **Does it deserve to exist as its own URL?** Is there real, distinct search demand for it? If not, it should not exist
   (merge it into a page that does, or remove it; handle redirects per your SEO practice).
2. **If it deserves to exist,** can it earn links narratively, from a relevant blog post, use-case page or sibling
   landing that naturally references it? That is how a supporting page should acquire inbound links: on merit, from
   other supporting pages, in context.

Injecting a landing into sitewide chrome to solve an orphan fixes a content problem with a navigation hack, and it
violates the direction rule at the same time.

If the orphan overlaps another page's intent, resolve the overlap first; see the `seo-cannibalization` skill.

## 2.3 Link styling

- Inline body links use the site's standard link treatment, with a visible underline for accessibility.
- Avoid dotted-underline "glossary"-style styling that dresses an internal link as a definition tooltip. It muddies
  whether the thing is a link and where it goes.
- Standalone CTA and nav links keep their own button or nav styling.
