# Stack notes (§17)

Source tags `[M#]` resolve in [sources.md](sources.md). `[A]` = author's recommendation.

**Next.js (App Router).** The viewport meta is emitted automatically (`width=device-width, initial-scale=1`).
Configure it only through `export const viewport: Viewport` (or `generateViewport`) in a layout, never
`maximumScale`/`userScalable`. `viewportFit: 'cover'` only together with safe-area padding; `interactiveWidget`
and `themeColor` are also set there. Check the installed version's documentation before relying on a field.

**Tailwind CSS.** Tailwind is mobile-first: unprefixed utilities are the phone styles, `sm:` (≥ 40rem) and up
add layers. Hence the usual input sizing `text-base sm:text-sm`. Utilities live in a cascade layer, so an
unlayered CSS-module rule overrides them; inline `style` overrides both, which is why sizes that must change
per breakpoint belong in classes, not in `style`. Arbitrary fixed widths (`w-[240px]`, `min-w-[240px]`,
`grid-cols-[1fr_140px_92px]`) are the usual overflow source; each needs a phone variant. Two project-wide
settings (`[A]`, author's recommendations):

- **Tailwind v3:** `future: { hoverOnlyWhenSupported: true }` in the config, so `hover:` and `group-hover:`
  compile inside `@media (hover: hover)` (touch-and-gestures.md §7). Tailwind v4 does this by default. [M120]
- **A base rule for grids without a column template:** `@layer base { .grid { grid-template-columns:
  minmax(0, 1fr); } }`. A `grid` with only responsive `sm:grid-cols-*` otherwise gets one implicit `auto` track
  on phones, which grows to its longest word, URL or code line and pushes the page sideways
  (viewport-and-layout.md §3); any `grid-cols-*` utility still overrides the base rule.

**CSS modules / plain CSS.** Mirror the breakpoint scale of the design system (one set of widths per project).
