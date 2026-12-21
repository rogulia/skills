# Common mistakes, checklist, sources, source verification (§13–15)

## 13. Most common mistakes

1. Submit button disabled until the form is valid.
2. Browser validation bubbles as the only error UI (browser language, gone on scroll).
3. Error text under the field (hidden by the phone keyboard), or only in a toast or a top alert.
4. Placeholder instead of a label; hint text below the field.
5. Validating on blur or while typing a fresh field; errors that stay after the fix.
6. Generic messages ("Invalid", "This field is required", "An error occurred").
7. A failed submit that leaves the user where they are, with the first error off screen.
8. Clearing fields (or the whole form) on error.
9. Rejecting spaces, dashes or lowercase in codes and numbers instead of normalising them.
10. Red colour as the only signal; no `aria-invalid` / `aria-describedby`.
11. Pre-ticked consent; a required consent enforced by a disabled button.
12. `type="number"` for money, codes or phones (see `mobile-layout`).

## 14. Checklist (per form)

- [ ] One column; a visible label above every field; no placeholder-as-label.
- [ ] Hints between label and field, linked with `aria-describedby`.
- [ ] Required/optional marked with the product's one convention.
- [ ] `type` / `inputmode` / `autocomplete` set; paste and autofill allowed.
- [ ] Unambiguous formats normalised, not rejected.
- [ ] `<form noValidate>`; every message rendered by the app, translated.
- [ ] Validation on submit; after a failure, live only for fields in error, cleared on the fixing keystroke.
- [ ] Error between label/hint and field, plus a red border; input kept.
- [ ] Messages say what is wrong and how to fix it; same wording in the summary.
- [ ] Submit never disabled to signal invalid; disabled while submitting with visible progress.
- [ ] Anti-bot check unfinished on press: the form waits and sends itself; no "press again" message.
- [ ] A failed send names the reason (connection, rate limit, size, verification, server).
- [ ] Failed submit focuses the first invalid field (or the error summary on long forms), clear of sticky UI.
- [ ] Non-field errors directly above the submit button.
- [ ] `aria-invalid` + `aria-describedby` on invalid controls; groups in `fieldset`/`legend`.
- [ ] Server re-validates; server field errors shown like client ones; submission idempotent where a duplicate costs something.
- [ ] Tested at 320 px with the keyboard open: the error of the focused field is visible above it.

## 15. Sources

- [F1] W3C, Understanding SC 3.3.1 Error Identification: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
- [F2] W3C, Understanding SC 3.3.2 Labels or Instructions: https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
- [F3] W3C, Understanding SC 3.3.3 Error Suggestion: https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html
- [F4] W3C, Understanding SC 3.3.4 Error Prevention (Legal, Financial, Data): https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html
- [F5] W3C, Understanding SC 3.3.7 Redundant Entry: https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
- [F6] W3C, Understanding SC 1.3.5 Identify Input Purpose: https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html
- [F7] W3C, Understanding SC 1.4.1 Use of Color: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
- [F8] W3C, Understanding SC 4.1.3 Status Messages: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- [F9] W3C WAI, Forms Tutorial: https://www.w3.org/WAI/tutorials/forms/
- [F10] GOV.UK Design System, Error message: https://design-system.service.gov.uk/components/error-message/
- [F11] GOV.UK Design System, Error summary: https://design-system.service.gov.uk/components/error-summary/
- [F12] NN/g, "10 Design Guidelines for Reporting Errors in Forms": https://www.nngroup.com/articles/errors-forms-design-guidelines/
- [F13] GOV.UK Design System, Recover from validation errors (validation pattern): https://design-system.service.gov.uk/patterns/validation/
- [F14] NN/g, "Placeholders in Form Fields Are Harmful": https://www.nngroup.com/articles/form-design-placeholders/
- [F15] MDN, Constraint validation: https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation
- [F16] Baymard Institute, "Usability Testing of Inline Form Validation": https://baymard.com/blog/inline-form-validation
- [F17] Adrian Roselli, "Don't Disable Form Controls" (2024): https://adrianroselli.com/2024/02/dont-disable-form-controls.html
- [F18] Smashing Magazine, "Usability Pitfalls of Disabled Buttons, and How To Avoid Them" (2021): https://www.smashingmagazine.com/2021/08/frustrating-design-patterns-disabled-buttons/
- [F19] MDN, `aria-invalid`: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid
- [F20] MDN, `aria-describedby`: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-describedby

## Source verification (read in 2026)

What each source actually supports, and where this skill goes beyond it.

| Rule | Source | Status |
|---|---|---|
| Error placed after question/hint, before input; red border; same wording in summary; specific messages | [F10] | Supported |
| Validate on submit, not on blur; keep entered values; accept unambiguous formats; summary with focus; "Error:" title prefix; `novalidate` | [F13] | Supported. Case normalisation, and keeping `required`, go beyond it (the latter contradicts it) |
| Error summary heading "There is a problem", one link per error, focus moves | [F11] | Supported. [F11] shows it for every error; this skill limits it to long forms (deviation) |
| Validate when the user leaves a field | [F16][F12] | These sources say the opposite of the submit-only default; cited as the dissenting view. [F16] supports live re-check of errored fields |
| Errors disappear on the fixing keystroke | [F16] | Supported |
| Disabled submit is harmful; keep enabled, validate on submit | [F17][F18] | Supported, with narrow exceptions |
| Placeholder is not a label | [F14] | Supported |
| Error placement "under the field is hidden by the phone keyboard" | none | Author's reasoning; [F12] says only "next to the field" |
| No blame, jokes or ALL CAPS | [F10][F12] | Partly: [F10] avoids "please/sorry/oops"; [F12] wants polite, precise text; no source forbids capitals |
| Hint between label and field | [F10][F13] | GOV.UK order shown in [F10] (hint, error, input); the keyboard rationale is the author's |
| Do not set `aria-invalid` before the user attempts to submit | [F19] | Supported |
| Link message with `aria-describedby` | [F19][F20] | [F19] recommends `aria-errormessage`; `aria-describedby` is the author's choice |
| Fieldset/legend, labels | [F9] | Supported; the tutorial does not cover marking required fields |
| WCAG criteria 3.3.4 (reversible, checked or confirmed), 3.3.7 (Level A, no re-entry in the same process) | [F4][F5] | Supported |
| One column; "(required)/(optional)" convention; anti-bot "never press again"; draft saving; failed-send reason list; no server dedup for self-replacing forms | none | Author's recommendations |
