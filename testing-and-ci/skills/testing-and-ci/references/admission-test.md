# 1. The admission test

Before adding a check (a test, a CI step, a pre-commit hook), answer all three questions. If any answer is "no", do
not add it.

1. **What breaks, for whom, if this goes red and is ignored?** A user-facing bug, wrong money, leaked data, a broken
   deploy, a silently wrong result. "A file is stale", "a number differs", "a process was skipped" is not an answer.
2. **Can a red result be fixed by fixing the product, not by regenerating an artifact?** If the only cure is
   re-running a script and committing its output, the check is bookkeeping, not a test.
3. **Does it stay green during ordinary work on the thing it guards?** A check that fails every time someone edits a
   fixture, a manifest, a lockfile or a snapshot teaches everyone to expect red and to fix it mechanically. That is
   how real failures get dismissed.

## Notes

- Basis **[A]**: this three-question test is the author's own framing. The underlying observation (checks that are
  routinely red get ignored, so real failures get dismissed with them) is common engineering experience; the
  strictness of the rule (a "no" means do not add) is the author's choice.
- Where reasonable teams differ: some teams deliberately keep generated-file freshness checks (for example "the
  committed API schema matches the code") because the check protects a consumer. Such a check passes question 1 if
  the consumer breakage is real and named, but it still has to survive questions 2 and 3; if it routinely fails
  during normal work, make regeneration automatic (a hook or CI step that produces the file) rather than a red gate.
