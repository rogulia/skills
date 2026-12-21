# Touch targets, hover, gestures (§7–8)

Source tags `[M#]` resolve in [sources.md](sources.md).

## 7. Touch targets and pointer

- **Minimum 24×24 CSS px per target** (WCAG 2.5.8, AA), or enough spacing that a 24px circle around each small
  target does not touch another. **Aim for 44×44 px** (Apple HIG default; WCAG 2.5.5 AAA) and 48×48 on
  Android-heavy products, for primary actions, icon buttons, close "×", list rows and stepper buttons.
  [M31][M32][M33][M34]
- **Grow the hit area, not the visual:** padding, or a transparent `::before` with negative inset inside a
  `position: relative` control. Expanded areas must not overlap neighbouring targets. [M31]
- **Hover is an enhancement, never a requirement.** Wrap hover styles in `@media (hover: hover) and
  (pointer: fine)` so taps do not leave "sticky" hover states. No information or action only on hover
  (tooltips, row actions, menus revealed on hover): use tap-activated toggles. Content shown on hover/focus must
  be dismissible, hoverable and persistent (WCAG 1.4.13). A `title` attribute is hover-only too: the meaning of
  a colour-coded badge or the reason a button is disabled is written in visible text (a legend next to the
  table, a line under the button), not only in `title`. [M35][M36][M37][M38]
- **A hover menu also opens on tap.** Once hover styles are wrapped in `(hover: hover)`, a dropdown that opens
  only on hover is dead on a wide touch screen (a landscape tablet at desktop width). Give its trigger a real
  toggle (`aria-expanded`, close on outside tap, Esc and navigation).
- **Visible pressed state** (`:active`) for every tappable element. If you set
  `-webkit-tap-highlight-color: transparent`, you must provide `:active` and `:focus-visible` styles. [M39]
- **Activate on release, not on press:** `click`, never `touchstart`/`pointerdown`, for actions (WCAG 2.5.2
  Pointer Cancellation). [M40]
- **`touch-action`:** `manipulation` is harmless; `none` only on the exact gesture surface (map, canvas,
  signature pad); on a large container it kills page scroll and zoom. Horizontal carousels use `pan-y`. [M41]

## 8. Gestures

- **Every swipe, drag, pinch or multi-finger action has a single-tap alternative** (WCAG 2.5.1 Pointer
  Gestures, 2.5.7 Dragging Movements): swipe-to-delete also has a visible delete button; sortable lists have
  move up/down; carousels have buttons; a sheet closable by swipe-down also has a Close button. [M42][M43]
- Motion actuation (shake, tilt) needs an on-screen alternative and a way to turn it off (WCAG 2.5.4). [M44]
- Custom edge swipes collide with the OS back gesture: avoid them.
