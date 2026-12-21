# Scales

Rules for each scale. All are the author's method `[A]` unless tagged otherwise. The team chooses the values;
the rules below say what a scale must look like.

## Radius

- One scale of a few steps (typically 4 to 6), from slightly rounded to full circle.
- Each step has a recorded purpose (chips, controls, cards, modals, pills).
- Steps do not duplicate: if two steps differ by 1 to 2 px, remove one.
- Controls of one type (buttons, inputs, selects) share one radius.
- A nested element is not rounder than its parent.
- Third-party widgets (cookie banner, chat, payment form) are configured through the project's tokens, not with
  separate numbers.
- Arbitrary values are forbidden (a one-off radius in a component, a bracket-syntax utility value, a literal in
  inline style). Close the framework config so names outside the scale generate no CSS.

## Spacing and sizes

- One base unit (commonly 4 or 8 px) and fixed steps.
- Non-standard values only for a concrete constraint: a fixed icon size, a safe area.

## Shadow (elevation)

- 3 to 4 steps by surface level (card, dropdown, modal).
- The shadow is chosen by the surface's level, not tuned by eye.

## z-index

- A scale with named layers (for example local stacking, sticky bar, overlay, modal, top-level progress). The names
  and numbers are the team's.

## Typography

- A size scale with purposes: headings, body, captions, code.
- A limited set of weights.
- No sizes "between steps".

## Color

- Three layers: primitive, then semantic, then component.
- Components reference semantic tokens (`text-muted`, `border-default`), not the raw value.
- State colors (success, error, warning) are defined once.

## Borders

- One default width and one divider color.

## Durations

- Transition durations are a scale too (the source method lists them among the repeating values). A few named steps
  (fast, normal, slow) are enough.
