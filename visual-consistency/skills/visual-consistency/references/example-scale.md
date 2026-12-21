# An illustrative closed scale

This is an **illustration of the form**, not a recommendation of these numbers `[A]`. Pick your own values and record
them in your own documentation. What matters: a closed list, a purpose per step, no near-duplicates.

## Documentation form (step, value, purpose)

| Step | Value | Used for |
|---|---|---|
| radius-xs | 4 px | tags, small inline controls |
| radius-sm | 8 px | inline code, small elements |
| radius-md | 12 px | popovers, nested panels |
| radius-lg | 16 px | form fields, buttons-as-boxes |
| radius-xl | 24 px | cards, modals |
| radius-full | circle | pills, avatars, dots |

Same idea for elevation:

| Step | Used for |
|---|---|
| shadow-sm | card at rest |
| shadow-md | card on hover |
| shadow-lg | dropdown, modal |

And for layers:

| Step | Used for |
|---|---|
| z-local | stacking inside one component |
| z-sticky | sticky bars |
| z-overlay | menus and overlays |
| z-modal | modals |

## Making it closed

"Closed" means the build cannot produce a value outside the table. How you get there depends on the stack:

- **CSS variables only:** define the variables in one place, and forbid raw literals for these properties in review or
  with a lint/stylelint rule.
- **A utility-class framework:** reset the framework's default scale for that property in its theme config and
  define only your steps, so a class name outside the scale generates no CSS. Then ban the framework's arbitrary-value
  syntax for radius, shadow, z-index, font size and duration with a lint rule.
- **CSS-in-JS or a component library theme:** expose the scale as the theme object and type it, so a free number
  fails type-checking where the stack allows.

Check your own framework's documentation for the exact mechanism; this skill does not prescribe tool-specific
configuration.
