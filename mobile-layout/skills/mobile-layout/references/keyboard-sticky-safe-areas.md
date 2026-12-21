# On-screen keyboard, sticky and fixed UI, safe areas (§5–6)

Source tags `[M#]` resolve in [sources.md](sources.md). `[A]` = author's recommendation.

## 5. On-screen keyboard, sticky and fixed UI

- **The keyboard shrinks only the visual viewport** (iOS Safari, Chrome Android 108+, Firefox Android).
  `position: fixed` elements stay attached to the layout viewport: a fixed bottom bar ends up under the keyboard
  or drifts; a fixed header can scroll away when the visual viewport pans. [M7][M24]
- **Default design: do not pin interactive bars to the bottom of a form with the keyboard open.** A sticky
  action bar in normal flow (`position: sticky; bottom: …`) is acceptable; test it with the keyboard up on a
  real iPhone.
- **Keeping a bar above the keyboard** (chat composer, checkout total): listen to `visualViewport` `resize` and
  `scroll` and translate the bar by `layoutHeight − (visualViewport.height + visualViewport.offsetTop)`. The
  VirtualKeyboard API (`navigator.virtualKeyboard.overlaysContent`, `env(keyboard-inset-height, 0px)`) is
  Chromium-only and reported buggy: progressive enhancement with a fallback, never the only mechanism.
  [M24][M25]
- **A focused field, an anchor target or a validation error must never be hidden behind sticky UI** (WCAG
  2.4.11 Focus Not Obscured, AA). The browser scrolls a focused or invalid field into view but does not know
  about your sticky header/footer. Fix with `scroll-padding` on the scroll container (usually `html`) or
  `scroll-margin` on the fields, sized to the sticky header above and the sticky bar below (e.g.
  `scroll-margin: 96px 0 112px`). Verify by submitting a form with an empty required field near the bottom of
  the screen. [M26][M27]
- **Sticky chrome on small heights:** at short viewport heights (landscape, zoom) let headers become static or
  collapsible; WCAG 1.4.10 recommends this explicitly. [M11]
- **[A] A floating support/chat button owns its corner and is always reachable.** Author's recommendation:
  the button stays on every route, including app and account pages, and the interface is designed around it
  rather than hiding it. Reason: a button that covers the last row of a page or a primary action is a defect
  users hit on every phone.
  - Nothing the user needs stays under it: the end of every page (the footer's last row, a dashboard page's
    last card, pagination) scrolls clear of it. Padding at the end of the scroll area ≥ the button's footprint
    (its offset + its size + ~8px, e.g. `pb-24` for a 56px button at `bottom-6`).
  - No fixed or sticky UI of your own in that corner.
  - Any other layer shown over the corner (cookie banner, sticky CTA, toast) either stays out of it, or the
    button rises above that layer while it is visible.
  - Only an overlay that takes over the screen (a modal dialog or a drawer) may cover it; that overlay has its
    own Close.
  - Test: scroll each route to the end at 320, 375 and desktop width and hit-test the button's rectangle
    against visible text and controls (ignore content clipped by an inner scroll container).

## 6. Safe areas (notch, rounded corners, home indicator, Android gesture bar)

- Safe-area insets are non-zero only with `viewport-fit=cover`. Then **you** must keep content clear of the
  cutouts: [M6][M28]

  ```css
  .page { padding-inline: max(16px, env(safe-area-inset-left)) max(16px, env(safe-area-inset-right)); }
  .bottom-bar { padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
  ```
- **Every bottom-anchored element** (tab bar, sticky CTA, cookie banner, toast, sheet) adds
  `env(safe-area-inset-bottom)`; otherwise it sits under the iOS home indicator or the Android gesture bar.
- **Android edge-to-edge (Chrome 135+):** the bottom inset changes as the dynamic "chin" retracts;
  `safe-area-max-inset-bottom` gives the stable maximum. Pad with the max and offset by the difference to avoid
  per-frame relayout. [M29]
- Give `html`/`body` an explicit background colour: Safari derives toolbar tint from it, and full-screen fixed
  overlays have been reported to leave a gap without it (*community-reported, Safari 26*). [M30]
