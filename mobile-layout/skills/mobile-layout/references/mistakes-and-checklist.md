# Most common mistakes and the checklist (§18–19)

## 18. Most common mistakes

1. `maximum-scale=1` / `user-scalable=no` to stop the iOS input zoom: breaks zoom on Android (WCAG 1.4.4).
2. Inputs, selects and dropdown search boxes at 14–15px: iOS zooms on every focus.
3. Grid rows with fixed pixel columns that sum wider than a phone card: a `1fr` column collapses to 0 and the
   field vanishes, or the row overflows.
4. Flex/grid children without `min-width: 0` / `minmax(0, 1fr)` next to long text: the page scrolls sideways.
5. `white-space: nowrap` buttons in an action bar; long translated labels push the primary button off-screen.
6. `overflow-x: hidden` on `body` to hide overflow, and sticky positioning silently breaks.
7. `text-overflow: ellipsis` on statuses, suggestions, prices or errors: information or an action is lost.
8. Permanent desktop sidebar on a 360px screen.
9. `height: 100vh` shells and heroes: the bottom is hidden under the browser toolbar.
10. Assuming the keyboard resizes `vh`/`dvh` or moves fixed bars; sticky submit bar hidden under the keyboard.
11. Sticky header/footer covering the focused or invalid field (no `scroll-margin`/`scroll-padding`).
12. Bottom bars, toasts, cookie banners without `env(safe-area-inset-bottom)`; `viewport-fit=cover` without
    safe-area padding.
13. Submit button disabled until the form is valid, with the missing field off-screen and no explanation.
14. Placeholder as label; errors only in a toast; focus not moved to the problem.
15. `type="number"` for prices, codes, phones; missing `inputmode` / `autocomplete`; OTP boxes that reject
    paste.
16. Icon buttons and "×" under 24px, packed tightly.
17. Hover-only actions, tooltips and menus; hover styles not wrapped in `(hover: hover)`.
18. Swipe/drag-only interactions; actions fired on `touchstart`.
19. Modals without a visible Close button, closable only by Esc or tap-outside; Back does not close them.
20. `body { overflow: hidden }` as the only scroll lock: the background scrolls on iOS with the keyboard open.
21. Fixed-height buttons/cards that clip at 200% text size; pure-`vw` font sizes.
22. Images and embeds without dimensions (CLS); `srcset` without `sizes`; lazy-loaded LCP image.
23. Performance judged by desktop Lighthouse; no RUM for iOS or logged-in pages.
24. Testing only at 375px in DevTools: never at 320px, landscape, 200% text, the longest locale, or on a real
    iPhone with the keyboard open.
25. Orientation locked or "rotate your device" screens.

## 19. Checklist (per project; per route where it says so)

Items marked `[A]` follow the author's recommendations, not an official standard.

**Global**

- [ ] Viewport meta is `width=device-width, initial-scale=1`; no `maximum-scale`, `user-scalable`; `cover` only
      with safe-area padding.
- [ ] Input primitive (and every self-sized control) is ≥ 16px on phones; no inline `font-size` < 16 on a
      control.
- [ ] Hover styles are wrapped in `(hover: hover)`; no hover-only information or actions.
- [ ] Every multi-column shell has a phone layout; no page-level `overflow-x: hidden` masking overflow.
- [ ] Sticky header/bars: `scroll-padding`/`scroll-margin` sized to them; bottom-anchored UI includes
      `env(safe-area-inset-bottom)`; `html`/`body` have a background colour.
- [ ] Full-height layouts use `svh`/`dvh`, not `vh`.
- [ ] Dialogs: `<dialog>` or equivalent; visible Close; the overlay scrolls as a whole; rendered above the
      header; robust, ref-counted scroll lock. [A] Back closes via `CloseWatcher` (no fake history entries).
- [ ] [A] A floating support button's corner is clear at the end of every page; layers over the corner lift it.
- [ ] [A] Long lists follow §11.1: no automatic infinite scroll; "Show more" or numbered pages; footer
      reachable.
- [ ] `prefers-reduced-motion` respected; `color-scheme` declared.
- [ ] Images/embeds reserve space; `srcset` + `sizes`; LCP image eager + `fetchpriority="high"`.
- [ ] Mobile Core Web Vitals at p75 within thresholds (field data or RUM); JS budget per route.

**Per route, at 320 / 375 / 414 and landscape**

- [ ] `scrollWidth === clientWidth`; the check script (testing.md §16.4) returns nothing (or only reviewed
      exceptions).
- [ ] No collapsed (zero-width) fields; no truncated status/error/action text; buttons wrap instead of
      overflowing.
- [ ] Targets ≥ 24px (primary ≥ 44px).
- [ ] Forms: correct `type`/`inputmode`/`autocomplete`/`enterkeyhint`; labels above fields; submit enabled; a
      failed submit brings the first problem into view, clear of sticky UI; errors next to fields.
- [ ] Keyboard open (real device): the focused field and the primary action are reachable.
- [ ] 200% text size and the longest locale: nothing clips or overflows.
- [ ] Real iPhone (Safari) and real Android (Chrome) pass through the critical flows.
