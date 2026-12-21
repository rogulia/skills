# 7. Reviewing an existing suite

Run the admission test (admission-test.md) on each check. For each one that fails it: delete it, or move it to the
layer where it is meaningful (layers.md).

- Record the removal in the project's own docs only if the reason is non-obvious.
- Prefer removing a bad check over loosening it; a loosened check is still noise **[A]**. Reason: a weakened
  threshold or a widened tolerance keeps the maintenance cost and the false sense of coverage, and removes the
  signal.
- Audit when CI has been red for a reason that turned out to be bookkeeping. That is the signal the suite has a check
  that fails question 1 or 2.

## Procedure

1. List the checks per layer (pre-commit, CI, pre-release, post-deploy).
2. For each, write one line: what breaks, for whom, if it is ignored (question 1). No line, no check.
3. Mark checks whose red result is cured by regenerating or re-committing a file (question 2).
4. Mark checks that went red during ordinary edits in the last few weeks without a product defect (question 3).
5. Delete or move the marked checks; keep a short note only for non-obvious removals.
6. Do not delete a check that guards a real contract just because it is inconvenient; fix its cause (usually
   determinism or isolation) instead.
