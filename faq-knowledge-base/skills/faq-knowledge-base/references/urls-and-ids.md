# URLs, slugs and ids

## One question, one permanent address `[A]`

Each FAQ entry is a standalone page with its own permanent URL (for example `/faq/{slug}`), not an anchor on a
long scroll page. Reasons:

- Search engines rank pages. If a user's full question is its own page with its own title and description, it can
  win the click. As one of many accordion items it cannot.
- A URL is a promise: people bookmark, link and cite it. That requires a stable, specific address.
- Each page earns its own metrics (traffic, popularity, position), so you can see which questions matter.

Consequence: the FAQ is a collection of substantial, focused answer pages presented through one browsable index.

## The slug

Human-readable tail of the URL, derived from the question (`what-does-this-status-mean`): lowercase, hyphens, no
punctuation.

**Once published, the slug never changes.** Renaming it:
1. 404s every external link and bookmark;
2. resets the ranking the URL earned (the engine sees a new, unproven URL);
3. orphans per-slug counters (popularity) so they restart from zero.

- Wording needs a small edit: edit the question text, leave the slug.
- The question changes so much that the old slug misleads: create a new entry (new slug) and redirect the old URL.
  Never a silent rename.

## The internal id

Each entry also has a stable `id`, independent of the slug. Other parts of the site point at questions through it
("always feature these", "show as related") without depending on wording. Never renumber; never reuse an id for a
different question, so references never silently point at the wrong question.

The slug is the public address, the id is the internal handle. Both are permanent; changing either is a breaking
change.

## Unknown addresses do not exist

Only the known, curated set produces a page. A made-up or mistyped address returns a clean not-found, never an empty
generated page. Every FAQ URL that exists is a real, deliberate question.

## Retiring a question

Remove the entry and redirect its URL somewhere sensible. Never let a previously indexed or linked FAQ URL start
returning 404.
