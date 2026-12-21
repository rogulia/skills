# Metadata, serving and caching (§8, §9)

Tags: `[V]` primary, `[2]` secondary, `[A]` author; see `sources.md`.

## 8. Metadata `[A]` (the individual facts are tagged)

One helper per project (in Next.js, an extension of the shared metadata helper). Pages never write `og:image` by hand.

Output of the helper for a page:

```html
<meta property="og:image" content="https://example.com/images/og/blog/my-post.png?v=3fa9c1d2">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:type" content="image/png">
<meta property="og:image:alt" content="…">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://example.com/images/og/blog/my-post.png?v=3fa9c1d2">
<meta name="twitter:image:alt" content="…">
```

- `?v=<contentHash8>` comes from the manifest. The file at the bare path (no `?v`) stays available, so old reposts that
  reference a previous URL do not get a 404 and see the current image. If the image changed, the URL changed, and
  platforms re-scrape without a manual cache purge.
- Width and type are written explicitly. Facebook shows the image at the first share without pre-fetching only when
  `width/height` are given `[2]` (Facebook's own documentation could not be opened to confirm).
- `alt` describes what is on the image ("Screenshot of app X, headline …"), not the file name. Next.js documents
  width/height/type/alt tags for its metadata file convention. `[V]`
- The helper throws for a page with no manifest entry (fail-fast, `layout-and-pipeline.md`), except pages explicitly
  marked `default`.
- `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:locale` belong to the general metadata helper;
  `og:url` equals the canonical.
- In Next.js, set metadata through `metadata`/`generateMetadata`; do not use the `opengraph-image.*` file convention: it
  emits the same tags but binds the file to a route segment and replaces the manifest.

## 9. Serving and caching

- Static files from the OG directory are served by the app or the proxy/CDN; `Content-Type: image/png` (or
  `image/jpeg`) is mandatory.
- `Cache-Control: public, max-age=31536000, immutable` for the OG directory is acceptable because the URL is versioned by
  `?v=` `[A]`. Frameworks usually serve files from the public directory with a short cache by default, so set the long
  cache explicitly in the project's header configuration (where the other headers are set), not in individual routes.
- A bot-protection layer or WAF must not block the social scrapers (`facebookexternalhit`, `Twitterbot`, `LinkedInBot`,
  `TelegramBot`, `WhatsApp`, `Slackbot`, `Discordbot`). Check with `curl` (see `verification.md`).
- `robots.txt` does not disallow the OG directory.
- Whether `noindex` pages need an OG image depends on the case: if the page can be shared (for example a link sent to a
  client), the image is needed and `default` fits.
