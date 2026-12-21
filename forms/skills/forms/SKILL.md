---
name: forms
description: "One consistent way to build and review web forms in any stack: single-column layout, visible labels and hints, required/optional marking, input normalisation, when to validate, where error messages go and what they say, submit-button behaviour, focus and scroll to the first error, error summaries, consent checkboxes, anti-bot checks, accessibility wiring (aria-invalid, aria-describedby, fieldset/legend) and a React pattern. Use when creating, auditing or fixing a checkout, contact, sign-up, application, settings or admin form; when deciding between validate-on-blur and validate-on-submit; when a submit button is disabled until the form is valid; when error messages are generic, hidden by the phone keyboard or shown only as browser bubbles; or when writing validation copy."
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: mixed
---

# Forms

One behaviour for every form a person fills in (checkout, contact, sign-up, applications, settings, admin) at every width.

> **One sentence:** one column, a visible label above every field, validate when the user submits, show each error
> between the label and the field in the page's own words, never disable the submit button to signal "not valid yet",
> and on a failed submit take the user straight to the first problem.

**Basis.** Sourced rules carry tags `[F1]`–`[F20]` pointing to the public sources in
[references/checklist-and-sources.md](references/checklist-and-sources.md) (WCAG 2.2 Understanding documents, W3C WAI forms
tutorial, GOV.UK Design System, Nielsen Norman Group, Baymard, MDN, Adrian Roselli, Smashing Magazine). Rules tagged
**`[A]` are the author's own recommendation**, not an official standard; where established guidance differs, the text says so.
Where reputable sources disagree the skill picks one behaviour so that every form in a product does the same thing.
Sources were re-read in 2026 against the rules that cite them; the result, including the points where a source
only partly supports a rule, is in the verification table in the same file.

**Precedence.** A team's recorded decision overrides a rule here; record every deviation with its reason. A design system
that owns form controls implements these rules once, in the primitive (field wrapper, error message, submit button),
not in every form.

**Sibling skills.** `mobile-layout` (16px inputs, on-screen keyboard, `type`/`inputmode`/`autocomplete`, sticky UI over
fields, scroll padding), `visual-consistency` (error colour and border scale), `testing-and-ci`, `code-review`.

## Where the details live

| Topic | File |
|---|---|
| §1–3 Structure, field types and input, required/optional | [references/structure-and-input.md](references/structure-and-input.md) |
| §4–6 When to validate, where an error appears, what it says | [references/validation-and-errors.md](references/validation-and-errors.md) |
| §7–9 Submitting, anti-bot checks, focus, consent, after submit | [references/submitting-and-after.md](references/submitting-and-after.md) |
| §10–12 Accessibility wiring, security pointer, React pattern | [references/accessibility-and-react.md](references/accessibility-and-react.md) |
| §13–15 Common mistakes, per-form checklist, sources, source verification | [references/checklist-and-sources.md](references/checklist-and-sources.md) |

## Rules at a glance

### 1. Structure
- One column. Two fields share a row only when they are one answer split in two (first/last name, postcode/city), from the first breakpoint up.
- A visible label above every field. A placeholder is never the label (it vanishes on typing, is low-contrast, is mistaken for a value). [F2][F14]
- Hint text sits between label and field, linked by `aria-describedby`. **[A]** (GOV.UK places hints there [F10]; reason: under the field it is read after typing, and on a phone it is behind the keyboard.)
- Radio groups, checkbox groups and compound answers (date, address) go in `<fieldset>` with `<legend>`. [F9]
- Ask only what the next step needs; never ask twice for what was already given in the same flow (WCAG 3.3.7). [F5]

### 2. Input
- Right `type`, `inputmode`, `autocomplete` on every field (WCAG 1.3.5). [F6] Details: `mobile-layout`.
- Accept every unambiguous format: strip spaces, hyphens, dots and surrounding whitespace from numbers and codes instead of rejecting them. [F13] Case normalisation is the author's addition **[A]**.
- Never block paste, password managers or autofill.

### 3. Required and optional
- Mark the exception, with one convention per product. When only one or two fields are required, write "(required)" in words and do not mark the rest. **[A]**
- Keep `required` / `aria-required="true"` for semantics even though the browser does not validate (see §7). **[A]** GOV.UK advises *not* adding `required` [F13]; this skill keeps it so assistive technology announces the field as required.

