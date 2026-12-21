# Accessibility and component states

## Accessibility as part of consistency

- **A1** `[WCAG]`. Contrast: 4.5:1 for normal text; 3:1 for large text and for interface elements (WCAG 2.1, SC 1.4.3
  and 1.4.11). Muted grey on white is checked separately; it is the usual failure.
- **A2** `[A]`. Every interactive element shows a keyboard focus indicator, and it looks the same site-wide. Removing
  the outline without a replacement is not allowed.
- **A3** `[A]`. Every semantic value has a variant for every supported theme. A token that exists only for the light
  theme is not added.
- **A4** `[A]`. Transitions and animations respect `prefers-reduced-motion` when the project uses them.

## Component states `[A]`

For each component type, one defined set of states:

default, hover (only where hover exists), focus, active, disabled, loading, error.

Elements that mean the same thing behave the same. Do not invent a per-page variant of a state.

Related: mobile requirements are in the `mobile-layout` skill; form-specific behavior is in the `forms` skill.
