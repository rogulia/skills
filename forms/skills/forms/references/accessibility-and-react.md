# Accessibility wiring, security pointer, React pattern (§10–12)

Source tags `[F#]` are listed in [checklist-and-sources.md](checklist-and-sources.md). `[A]` marks the author's own recommendation.

## 10. Accessibility wiring

- `<label for>` on every control; `<fieldset>/<legend>` for groups. [F9]
- On error: `aria-invalid="true"` on the control and `aria-describedby` pointing at the hint **and** the error message (hint id first). Remove both when the error is fixed. [F19][F20]
  - Set `aria-invalid` only as a result of validation, not on an empty required field before the user tries to submit [F19].
  - MDN's `aria-invalid` page names `aria-errormessage` as the attribute for linking the message; `aria-describedby` is used here instead as the more widely supported way to expose the text (the author's choice, **[A]**). Either works if tested with a screen reader in the target browsers.
- Do not announce every keystroke. Error messages are reached by focus (see `submitting-and-after.md` §7), not by a live region that fires while the user types. A status message that appears without a focus change (e.g. "Saved") uses `role="status"` (WCAG 4.1.3). [F8]
- A visually hidden "Error:" prefix inside each message helps screen-reader users when the message is read out of context. [F10]

## 11. Security and abuse

Validate and size-limit every field on the server; rate-limit and add a honeypot to public forms; never echo server internals in a message. Client validation is a convenience, never a control. [F13]

## 12. Stack notes: React

A generic pattern for client-validated forms. Names are placeholders.

```tsx
type Field = "name" | "email" | "message"; // keys in on-page order

// 1. Errors are derived from the current values on every render ...
const liveErrors: Partial<Record<Field, string>> = getFieldErrors(values);
// 2. ... but shown only for fields that failed a submit (§4).
const [erroredFields, setErroredFields] = useState<ReadonlySet<Field>>(new Set());
const errorFor = (f: Field) => (erroredFields.has(f) ? liveErrors[f] : undefined);

const handleSubmit = (e: FormEvent) => {
  e.preventDefault();
  const failed = Object.keys(liveErrors) as Field[];
  if (failed.length > 0) {
    setErroredFields(new Set(failed));
    // 3. After React has rendered the messages, move to the first problem (§7).
    requestAnimationFrame(() => {
      const el = document.getElementById(FIELD_IDS[failed[0]]);
      if (el === null) return;
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    return;
  }
  // ... submit
};
```

- `<form noValidate>`; controls keep `required` for semantics.
- Put the message component between label/hint and control; one `FieldError` primitive per product.
- If a utility-class CSS framework is used, an error border that must beat the base border class uses a single, predictable utility (or an important modifier). No competing `border-*` utilities in the same class list.
- Messages are keys in the source locale when the product is localised; plural and placeholder rules follow the i18n setup.
- **Testing in a browser:** dismiss any overlay that covers the submit button on a 320 px viewport (a cookie banner, for example), wait for hydration, and submit with a real click. A synthetic `requestSubmit()` before hydration performs a native GET submit and navigates away. If the served page shows old labels, check that your edits are still on disk before debugging.