### 4. When to validate **[A]**
1. **On submit.** Not on blur, not while typing into a fresh field. [F13] supports; Baymard [F16] and NN/g [F12] prefer checking when the user leaves a field. Reason for choosing submit: on a phone, leaving a field is often just a tap to scroll.
2. **After a failed submit, live for the fields in error only**: each is re-checked on every change and its error disappears on the keystroke that fixes it. [F16] A field that was fine is not flagged while edited.
3. **Live only for a complete, unambiguous structural check** that saves real effort (a checksum once the value reaches its full length, a character counter over its limit). Never judge a value before it can be judged. [F13]
4. **The server is authoritative.** It re-validates every field; its field errors render like client errors. Field-level mapping of server errors is needed only for checks the client cannot make (uniqueness, lookups); otherwise a generic error is enough. [F13]

### 5. Where an error appears **[A]**
- Order: label → hint → error → control. [F10] places the message after the question and hint and before the input. Not under the field (the phone keyboard covers it; author's reasoning; NN/g [F12] says "next to the field"), not only in a toast, not only in a top alert, never only a browser bubble.
- The field gets a red border as well as the text; colour is never the only signal (WCAG 1.4.1). [F7][F10]
- Keep everything the user entered. Never clear a field on error. [F13]
- Live feedback that is not a validation failure (lookup status, character count) may sit below the field.
- Errors that belong to no field (network, rate limit) sit directly above the submit button.

### 6. What an error says
- What is wrong and how to fix it, in plain words, in the page's language (WCAG 3.3.1, 3.3.3). [F1][F3][F12]
- Specific, not generic: empty, wrong format and too long are different messages; "Enter your full name" beats "This field is required". [F10]
- Same wording next to the field and in any error summary. [F10][F11]
- No blame, no jokes, no ALL CAPS (author's wording; GOV.UK [F10] also avoids "please", "sorry", "valid", "invalid", "oops"). Every message goes through the product's translation system.

### 7. Submitting
- **The submit button stays enabled.** **[A]** Supported by [F17][F18]: a disabled button gives no reason, is often skipped by screen readers, and the missing field may be off screen. Pressing it always does something: submit, or show the errors.
- Disable only while submitting, with a visible progress state, or when the action is genuinely unavailable and the label says why. The server operation stays idempotent regardless.
- A form that replaces itself with a success state needs no server-side dedup beyond rate limiting and a honeypot; idempotency keys are for operations where a duplicate costs money or data (payments, orders, record creation).
- **Anti-bot checks never ask the user to press again.** **[A]** If the button is pressed before the check finishes, remember the press, show progress, and send by itself when the token arrives. The token is single-use: reset the widget after every attempt.
- A failed send says why: no connection, rate limit (429), payload too large (413), verification failed (403), server error (5xx).
- **`<form noValidate>`.** [F13] (GOV.UK: `novalidate`) The app renders every message; browser bubbles speak the browser's language, cannot be styled and vanish on scroll. [F15]
- **On a failed submit, go to the first problem**: after messages render, focus the first invalid field and scroll it into view clear of sticky headers.
  - Short forms: focus the first invalid field. **[A]**
  - Long or multi-section forms: an **error summary** at the top, heading "There is a problem", one link per error with the same wording, focus moved to it. [F11][F13] GOV.UK shows the summary for *every* validation error, even a single one; the short-form rule above is a deliberate deviation.
  - Server-rendered multi-page flows: prefix the page `<title>` with "Error: ". [F13]
- Legal, financial or data-changing submissions are reversible, checked, or confirmed before final (WCAG 3.3.4). [F4]

### 8. Checkboxes, radios, consent
- The whole label is the hit area. Consent boxes are never pre-ticked; an unticked required consent is an error like any other, not a disabled submit. Never pre-select an answer that commits the user (paid option, subscription).

### 9. After submit
- Success replaces the form (or loads the next page) with a heading that says what happened and what comes next; focus moves to it. Toasts only for small reversible actions.
- A long form keeps a local draft, cleared on success, never for passwords, payment details or bank numbers.

### 10. Accessibility wiring
- `<label for>` on every control. On error: `aria-invalid="true"` and `aria-describedby` pointing at hint then error id; remove both when fixed. [F19][F20] MDN's `aria-invalid` page names `aria-errormessage` for the message link; `aria-describedby` is the choice here for broader support **[A]**.
- Do not announce every keystroke; errors are reached by focus. A message that appears without a focus change (e.g. "Saved") uses `role="status"` (WCAG 4.1.3). [F8]
- A visually hidden "Error:" prefix inside each message helps when it is read out of context. [F10]

### 11. Security
Validate and size-limit every field on the server, rate-limit and add a honeypot to public forms, never echo server internals in a message.

## Before declaring a form done
Run the checklist in [references/checklist-and-sources.md](references/checklist-and-sources.md) §14, including the 320 px test with the keyboard open: the error of the focused field must be visible above it.
