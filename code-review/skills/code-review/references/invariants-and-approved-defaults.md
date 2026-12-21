# Invariants and approved defaults `[A]`

Author's method.

## Read the project's rules first

Before reviewing, look for, and read:

- contributor or agent guidance files in the repository root and any file they reference for review;
- a code-review section, if one exists;
- a list of **approved defaults**;
- an **invariants document** for money, billing, tax, limits, tenancy and permissions;
- the gates the project requires (checks that must pass).

These take precedence over this skill. A team's recorded decision overrides a rule here; where the review finds that
a recorded decision is itself wrong, report it as a question to the owner, do not silently ignore it.

## The reviewer checks invariants, does not author them

An invariant is a rule that must always hold (for example "an invoice total equals the sum of its lines", "every
query is scoped to the caller's tenant", "a refund never exceeds the paid amount").

- Verify the change against the invariants that are written down.
- If a needed invariant is **not** written down, return `REVISE` and ask the owner to state it. Do not infer the
  business rule from the code under review: the code would then be reviewed against itself.
- Suggesting that an invariant be recorded is fine; deciding what it is, is the owner's job.

## Approved defaults

A default on a business field is not automatically a defect. Some are correct by design. But the intent must be
**recorded** (in the project's rules or invariants document), not merely claimed in a comment or a conversation.

| Situation | Action |
|---|---|
| Default is recorded as approved | Do not report it. Re-reporting trains readers to ignore the gate. |
| Default looks intentional but is recorded nowhere | Raise it to the owner as a **question**, not a finding. |
| Default is unrecorded and clearly accidental | Report as a fail-first defect. |

## Missing project rules

If the repository has no review rules, say so in the report, apply this skill's defaults, and limit claims to what
can be verified from the code and tests in front of you.
