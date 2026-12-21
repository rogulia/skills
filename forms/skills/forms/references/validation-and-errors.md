# When to validate, where an error appears, what it says (§4–6)

Source tags `[F#]` are listed in [checklist-and-sources.md](checklist-and-sources.md). `[A]` marks the author's own recommendation.

## 4. When to validate **[A]**

Practitioners differ here, and the skill takes a side:

- GOV.UK validates on submit only and says not to validate when the user leaves a field [F13].
- Baymard recommends checking when the user leaves a field and calls submit-only errors "a recipe for abandonment" [F16]; NN/g wants inline validation once the user has finished a field [F12].
- **This skill follows GOV.UK**, because on a phone "leaving a field" is often just a tap to scroll or to check something, and an error fired then lands on a field the user has not finished. This is a judgment call; a team with data showing blur validation works better for its audience may record that deviation.

Decision order:

1. **On submit.** Validation runs when the user tries to move on (submit or continue). Not on blur, never while typing into a fresh field. [F13]
2. **After a failed submit, live for the fields in error.** Each failed field is re-checked on every change; its error disappears on the keystroke that fixes it. Baymard found that errors lingering until blur make users think corrected input is still wrong [F16]. A field that was fine is not flagged while the user edits it.
3. **Live only for a complete, unambiguous structural check** that saves real effort: a checksum once the number reaches its country's length, a character counter over its limit (GOV.UK names the character count as its live exception) [F13]. Never judge a value before it is long enough to judge.
4. **The server is authoritative.** Client validation is for convenience; the server re-validates every field and its field errors are shown the same way as client errors. [F13] says server-side validation is always required. Mapping server field errors to the field is required only where the server can reject something the client cannot check (uniqueness, a lookup, a rule the client lacks). When client and server apply the same rules, a server rejection means the UI was bypassed: a generic error is enough.

## 5. Where an error appears **[A]**

- **Between the label (and hint) and the field**: label → hint → error → control. GOV.UK puts the message after the question and hint and before the input [F10]. The reason to avoid placing it under the field is the author's: when a phone field is focused, the on-screen keyboard covers what is below it. NN/g's guideline is only "next to the field" [F12]. Not in a toast, not only in an alert at the top, never only a browser bubble. NN/g also warns that a summary alone is not enough: each error needs a message at its field [F12].
- **The field gets a red border as well as the text.** Colour is never the only signal (WCAG 1.4.1). A checkbox or radio group gets the message above the group (inside the fieldset after legend and hint, as in GOV.UK's example). [F7][F10]
- **Keep everything the user entered**, valid and invalid answers alike. Never clear a field on error. [F13] (redisplay the form as the user filled it in).
- **Status is not an error.** Live feedback that is not a validation failure (a registry lookup "checking… / found / not found", a character count) may sit below the field.
- **Errors that belong to no field** (network failure, rate limit, "try again") sit directly above the submit button, where the user's eyes are when they press it, in an alert box.

## 6. What an error says

- **What is wrong and how to fix it, in the page's language, in plain words**: "Enter an email address in the format name@example.com", not "Invalid input" or "Error 422" (WCAG 3.3.1, 3.3.3). [F1][F3][F12]
- **Specific, not generic.** Different failures of one field get different messages (empty vs wrong format vs too long). GOV.UK's pattern: an instruction for empty fields ("Enter your first name"), a description for invalid entries ("Name must be 35 characters or less"), and no vague text such as "This field is required" or "An error occurred". [F10]
- **Same wording everywhere** it appears: next to the field and in any error summary. [F10][F11]
- **No blame, no jokes, no ALL CAPS.** This is the author's wording. NN/g asks for "polite, precise" messages [F12]; GOV.UK avoids "please", "sorry", "valid", "invalid" and "oops" [F10]; neither source forbids capitals explicitly.
- Every message goes through the product's translation system; server error codes map to translated messages, never raw server text.
