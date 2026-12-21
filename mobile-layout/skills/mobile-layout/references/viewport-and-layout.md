# Viewport, mobile-first layout, overflow, viewport units (§1–4)

Source tags `[M#]` resolve in [sources.md](sources.md). `[A]` = author's recommendation.

## 1. Viewport meta

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

- **Every page has exactly this tag.** Without `width=device-width` the page is laid out at a desktop width and
  scaled down; the same tag is what removed the historic 300 ms tap delay on iOS and Chrome. MDN notes
  `initial-scale=1` is usually redundant, but keeping it makes accidental overflow show up as a visible sideways
  scroll instead of a silent zoom-out, which is what you want while building. [M1][M2][M3]
- **Never** `maximum-scale=1`, `minimum-scale`, or `user-scalable=no`. They block zoom for low-vision users
  (WCAG 1.4.4 Resize Text, AA). iOS Safari has ignored them for pinch-zoom since iOS 10, so the page *looks*
  fine on an iPhone, but Chrome on Android honours them, and there the page fails WCAG. axe rates it critical.
  They are most often added to stop the iOS input zoom; the correct fix is 16px inputs (forms.md §9.1).
  [M1][M3][M4][M5]
- **`viewport-fit=cover`** only together with safe-area padding (§6). Without `cover`, iOS insets the page
  itself and `env(safe-area-inset-*)` is always 0. [M1][M6]
- **`interactive-widget`** (`resizes-visual` default | `resizes-content` | `overlays-content`) decides what the
  on-screen keyboard resizes. Supported in Chrome Android 108+, Samsung Internet and Firefox Android; **not in
  iOS Safari** (as of 2026-09). Do not build a layout that only works with `resizes-content`; see §5.
  [M1][M7][M8]
- **Text scaling:** do not set `text-size-adjust: none` (it can block text zoom). If landscape text inflation is
  a problem, use `-webkit-text-size-adjust: 100%; text-size-adjust: 100%`. Chrome 146+ supports
  `<meta name="text-scale" content="scale">`, which makes the root font size follow the OS text size. It is
  useful only when type is set in `rem`/`em`, and it is not Baseline. [M9][M10]

## 2. Mobile-first layout

- **Write the base styles for the narrowest screen and add `min-width` layers upward.** Put breakpoints where
  the content breaks, not at device names. Test continuously from 320px up, not only at a few presets.
- **The layout works at 320 CSS px wide without two-dimensional scrolling** (WCAG 1.4.10 Reflow, AA; 320px is
  also what a 1280px window at 400% zoom gives). Exceptions are narrow: maps, diagrams, video, games, data
  tables (the table, not the page around it), and toolbars that must stay in view while editing. [M11]
- **A permanent desktop sidebar is a Reflow failure** at 320px. Every multi-column shell (dashboard sidebar,
  settings two-pane, filters rail) has a phone form: a collapsible drawer, a bottom/tab bar, or stacked content.
- **Component-level responsiveness uses container queries** (`container-type: inline-size`, `@container`),
  Baseline widely available. A card that sits in a sidebar on desktop and full-width on a phone should react to
  its container, not the viewport. [M12]
- **Fluid type:** `clamp()` with `rem` bounds and a small `vw` term (e.g. `clamp(1rem, 0.9rem + 0.5vw,
  1.25rem)`). Never pure `vw` font sizes: they cannot be enlarged by zoom (WCAG failure F94). Keep the maximum
  ≤ 2.5× the minimum so 200% zoom still works everywhere. [M13][M14]
- **Orientation is never locked** and there are no "rotate your device" screens, unless orientation is
  essential (WCAG 1.3.4). Landscape phones have ~320–430px of height, less with the keyboard: tall sticky
  headers and fixed-height modals break there. [M15]

## 3. Horizontal overflow, the most common mobile bug

**Rule: at every width from 320px up, `document.documentElement.scrollWidth === clientWidth`.** A page that
scrolls sideways on a phone is broken even if it "fits" in DevTools at 375px.

Causes and fixes:

