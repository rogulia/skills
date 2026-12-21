# Fail-first on business fields `[A]`

Author's method. The reasoning: a missing business value that is silently replaced produces a plausible but wrong
result (wrong country, currency, rate, tenant) that nothing flags, so it is discovered by a customer or an
accountant. An exception is discovered by the first test or request.

## Business field

Any value that decides **who is billed, what they receive, and where or at what rate**: country, region, currency,
rate, price, amount, tax or VAT, plan or tier, quota, credits, tenant, owner, customer, user, and any value of
billing, invoicing or identity.

## The rule

For a business field, a silent default substituted for a missing value is a **defect**. If the value did not arrive,
the code must throw an explicit error (or surface an explicit error higher up the stack). It must not substitute.

## Code shapes that signal it

| Shape | Example |
|---|---|
| Nullish or falsy fallback | `x ?? "PL"`, `x ?? "USD"`, `x \|\| fallback`, `x ?? defaultRate` |
| Optional chain into a default | `shipment?.countryCode ?? "PL"` |
| Destructuring default | `{ country = "PL" }` |
| `default:` / `else` branch returning a business value for an unexpected case | `switch (plan) { ... default: return 0 }` |
| Map or ORM getter with a fallback | `rates.get(key, DEFAULT_RATE)`, `row?.currency ?? DEFAULT` |
| `catch` that swallows the error and returns a business value | `catch { return DEFAULT_TAX }` |

The same shapes exist in every language (`dict.get(k, default)`, `getOrDefault`, `COALESCE` in SQL, `|| 'x'`,
`unwrap_or(...)`). Look for the pattern, not the syntax.

## What to write for each hit

State: the place, the field, why a silent default is wrong here, and the fail-first replacement (a `throw`, or an
explicit error returned or raised higher up).

Example finding (generic):

> **Important** `pricing/tax.ts:42`: `const rate = rates[country] ?? 0.2`. The tax rate is a business field. A
> country missing from the table is billed at 20% with no signal. Replace with: if `rates[country]` is undefined,
> throw `Error("no tax rate for country " + country)`, and cover with a test for an unknown country.

## Cosmetic exception

Optional **presentational** values are outside the rule: placeholder label, sort order, spacing or colour token,
decorative icon. If it is unclear whether a value is business or cosmetic, treat it as business.

## When a default is legitimate

Some defaults are correct by design (for example, a documented fallback currency for a single-market shop). That is
valid only when the intent is **recorded** where the team keeps its rules; see
[invariants-and-approved-defaults](invariants-and-approved-defaults.md). An unrecorded default that looks
intentional is a question to the owner, not a finding.

## Where practice differs

Resilience-minded teams sometimes prefer a degraded default over an error on a hot path. This skill's position is
that for business fields the failure should be loud and early; the reasonable compromise is to fail the single
operation with a clear error (not the whole process) and alert on it.
