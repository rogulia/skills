# Add, change and retire a question

## Adding `[A]`

1. **Confirm it is a real question** with a real audience (support, sales, search) and that no existing entry already
   answers it. Do not split one intent across near-duplicates.
2. **Assign the category** (reader intent). If nothing fits, reconsider the question rather than spawn a category.
3. **Give it a new id**: fresh, unused. Never reuse a retired id.
4. **Write the permanent slug** from the question: readable, hyphenated, final. The one part you cannot take back.
5. **Write both answer versions**: a full standalone answer meeting the bar in
   [questions-and-answers](questions-and-answers.md), and a concise short answer for secondary surfaces. Check every
   accordion includes the main-answer link.
6. **Add an SEO title override only if** the natural question is weak for search.
7. **Ship.** Index entry, detail page, SEO packaging, sitemap entry and any structured data follow from the single
   source entry; do not hand-build any of them.

## Changing

- **Wording tweak**: edit question or answer text; never touch the slug or id.
- **Fundamentally different question**: new entry (new id, new slug) plus a redirect from the old address.
- **Facts changed**: update both `fullAnswer` and `shortAnswer`.

## Retiring

Remove the entry and redirect its URL somewhere sensible. Never let a previously indexed or linked FAQ URL start
returning 404.

## Audit checks

- Each question has its own URL; unknown slugs return 404.
- No slug or id was changed or reused (compare against version history).
- Every accordion or short answer on any page has a crawlable link to the full answer.
- Full answers appear only on their own pages; related blocks show titles or short answers.
- Canonical on each page points to itself; sitemap lists the canonical question URLs.
- Short answers and full answers agree on facts.
- No structured data describes content that is not visible on that page.
