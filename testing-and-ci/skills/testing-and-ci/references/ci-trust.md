# 5. Keeping CI trustworthy

- **Red means act.** A red main branch is fixed or reverted the same day. Never merge or commit on top of an
  unexplained red. ("Same day" is **[A]**; the principle that a red main blocks further work is widely shared.)
- **No flaky tests.** A test that fails intermittently is quarantined within a day, fixed within a week, or deleted.
  Retries that hide flakiness are not a fix. The 1-day and 1-week limits are **[A]**: they are the author's chosen
  numbers; teams may choose other limits, but should pick explicit limits rather than leaving flaky tests in place
  indefinitely. Quarantine means taken out of the blocking path and tracked, not ignored.
- **Determinism.** Pin the clock, randomness and network in tests. A test whose result depends on the calendar date
  or on a live service is a bug in the test.
- **Fail messages say what to do.** An assertion names the broken behaviour and the likely cause, not just
  `expected X to be Y`.
- **One failure, one signal.** Do not let one root cause turn several tests red; assert the invariant once, at the
  layer that owns it.
- **No test exists to be regenerated.** If the cure for a red check is "run script, commit output", fix the design:
  move it to the pre-release layer (layers.md) or delete it (what-to-test.md).

## Agent behaviour

- When asked to make CI pass, do not skip, loosen, add retries to, or mark advisory a failing check to get green.
  Find the cause; if the check itself fails the admission test, say so and propose deleting or moving it.
- When a check is red for an unrelated, pre-existing reason, report it; do not mix its fix into the current change.
