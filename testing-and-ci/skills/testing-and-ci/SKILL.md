---
name: testing-and-ci
description: A test and CI discipline in which every check must be able to mean "stop and investigate". Use when deciding whether to add, keep, move or delete a test or CI check; when designing a test strategy or CI pipeline (pre-commit, CI on push, pre-release, post-deploy); when CI is red, flaky or noisy; when a check keeps failing during ordinary work (snapshots, generated files, manifests, evidence files); when reviewing or pruning an existing test suite; or when testing a classifier or detector against a labelled corpus.
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  basis: author-method
---

# Testing & CI: every check must be able to mean "stop and look"

**Basis.** This skill is the author's method. It cites no external standard. Rules tagged **[A]** are the author's own
recommendation, with the reason given; they are defensible positions, not consensus, and a team may reasonably choose
otherwise. Untagged rules are widely shared engineering practice, stated here without a source. A team's recorded
decision overrides any rule below; record the deviation.

**The one sentence.** A test or CI check exists only if its failure is a reason to stop and investigate a real
problem. A check that goes red during normal work, or that guards a number nobody acts on, is deleted or moved, not
tolerated.

## Where the rest lives

| § | Topic | File |
|---|---|---|
| 1 | The admission test: three questions before adding a check | [references/admission-test.md](references/admission-test.md) |
| 2–3 | What is worth testing, what is not | [references/what-to-test.md](references/what-to-test.md) |
| 4 | Layers: pre-commit, CI on push, pre-release, post-deploy | [references/layers.md](references/layers.md) |
| 5 | Keeping CI trustworthy: red main, flaky tests, determinism, messages | [references/ci-trust.md](references/ci-trust.md) |
| 6 | Classifier and corpus suites: truth vs recording, holdout | [references/classifier-suites.md](references/classifier-suites.md) |
| 7 | Reviewing and pruning an existing suite | [references/suite-review.md](references/suite-review.md) |

## 1. Admission test (summary)

Before adding a check, answer all three. A "no" means do not add it.

1. **What breaks, for whom, if this goes red and is ignored?** Needs a real consequence (user-facing bug, wrong
   money, leaked data, broken deploy, silently wrong result). "A file is stale" is not an answer.
2. **Can a red result be fixed by fixing the product, not by regenerating an artifact?** If the only cure is
   re-running a script and committing its output, it is bookkeeping, not a test.
3. **Does it stay green during ordinary work on the thing it guards?** A check that fails whenever someone edits a
   fixture, manifest, lockfile or snapshot trains everyone to expect red and fix it mechanically.

## 2–3. Test / do not test (summary)

Test: contracts users or systems depend on (API, auth, tenant isolation, money and limits, state transitions,
untrusted input parsing); a regression test for every fixed production bug; failure paths at boundaries asserting the
outcome the caller sees; domain correctness against ground truth.

Do not test: artifact bookkeeping; duplicates of tools that already gate the commit; snapshot pins of values that
change by design; implementation details; pass-rates or metrics as a gate **[A]**.

## 4. Layers (summary)

| Layer | Runs | Contains | Budget |
|---|---|---|---|
| Pre-commit | every commit | formatter, linter, type-check, secret scan on staged files | seconds |
| CI on push/PR | every push | build, fast offline suite, anything that can block a merge | minutes |
| Pre-release | once, at release | slow corpus runs, release evidence, integration against real services | as needed |
| Post-deploy | after deploy | health and smoke probes | seconds |

Put a check in the **earliest** layer where it is both meaningful and fast. Produce release artifacts at release time;
do not re-validate them on every commit. Advisory (`continue-on-error`) checks need a named owner and a removal date
**[A]**.

## 5. CI trust (summary)

- Red means act: a red main branch is fixed or reverted the same day; never build on an unexplained red.
- No flaky tests: quarantine fast, then fix or delete; retries that hide flakiness are not a fix. The time limits
  (1 day / 1 week) are **[A]**.
- Determinism: pin clock, randomness, network.
- Failure messages say what to do. One root cause, one signal.
- No test exists to be regenerated.

## 6. Classifiers (summary)

Separate adjudicated truth from a recording of past output; gate on truth, use the recording only for blast radius.
Keep a holdout that is read, never tuned against. Flag duplicates instead of silently dropping them. Read the diff
against the recording before calling a detection change finished.

## 7. Reviewing a suite (summary)

Apply the admission test to each check. If it fails: delete it, or move it to the layer where it is meaningful.
Prefer removal over loosening **[A]**. Audit when CI went red for a reason that turned out to be bookkeeping.

## How an agent should apply this

- Before writing a new test or CI step, run the three admission questions and state the answer to the first one.
- When a check fails, first decide whether it is a real signal; if the cure is "regenerate and commit", propose
  moving or deleting the check rather than regenerating by habit.
- When asked to "make CI green", do not loosen, skip or retry a check to get there; find why it is red.
- Do not weaken or delete a check silently: say which check, which admission question it fails, and what replaces it.
