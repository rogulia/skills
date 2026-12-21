# Forms on mobile (§9)

Source tags `[M#]` resolve in [sources.md](sources.md). `[A]` = author's recommendation. Form structure,
validation timing, error placement and submit behaviour in depth: the sibling skill `forms`. The bullets below
are the phone-specific headline.

## 9.1 No input under 16px

- **iOS Safari zooms the page into a focused `input`, `select` or `textarea` whose computed font size is under
  16px**, and the user has to pinch back out (*community-documented; no Apple/WebKit document states the
  threshold, but it reproduces reliably*). [M45][M46]
- **Rule: every text-entry control, including selects and search boxes inside dropdowns, has a computed font
  size ≥ 16px on phones.** Implement it in the design system's input primitive (e.g. 16px below the first
  breakpoint, the desktop size above), and in any control that sets its own size (`text-base sm:text-sm` in
  Tailwind). Inline `font-size` on a control is 16px or more.
- **Never** fix it with `maximum-scale=1` (viewport-and-layout.md §1).

## 9.2 Right keyboard, right autofill

- **`type`:** `email`, `tel`, `url`, `search` where they fit; they bring the right keyboard and semantics.
  [M47][M48]
- **Not `type="number"`** for prices, codes, OTPs, card/account/phone/postal numbers: scroll-wheel increments,
  rounding, exponent notation, dropped leading zeros, poor assistive-tech support. Use `type="text"
  inputmode="numeric"` (integers) or `inputmode="decimal"` (amounts) and validate yourself. Keep
  `type="number"` only for true small incrementable quantities. [M47][M49]
- **`autocomplete` on every field that has a token** (`name`, `given-name`, `email`, `tel`, `street-address`,
  `address-line1`, `postal-code`, `country`, `organization`, `cc-*`, `username`, `current-password`,
  `new-password`, `one-time-code`). It is also WCAG 1.3.5. Never `autocomplete="off"` on sign-in fields. [M50]
- **OTP field:** one input, `type="text" inputmode="numeric" autocomplete="one-time-code"`, accepts a pasted
  code. Split digit boxes that cannot take a paste are a barrier (WCAG 3.3.8). Never block paste or password
  managers. [M51][M52]
- **`enterkeyhint`** (`next`, `done`, `go`, `search`, `send`) on multi-step and search inputs. [M53]
- **`autocapitalize="none"`, `autocorrect="off"`, `spellcheck="false"`** on usernames, codes, slugs, handles,
  promo codes and other technical `type="text"` fields. [M54][M55]

## 9.3 Layout, labels, errors

- **One column, visible label above each field.** Placeholder is never the label (it disappears on typing,
  often fails contrast, is mistaken for a value). [M56][M47]
- **The submit button stays enabled.** A disabled "Continue" that only lights up once the form is valid is the
  classic mobile dead end: the missing field is often below the fold, the button gives no reason, and a tap
  does nothing. [M57][M58][M59]
- **[A] Validation timing:** validate on submit; after the first failed submit, re-validate each field in
  error as the user fixes it and clear its error on the keystroke that fixes it. Never flag a fresh field while
  it is being typed. Format checks that are unambiguous (e.g. an invalid phone) may run on blur. Reason: this
  avoids both premature errors and stale ones; Baymard's inline-validation testing is the closest evidence.
  Teams differ on blur validation. [M60][M61][M62]
- **[A] On a failed submit, move the user to the problem:** focus the first invalid field (the app does this;
  browser validation bubbles are not the error UI, see the `forms` skill) and make sure it lands clear of
  sticky UI (keyboard-sticky-safe-areas.md §5). Long forms may add an error summary at the top that receives
  focus and links to each field (GOV.UK pattern). The error text sits next to the field, in the page's language,
  says how to fix it, and keeps what the user typed. [M61][M63]
- **Double submit:** after a valid submit, disable the button *with* visible progress (spinner/label) and
  **always** make the server operation idempotent; the button is not the guard. [M59][M64]
- Size fixed-width fields to their data (postcode, code) but never wider than the container.
