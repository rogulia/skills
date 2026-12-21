# 2. What is worth testing / 3. What is not

## 2. Worth testing

- Behaviour users or other systems depend on: API contracts, auth and authorization, tenant isolation, money and
  limits (idempotency, atomic updates), state transitions, parsing of untrusted input.
- Regressions of real bugs: every fixed production bug gets a test that fails without the fix.
- Failure paths at boundaries: timeouts, upstream errors, malformed input, partial failure. Assert the outcome the
  caller sees, not that a mock was called.
- Domain correctness measured against ground truth (a labelled corpus), with the verdict asserted, not the
  implementation.

## 3. Not worth testing

- **Bookkeeping about artifacts** **[A]**: that a generated report exists, that its digest matches another file, that
  a changelog or evidence file is present for the current version, that a file is formatted a certain way when a
  linter or pre-commit hook already enforces it.
  - Reason: the failure cannot indicate a product defect, and the cure is regenerating the file (admission
    questions 1 and 2).
  - Where teams differ: if an artifact is a contractual or regulatory deliverable, a presence check at release
    time (pre-release layer, see layers.md) can be legitimate.
- **Duplicates of a tool that already gates the commit** (formatter, linter, type-checker, secret scanner). The tool
  is the gate; a test restating it is a second, noisier copy.
- **Snapshot-style pins of values that change by design** (counts, lists, whole generated files).
- **Implementation details**: private function calls, call order, exact log text, anything a safe refactor would
  break without changing behaviour.
- **Pass-rates and metrics as a gate** **[A]**. Record them as data; gate on specific cases that must not regress.
  - Reason: a threshold on an aggregate gets adjusted when it fails, which turns the gate into noise; a named case
    that must keep passing cannot be argued with.
  - Where teams differ: some teams gate on aggregate quality (for example a minimum benchmark score) and accept the
    threshold-tuning risk; if you do, record who may change the threshold and why.
