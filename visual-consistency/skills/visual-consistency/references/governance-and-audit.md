# Preventing sprawl, audit and change procedure

All `[A]`: the author's method.

## Rules

- **G1.** Scales are described in one place in the project's documentation: step, value, purpose. Values are not
  duplicated across documents.
- **G2.** A new step is added only when the existing steps do not fit by purpose, not because "a bit more is needed".
- **G3.** When editing a component, compare its values with the scale. A deviation in the edited fragment is fixed in
  the same change; otherwise it is logged as a separate task.
- **G4.** Periodic audit (below).
- **G5.** Automatic protection beats a rule: a closed theme in the config, lint or stylelint against forbidden values.
- **G6.** Changing a step's value changes every component at once. Do it deliberately and verify visually on key pages
  and in every supported theme.

## Audit procedure

Goal: find off-scale values and steps nobody uses.

1. **Read the scale** from the project's single documentation location (G1). If it does not exist, stop: write it
   first (see the checklist).
2. **Collect usage per value.** Count how often each value appears: search the source for the relevant classes,
   variables and literals (`grep` or equivalent), or inspect the built CSS. Do this per property (radius, shadow,
   spacing, font size, weight, z-index, duration, colors).
3. **Off-scale values.** List every value that is not a step: raw literals, arbitrary-value utilities, inline styles,
   hex colors in components, values in third-party widget overrides. Record file and count.
4. **Unused or near-duplicate steps.** List steps with zero uses, and pairs of steps closer than the 1 to 2 px
   threshold used for radius (R3).
5. **Resolve each finding** by one of: replace with the nearest step; add a step by G2 (purpose recorded); delete an
   unused step. Do not leave a finding as "acceptable".
6. **Close the leak.** For each class of off-scale value found, add the automatic check (G5) so it cannot return.
7. **Re-check** contrast, focus and every theme (see `accessibility-and-states.md`).

Report per finding: property, value, location, count, resolution.

## Change procedure for a step's value

1. Change the value in the one documented place.
2. Update the purpose line if the use changed.
3. Review key pages in every supported theme (G6).
4. Note that every component using the step changes at once.
