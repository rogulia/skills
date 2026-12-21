# Images, media, fonts, performance, preferences (§13–15)

Source tags `[M#]` resolve in [sources.md](sources.md).

## 13. Images, media and fonts

- **Every image, video, iframe and ad/embed slot reserves its space** (`width`/`height` attributes or
  `aspect-ratio`); this is the #1 cause of layout shift. [M83]
- **Responsive images:** `srcset` with `w` descriptors **and** an accurate `sizes` (it defaults to `100vw`, so
  phones download oversized files without it); AVIF/WebP via `<picture>` with a JPEG/PNG fallback; 3–5 widths
  per image. [M18][M84]
- **LCP image:** never `loading="lazy"`; `fetchpriority="high"`; discoverable in the initial HTML (no
  JS-injected hero, no `data-src`). Everything below the fold: `loading="lazy"`. [M85][M86][M87]
- **Video:** silent autoplay only as `autoplay muted loop playsinline`; replace GIFs with MP4/WebM. [M88]
- **Fonts:** WOFF2, subset, few families (or one variable font / system stack), preload only the critical file
  with `crossorigin`, `font-display: optional` or `swap` **with a metric-matched fallback** (`size-adjust` works
  everywhere; `ascent-/descent-override` are not in Safari). Icons as SVG, not icon fonts. [M89][M90][M91]

## 14. Performance on real phones

- **Core Web Vitals, judged at the 75th percentile, mobile separately:** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
  Mobile is usually the failing half: mid-range Android CPUs are several times slower than a developer laptop or
  a current iPhone. [M92][M93][M94]
- **Field data has blind spots:** CrUX / PageSpeed Insights contain no iOS data and nothing behind login. Since
  Safari 26.2, LCP and INP are measurable on iOS too; use your own RUM for dashboards and iOS-heavy audiences.
  [M95][M96]
- **Lab testing uses mobile settings:** Lighthouse mobile (Slow 4G + 4× CPU) or DevTools' calibrated "mid-tier
  mobile" CPU preset; never judge by desktop Lighthouse on a fast machine. [M97][M98]
- **INP:** break long tasks (> 50 ms), update the UI first and defer analytics/saving, keep the DOM small, cut
  hydration and third-party JavaScript; facades for heavy embeds (chat widgets, video players). Set a JS budget
  per route and enforce it in CI. [M99][M100][M101]
- Do not rely on `prefers-reduced-data`: no browser ships it. [M102]
- SEO consequences of mobile (mobile-first indexing, content parity, lazy-loaded content visible without
  interaction) are covered by the `seo-geo-optimization` skill. [M103]

## 15. Preferences and platform chrome

- `prefers-reduced-motion: reduce` → drop parallax, scaling, panning, spinning; keep fades. [M104]
- `<meta name="color-scheme" content="light dark">` (or `only light`) so form controls, scrollbars and the
  canvas match; `prefers-color-scheme` for your own tokens. [M105]
- `<meta name="theme-color">` (with `media` variants for dark) where supported; an explicit `body` background
  regardless (keyboard-sticky-safe-areas.md §6). [M106]
- Installed web apps: style `@media (display-mode: standalone)`; test scroll lock and safe areas there too.
  [M107]
