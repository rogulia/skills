---
name: code-review
description: Correctness-only code review of a diff, pull request or finished change, ending in an APPROVE, REVISE or BLOCK verdict. Use when asked to review code for bugs, regressions or "is this right", before merging or declaring a task done, or when a change touches money, billing, tax, quotas, tenants, ownership, identity or any value that decides who is charged, what they get and at what rate. Includes the fail-first rule (a silent default in place of a missing business value is a defect and must throw), checks for swallowed errors, missing boundary validation, non-idempotent or non-transactional writes, and a severity-ranked finding format. This is a correctness review, not a security audit, not a style or formatting review and not a test-strategy or product review.
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: author-method
---

# Code review (correctness)

A review that answers one question: **is this change correct?** It produces a verdict about correctness and a ranked
list of findings. Everything else (exploitability, style, product policy, release decision) is out of scope and is
handed over, see [references/boundaries.md](references/boundaries.md).

**Basis.** This skill is the author's method, not an official standard. Rules tagged `[A]` are the author's own
recommendation. Rules tagged `[W]` are widely used engineering practice with no single source. Where reasonable teams
differ, the text says so. A team's recorded decision overrides any rule here; deviations should be recorded.

## Where the rest lives

| Topic | File |
|---|---|
| Fail-first rule, code shapes, cosmetic exception, example findings | [references/fail-first.md](references/fail-first.md) |
| Approved defaults, project invariants, what to do when one is missing | [references/invariants-and-approved-defaults.md](references/invariants-and-approved-defaults.md) |
| Correctness bug-class checklist | [references/bug-classes.md](references/bug-classes.md) |
| Finding format, severities, verdict rules, report layout, examples | [references/findings-and-verdict.md](references/findings-and-verdict.md) |
| What the reviewer does not decide and who gets the hand-off | [references/boundaries.md](references/boundaries.md) |

## Procedure

1. **Read the project's own review rules first** `[A]`. Look for contributor or agent guidance files, a review
   section, a list of approved defaults, an invariants document (money, billing, tax, limits, tenancy) and the gates
   the project requires. They take precedence over this skill. See
   [invariants-and-approved-defaults](references/invariants-and-approved-defaults.md).
2. **Establish intent** `[W]`. Read the PR description, linked issue or task statement. State in one line what the
   change is supposed to do. If intent cannot be established, that is a finding (`REVISE`), not a guess.
3. **Read the whole diff, then the surrounding code** `[W]`. For each changed function, read its callers and callees
   enough to know the inputs it really receives and what depends on its outputs. A diff alone hides broken callers,
   removed guards and changed contracts.
4. **Classify each changed value** `[A]`. Is it a business field (decides who is billed, what they receive, where,
   at what rate) or cosmetic? Apply [fail-first](references/fail-first.md) to business fields.
5. **Walk the bug classes** `[W]` in [bug-classes](references/bug-classes.md): swallowed errors, wrong boundaries,
   missing validation, non-idempotent or non-transactional writes, concurrency, null and empty handling, off-by-one,
   time and units, changed contracts.
6. **Check tests against the change** `[W]`: is the new behaviour and the failure path covered, or is the test only
   exercising the happy path? Missing tests are reported, not authored by the reviewer.
7. **Record findings** in the format in [findings-and-verdict](references/findings-and-verdict.md): severity, place,
   what is wrong, why it matters here, the fix.
8. **Hand off** anything outside correctness (security exploitability, UX, API contract policy, product rules) to its
   owner instead of ruling on it.
9. **Give the verdict** `APPROVE | REVISE | BLOCK`, about correctness only. The decision to release stays with the
   people who own the release.

## Core rules

- **Correctness only.** The verdict does not move because of naming, formatting, taste or an unrelated risk.
- **The reviewer checks invariants, does not author them** `[A]`. A required invariant that is not written anywhere is
  a `REVISE` and a question to the owner. Do not derive the business rule from the code under review: that makes the
  code its own specification.
- **Fail-first on business fields** `[A]`. A silent default in place of a missing business value is a defect. The
  code must throw (or surface an explicit error higher up). When in doubt whether a field is business or cosmetic,
  treat it as business.
- **Cosmetic UI defaults are excluded** `[A]`: placeholder label, sort order, spacing token and similar optional
  presentation values.
- **A recorded, approved default is not a defect** `[A]`. An intentional-looking default that is written nowhere is a
  question to the owner, not a finding. Do not re-report approved defaults on every review: it trains readers to
  ignore the gate.
- **Evidence over suspicion** `[W]`. Each finding points at a place and says how it fails. If you cannot show how it
  fails, say it is a question, not a defect.
- **Do not review what you cannot see.** If the diff depends on code or config not provided, say so and limit the
  verdict to what was checked.

## Verdict

| Verdict | Meaning |
|---|---|
| `APPROVE` | No correctness defects found in what was reviewed. Minor findings may remain. |
| `REVISE` | At least one important correctness defect, or a required invariant or intent is missing. Fix and re-review. |
| `BLOCK` | The change is wrong in a way that can corrupt data, charge or pay wrongly, or break a critical path. Must not ship as is. |

The report lists findings grouped as **critical, important, minor, missing tests**, then the verdict. Details and
examples: [findings-and-verdict](references/findings-and-verdict.md).

## Position and where practice differs

- Fail-first on business fields is a strict position. Some teams prefer a documented default for resilience. This
  skill's position: a default is acceptable only when it is recorded as intentional; an unrecorded default on a
  business field is a defect because a wrong country, currency or rate fails silently and is found by the customer.
- Mixing a security audit into a correctness review is common. This skill keeps them apart so the verdict stays
  interpretable; see [boundaries](references/boundaries.md). For test design see the testing-and-ci skill; for
  review of visual or layout consistency see visual-consistency and mobile-layout.
