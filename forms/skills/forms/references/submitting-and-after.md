# Submitting, anti-bot checks, focus, consent, after submit (§7–9)

Source tags `[F#]` are listed in [checklist-and-sources.md](checklist-and-sources.md). `[A]` marks the author's own recommendation.

## 7. Submitting

- **The submit button stays enabled** **[A]**. A button that lights up only when the form is valid gives no reason, is often skipped by screen readers, and on a phone the missing field is off screen: a dead end. Pressing it always does something: submit, or show the errors. Sources agree: Smashing Magazine recommends keeping the button enabled and validating on submit with an error summary or a pointer to the error [F18]; Adrian Roselli advises not disabling form controls and handling double submits on the back end [F17]. Both allow narrow exceptions (e.g. preventing a double booking).
- **No server-side dedup for a form that replaces itself with a success state.** After success the form is gone (or reset behind a "Send another" button), so a second submit is a deliberate new one; the button is disabled while sending. Idempotency keys are for operations where a duplicate costs money or data (payments, orders, record creation). A contact form needs only its rate limit and honeypot. **[A]**
- **Disable only while submitting**, with a visible progress state (spinner and label), or when the action is genuinely unavailable and the button's label says why ("Already in cart"). The server operation is idempotent regardless; the button is not the guard.
- **Anti-bot verification (CAPTCHA-style challenges and similar) never asks the user to press the button again.** **[A]** If the button is pressed before the check has finished, the form remembers the press, shows a progress state ("Verifying…" on the button, disabled), and sends by itself the moment the token arrives. A message that says "wait, then press again" pushes the machine's work onto the person. The token is single-use: reset the widget after every attempt, success or failure; one press = one send. If the check cannot load, the widget's own alert says so and the page offers another way to reach the owner.
- **A failed send says why.** Distinguish at least: no connection, rate limit (429), payload too large (413), verification failed (403), server error (5xx); each with a one-sentence reason and what to do next. Never the bare "Something went wrong". **[A]**
- **Browser validation is off: `<form noValidate>`.** GOV.UK also adds `novalidate` [F13]. Reasons (partly the author's): the browser's bubbles speak the browser's language rather than the page's, cannot be styled, vanish on scroll and skip the error summary. The app renders every message. [F15] documents the constraint-validation API that `noValidate` bypasses.
- **On a failed submit, take the user to the first problem.** After the error messages have rendered, focus the first invalid field and scroll it into view clear of sticky headers (`scroll-padding-top` on `html`; see `mobile-layout`).
  - Short forms (one screen or so, one section): focus the first invalid field. **[A]**
  - Long or multi-section forms: show an **error summary** at the top. Heading "There is a problem", one link per error with the same wording as the field message, focus moved to it. [F11][F13]
  - Deviation to know: GOV.UK says to show the summary for *every* validation error, even a single one [F11]. This skill reserves it for long forms because focusing the field itself is the shorter path on a short form. A team following GOV.UK strictly may always show the summary.
  - Multi-page flows re-rendered by the server: prefix the page `<title>` with "Error: ". [F13]
- **Legal, financial or data-changing submissions** are reversible, checked, or confirmed before they are final (WCAG 3.3.4, Level AA: at least one of the three). A review step before payment is the usual form. [F4]

## 8. Checkboxes, radios and consent

- The whole label is the hit area: the `<input>` sits inside the `<label>` (or is linked with `for`). The box itself follows the mobile target-size rules.
- **Consent boxes are never pre-ticked**, and an unticked required consent is an error like any other (see `validation-and-errors.md` §5), not a disabled submit button.
- Radios have a sensible default only when one exists; never pre-select an answer that commits the user (a paid option, a subscription).

## 9. After submit

- **Success is shown in place** of the form (or on the next page), with a heading that states what happened and what comes next; focus moves to it. Toasts only confirm small, reversible actions. **[A]**
- A long form keeps a **local draft** so a closed tab or a crash does not lose the work: never for passwords, payment details or bank numbers. The draft is cleared on success. **[A]**