| Cause | Fix |
| --- | --- |
| Flex/grid items default to `min-width: auto` and cannot shrink below their longest word, URL or `nowrap` child | `min-width: 0` on flex children; `minmax(0, 1fr)` instead of `1fr` in grids [M16] |
| Fixed pixel columns / widths / gaps that add up to more than the container (`grid-template-columns: 1fr 140px 92px 32px` inside a 315px card) | `fr`, `%`, `minmax()`, `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`; at phone width **restack** the row (e.g. name on its own line, numbers below) |
| `white-space: nowrap` on buttons, badges, tabs, action bars | Let labels wrap (`white-space: normal`, `min-height` instead of `height`), or give the row its own `overflow-x: auto` |
| Long unbreakable strings: URLs, emails, IBANs, German/Finnish compounds, slugs | `overflow-wrap: anywhere` (also lowers min-content size, so it fixes the flex/grid case); `hyphens: auto` needs a correct `lang` [M17] |
| Images, video, iframes, SVG, canvas, embeds | `max-width: 100%; height: auto`; `aspect-ratio` for embeds [M18] |
| Wide tables, `<pre>`, code | Wrap in their own `overflow-x: auto` region; the page never scrolls sideways [M11] |
| `width: 100vw` (includes a classic scrollbar on desktop), negative margins, `translateX`, off-canvas menus parked at `left: 100%` | `width: 100%`; clip the off-canvas element; hide closed menus with `visibility`/`display` |

- **Do not hide overflow on `html`/`body` (`overflow-x: hidden`).** It hides the bug instead of fixing it and
  turns `body` into a scroll container, which breaks `position: sticky`. If clipping is genuinely needed on a
  component, use `overflow: clip` on that component. [M19][M20] Page-level `overflow-x: clip` is the same
  mistake in a quieter form (author's reasoning, `[A]`): sticky keeps working, but content past the edge is cut
  off unreachably, the `scrollWidth` check in testing.md §16.4 passes falsely, and the non-`visible` value on
  `html` stops `overflow: hidden` on `body` from reaching the viewport, so a body-overflow scroll lock silently
  fails. Decorative oversize elements (background glows, blurred blobs) get `max-width: 100%` or a clip on their
  own wrapper instead.
- **Truncation is not a fix for overflow of meaningful content.** Never `text-overflow: ellipsis` / `line-clamp`
  a status, price, date, error, availability message, or a button/link label: the user loses the information or
  the action (a clipped "Available" or a hidden "use this suggestion" button). Wrap it. [M21]
- **Zero-width controls are overflow's silent twin:** when a grid runs out of room, the `minmax(0, 1fr)` column
  collapses to 0. The page does not scroll, but a field or label silently disappears. The automated check in
  testing.md §16.4 looks for both.
- **Finding the culprit:** Firefox Inspector's `overflow` badge; a temporary `* { outline: 1px solid red }`; or
  in the console:

  ```js
  [...document.querySelectorAll('body *')].filter((e) => {
    const r = e.getBoundingClientRect()
    return r.right > document.documentElement.clientWidth + 0.5 || r.left < -0.5
  })
  ```

## 4. Viewport units and full-height layouts

- **`100vh` is the *large* viewport** (browser toolbars retracted), so a `100vh` hero or app shell has its
  bottom hidden under the address bar. Use: [M22][M23]
  - `svh`: "fits on the first screen" (heroes, sticky-CTA layouts); the default choice;
  - `dvh`: only for shells or sheets that must track the visible area exactly; it updates throttled, so never
    animate with it or hang heavy layout on it;
  - `lvh`: backgrounds that must never show a gap.

  All are Baseline widely available (Chrome 108, Firefox 101, Safari 15.4).
- **The on-screen keyboard does not change any viewport unit** in any engine by default (`resizes-visual`). A
  layout that assumes the keyboard shrinks `vh`/`dvh` is wrong on every phone. [M7]
- Full-height sheets/drawers: `max-height: 100dvh` (or `svh`), inner `overflow: auto`, bottom padding with the
  safe-area inset (§6).
