# Popularity measurement `[A]`

Optional, but it is what turns the FAQ from a static list into something you can prune and improve. Skip it if you
have page analytics that already give per-URL opens.

Count each real open of a question (expanding it in the index, or landing on its page). The count lives in a fast
side store (key-value or cache), separate from the main database, because it is a high-frequency, low-value,
best-effort signal that must never slow or block a page load.

- **One open = one increment.** Reading the count elsewhere never increments it.
- **Keyed to the permanent slug.** Another reason the slug is immutable: renaming throws the history away.
- **Namespaced by surface type** (faq / blog / tool / page); the key is built only from a validated, sanitized slug
  (allowlist of types, slug pattern), so arbitrary or malicious identifiers cannot create junk counters. Throttle
  increments to limit abuse.
- **Best-effort, never blocking.** If the counter is unavailable the page still loads and the answer still shows.
- **Display threshold.** Show a count only after it clears a minimum (for example a couple dozen opens). A new or rarely
  read question shows no number rather than "3 views".

## What it is for

- Shows, with real behaviour, which questions matter. The most-opened are the real objections and search winners:
  feed them into featured slots, ad and landing copy, and decisions about which topics deserve a full article.
- Exposes dead weight: questions nobody opens are candidates to rewrite (the wording may not match how people ask) or
  retire (with a redirect).
- Provides honest social proof past the threshold.
