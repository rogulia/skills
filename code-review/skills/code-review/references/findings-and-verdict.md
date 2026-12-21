# Finding format, severities and verdict

Finding format and severity levels are the author's method `[A]`; the practice of citing a place, a failure and a
fix is common `[W]`.

## Finding format

Each finding has:

1. **Severity**: Critical, Important, Minor, or Missing test.
2. **Place**: file and line, or function.
3. **What is wrong**: the concrete failure, ideally with the input that triggers it.
4. **Why it matters here**: the consequence in this system.
5. **Fix**: the smallest correct change, or the question to the owner.

If you cannot show how it fails, label it **Question**, not a defect.

## Severity

| Severity | Meaning | Typical examples |
|---|---|---|
| Critical | Wrong money, data corruption or loss, wrong-tenant data, broken critical path | Silent currency default on a charge; non-atomic balance update; missing tenant filter |
| Important | Wrong result on a realistic input, or unhandled failure that loses an operation | Swallowed error that reports success; missing boundary validation; non-idempotent webhook handler |
| Minor | Correct on realistic inputs, fragile or misleading | Off-by-one on an unreachable bound; unclear error message |
| Missing test | Behaviour or failure path not covered | No test for unknown country |

## Verdict rules `[A]`

- `BLOCK`: any Critical finding.
- `REVISE`: any Important finding, or a required invariant or statement of intent is missing.
- `APPROVE`: no Critical or Important findings in what was reviewed. Minor findings and missing tests are listed and
  do not block.
- The verdict covers correctness only and only what was reviewed. State what was not reviewed.

## Report layout

```
Intent: <one line>
Reviewed: <files / diff scope>; not reviewed: <anything>
Critical: ...
Important: ...
Minor: ...
Missing tests: ...
Out of scope (handed off): <one line each>
Questions for the owner: ...
Verdict: APPROVE | REVISE | BLOCK
```

## Example findings (generic)

> **Critical** `billing/charge.ts:88`: `currency: order.currency ?? "EUR"`. An order created through the import path
> has no currency and is charged in EUR whatever the customer agreed. Currency is a business field. Fix: throw if
> `order.currency` is missing; add a test for an order without currency.

> **Important** `webhooks/payment.ts:31`: the handler inserts a payment row on every delivery. Payment providers
> deliver webhooks at least once, so a retry creates a duplicate row and a second confirmation email. Fix: a unique
> key on the provider's event id and insert-or-ignore; test delivering the same event twice.

> **Important** `api/orders.ts:57`: `try { await save(order) } catch (e) { return { ok: true } }`. A failed save is
> reported as success. Fix: log and rethrow, or return the error; cover with a test where `save` rejects.

> **Important** `inventory/reserve.ts:20`: reads `stock`, checks `stock >= qty`, then writes `stock - qty`. Two
> concurrent requests can both pass the check and oversell. Fix: a single conditional update
> (`UPDATE ... SET stock = stock - :qty WHERE stock >= :qty`) and check the affected row count.

> **Minor** `ui/Badge.tsx:9`: `label ?? "-"`. Cosmetic placeholder, outside the fail-first rule. No action.

> **Question** `shipping/zone.ts:14`: `zone ?? "EU"` looks like a deliberate fallback but is not recorded in the
> project's rules. Is it an approved default? If yes, please record it; if not, it should throw.
