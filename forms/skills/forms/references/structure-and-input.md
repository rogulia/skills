# Structure, field types and input (§1–3)

Source tags `[F#]` are listed in [checklist-and-sources.md](checklist-and-sources.md). `[A]` marks the author's own recommendation.

## 1. Structure

- **One column.** Fields stack vertically. Two fields share a row only when they are one answer split in two (first/last name, postcode/city) and only from the first breakpoint up. **[A]**
- **A visible label above every field.** The placeholder is never the label: it disappears on typing, is often low-contrast and is mistaken for a filled value. [F14] Placeholders carry an example value at most.
  - A placeholder that is an instruction ("Describe your project…") is a deviation. The instruction belongs in a hint between label and field (it is gone on typing and hidden by the phone keyboard). Fixing it needs new copy, so report it to the site owner instead of rewriting copy on your own. [F2][F14]
- **Hint text sits between the label and the field** **[A]**, linked with `aria-describedby`. A hint is part of the question; under the field it is read after the user has already typed, and on a phone it is behind the keyboard. GOV.UK uses the same order (label, hint, error, input) [F10][F13]. The phone-keyboard argument is the author's.
- **Group related controls**: every radio group and checkbox group, and any compound answer (a date, an address), in `<fieldset>` with a `<legend>`. [F9]
- **Size fields to their data** (postcode, code, year) but never wider than the container.
- **Ask only what the next step needs.** Every field costs completions; optional "nice to know" fields go. Do not ask twice for what the user already gave in the same flow (WCAG 3.3.7, Level A; exceptions: essential re-entry, security confirmation such as a new password, information no longer valid). [F5]

## 2. Field types and input

- Right `type`, `inputmode`, `autocomplete`, `autocapitalize` / `spellcheck` for every field. No `type="number"` for money, codes or phones. `autocomplete` on every field that has a token (WCAG 1.3.5). [F6] Details: the `mobile-layout` skill.
- **Accept every unambiguous format.** Strip spaces, hyphens, brackets and dots from numbers and codes (postcodes, IBANs, card and phone numbers) and trim leading and trailing whitespace instead of rejecting them. [F13] GOV.UK accepts different formats "as long as it's not ambiguous" and ignores such characters; it does not mention case. Normalising case yourself is the author's addition **[A]**. Reject only what cannot be correct or is too ambiguous to use.
- **Never block paste**, password managers or autofill.

## 3. Required and optional

- **Mark the exception, consistently.** **[A]** When most fields are required, mark the optional ones ("(optional)"); when most are optional, mark the required ones. A product picks one convention and uses it on every form; an asterisk convention must be explained once at the top of the form.
- When only one or two fields are required, label them "(required)" in words rather than an asterisk (no legend needed) and drop "(optional)" from the rest. Never mix both conventions in one form.
- `required` (or `aria-required="true"`) stays on required controls for semantics, even though the browser never validates them (browser validation is off, see `submitting-and-after.md`). **[A]** GOV.UK's validation pattern says not to add `required` to inputs [F13]; this skill keeps it so assistive technology announces the field as required, and sets `noValidate` so the browser does not act on it. The WAI forms tutorial [F9] does not cover how to mark required fields, so the "(optional)/(required)" convention above is the author's.
