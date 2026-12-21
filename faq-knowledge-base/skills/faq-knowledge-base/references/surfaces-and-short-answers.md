# Surfaces, short answers and accordions

## One source, two reader-facing surfaces `[A]`

There is exactly one place where questions, full answers and short answers live. Every surface reads from it.

1. **The index**: questions grouped under category headings, each expandable in place to show **only the short
   answer**, followed by an explicit link to its full page. A category jump-nav on top. The "browse and skim" surface.
2. **The detail page**: full answer as primary content, the question as H1, its own SEO packaging, previous/next
   navigation through the whole set (wrapping at the ends, so no dead end), a few related questions, and a call to
   action. The "landed from search" surface.

Add a question once; it appears correctly on both, plus in the sitemap and any structured data. Never hand-maintain a
second list.

## Entry shape

`id`, `slug`, `question`, `category`, `fullAnswer`, `shortAnswer`, optional `seoTitle`. Translations keep both
answer versions in the same localized entry. When facts change, update both. One source of truth means one entry
with two deliberate versions, not one identical text everywhere.

## Which surface renders what

- **Main question page**: `fullAnswer`, question as H1.
- **FAQ index, homepage, product and landing pages, other accordions**: `shortAnswer` plus an ordinary, crawlable link
  to the main question page. One to three sentences usually suffice: the direct answer and a key condition, then an
  offer of details.
- **Related questions on an answer page**: prefer question titles as links. If an accordion helps, show short answers
  plus links. Never embed the full answers of other questions.

Write the short version deliberately. Do not mechanically truncate HTML or cut a sentence in half. The full page must
contain meaningful explanation beyond the short version, not merely a longer heading plus shared navigation, product
cards and repeated related answers.

## Accordion mechanics

The toggle and the destination link are separate controls: a button expands the answer; a normal `<a href>` goes to
the full answer. Do not nest a link inside a button, and do not intercept an ordinary link click to toggle the
accordion. Use a clear label such as "Read the full answer".

Collapsed content is still content: hiding a full answer with CSS or in a closed accordion is not a duplication
strategy. Render the short version on secondary surfaces from the start, in their HTML and any structured data. Do not
hide full answers from crawlers while showing them to users.

## Link direction

Link where the reader needs the explanation. A short FAQ answer on any page, including a product or conversion page,
must link to its full answer. The full answer can link to relevant products, actions and related questions. If your
site has a one-way internal linking policy (supporting pages link to conversion pages, not back), this FAQ rule is an
exception: never omit the main-answer link to preserve link-flow direction. See the `internal-linking` skill.

## Curation `[A]`

- **Featured questions** (for example a homepage preview) are chosen by a **pinned list of ids**, not raw order or raw
  popularity, so the questions that must always be visible (the "what is this" question, top conversion questions)
  stay visible when the list is reordered. Fill remaining slots from the rest.
- **Related questions** on a detail page are a small deterministic set (for example the next few in the list,
  wrapping around) so every page offers a next step and none is an island. Popularity may refine this over time.
