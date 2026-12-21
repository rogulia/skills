# Diagnosing cannibalization

Basis: `[A]` author's method unless a source is given.

## Evidence you need

- **Query-to-page data** from the search engine's webmaster console: for the suspect query (or cluster), which
  URLs received impressions and clicks, over a period of at least several weeks. Look at the page-by-query
  breakdown, not only the page totals.
- **The live results** for the same queries, in the market and language the site targets: which page types the
  engine currently shows (service pages, articles, category pages, comparison pages). This tells you the
  dominant intent of the query.
- **Your own pages**: title, H1, main topic and primary call to action of each candidate.

## Signs of real cannibalization

- Two URLs of the same site alternate in the results for the same query, or both appear with low positions.
- The wrong page type (an article instead of the service page) gets the clicks for a commercial query.
- Both pages target the same phrase in title and H1, and offer the same content to the same reader.
- Impressions for the cluster are split between URLs and neither ranks well.

## Signs it is not a problem

- Two pages mention the same topic but answer different questions (what is X vs how much does X cost vs order X).
- Both pages appear in results but for different queries.
- The article ranks for informational queries and the service page for commercial ones.
- A page receives impressions for a query that is only loosely related to it.

## Procedure

1. Pick the query cluster, not a single phrase.
2. Pull the page-by-query data; list URLs per query.
3. Classify the intent of the query from the live results.
4. Classify the intent each of your URLs actually serves (read the page, do not trust the title).
5. Verdict per pair: same intent, different intents, or no real competition.
6. Pass the verdict to [fixes.md](fixes.md).

Caution: position data fluctuates; one snapshot of two URLs swapping is weak evidence. Prefer a trend over weeks.
Do not infer cannibalization from keyword overlap alone.
