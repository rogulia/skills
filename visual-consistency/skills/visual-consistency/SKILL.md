---
name: visual-consistency
description: A method for keeping the visual look of a website or app consistent by drawing every repeating visual value (border radius, shadow, spacing, font size and weight, color, z-index, transition duration) from a closed, documented scale. Use when creating or auditing design tokens, a theme or Tailwind-style config, a component library or CSS; when pages look different from each other; when reviewing a change that adds a hard-coded radius, shadow, color, z-index or pixel value; when a third-party widget (cookie banner, chat, payment form) does not match the site; when checking contrast, keyboard focus, component states or light/dark themes; or when starting a new project's styling.
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: author-method
---

# Visual consistency

A method for making a site look the same everywhere: **every repeating visual value comes from a closed scale of
tokens**, and the scales are written down, enforced and audited.

**Basis.** This is the author's own method, distilled from public design-system practice (tokens in layers,
closed scales, banning raw values, documenting each step; see `references/checklist-and-sources.md`). It is not
an official standard. Only the contrast thresholds are tied to a standard (WCAG 2.1, tag `[WCAG]`). Rules tagged
`[A]` are the author's recommendation; other teams reasonably choose other numbers of steps, other bases or other
tooling. A team's recorded decision overrides a rule here; record any deviation.

**What this skill does not do.** It gives no concrete values. The team picks its scales and records them in its own
documentation. The skill requires that the scales exist, are closed, and are policed.

## 1. Principle [A]

Every repeating visual value is taken from the project's closed token scale: radius, shadow, spacing, font size and
weight, color, z-index, transition duration. A value that is not in the scale is never written "by eye". It is either
replaced with the nearest step, or added to the scale as a deliberate, recorded decision.

## 2. Radius [A]

- **R1.** One radius scale per project, a few steps (typically 4 to 6) from "slightly rounded" to "full circle".
- **R2.** Each step has a recorded purpose (chips, controls, cards, modals, pills). "What radius does a button
  have" is never decided again file by file.
- **R3.** Steps do not duplicate each other. If two steps differ by 1 to 2 px, remove one.
- **R4.** Controls of one type (buttons, inputs, selects) share one radius. A nested element is not rounder than
  its parent.
- **R5.** Third-party widgets (cookie banner, chat, payment form) are configured through the project's tokens, not
  with separate numbers.
- **R6.** Arbitrary values are forbidden: no one-off radius in a component, no bracket-syntax or inline literal
  values. Make the framework config closed, so names outside the scale generate no CSS.

Radius gets a dedicated watch because it drifts first and is the most visible. Details and the other scales:
[references/scales.md](references/scales.md).

## 3. Other scales [A]

- **Spacing and sizes:** one base unit (commonly 4 or 8 px) and fixed steps. Non-standard values only for a concrete
  constraint (a fixed icon size, a safe area).
- **Shadow (elevation):** 3 to 4 steps by surface level (card, dropdown, modal). Chosen by level, not tuned by eye.
- **z-index:** a scale with named layers.
- **Typography:** a size scale with purposes (headings, body, captions, code) and a limited set of weights. No sizes
  "between steps".
- **Color:** layers primitive, then semantic, then component. Components reference semantics (`text-muted`,
  `border-default`), not raw values. State colors (success, error, warning) are defined once.
- **Borders:** one default width and one divider color.

Per-scale rules and an illustrative closed scale: [references/scales.md](references/scales.md),
[references/example-scale.md](references/example-scale.md).

## 4. Accessibility as part of consistency

- **A1** `[WCAG]`. Contrast: 4.5:1 for normal text, 3:1 for large text and for interface elements (WCAG 2.1, SC 1.4.3
  and 1.4.11). A muted grey on white is checked separately.
- **A2** `[A]`. Every interactive element shows a keyboard focus indicator, and it looks the same site-wide. Never
  remove the outline without a replacement.
- **A3** `[A]`. Every semantic value has a variant for every supported theme. A token that exists only for the light
  theme is not added.
- **A4** `[A]`. Transitions and animations respect `prefers-reduced-motion` when the project uses them.

## 5. Component states [A]

Each component type has one defined set of states: default, hover (only where hover exists), focus, active,
disabled, loading, error. Elements that mean the same thing behave the same. Mobile requirements: skill
`mobile-layout`. Forms: skill `forms`. Details: [references/accessibility-and-states.md](references/accessibility-and-states.md).

## 6. Preventing scale sprawl [A]

- **G1.** Scales are described in one place in the project's documentation: step, value, purpose. Values are not
  duplicated across documents.
- **G2.** A new step is added only when existing steps do not fit by purpose, not because "a bit more is needed".
- **G3.** When editing a component, check its values against the scale. A deviation in the edited fragment is fixed in
  the same change; otherwise it is logged as a separate task.
- **G4.** Periodic audit: count the use of every value and find off-scale values and steps nobody uses.
  Procedure: [references/governance-and-audit.md](references/governance-and-audit.md).
- **G5.** Automatic enforcement beats a written rule: a closed theme in the config, plus lint or stylelint rules
  against forbidden values.
- **G6.** Changing a step's value changes every component at once. Do it deliberately and check key pages
  visually, in every supported theme.

## 7. New-project checklist [A]

1. Choose the scales: radius, spacing, shadow, typography, color, z-index.
2. Close them in the framework config.
3. Record each step's purpose in the project's documentation.
4. Wire third-party widgets to the tokens.
5. Check contrast, focus and every theme.
6. Add an automatic off-scale check if the stack allows it.

Expanded version: [references/checklist-and-sources.md](references/checklist-and-sources.md).

## Where the rest lives

| Topic | File |
|---|---|
| Per-scale rules (radius, spacing, shadow, z-index, type, color, borders) | [references/scales.md](references/scales.md) |
| An illustrative closed scale and how to record it | [references/example-scale.md](references/example-scale.md) |
| Contrast, focus, themes, reduced motion, component states | [references/accessibility-and-states.md](references/accessibility-and-states.md) |
| Sprawl prevention, audit procedure, change procedure | [references/governance-and-audit.md](references/governance-and-audit.md) |
| New-project checklist and sources | [references/checklist-and-sources.md](references/checklist-and-sources.md) |

Related skills: `mobile-layout`, `forms`, `og-image`, `favicon-and-web-app-manifest`, `code-review`.
