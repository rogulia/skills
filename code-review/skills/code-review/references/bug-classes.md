# Correctness bug-class checklist `[W]`

Widely used engineering practice, not a cited standard. Walk each class for every changed function. Report only
what you can show to fail; otherwise ask a question.

## 1. Error handling
- Errors swallowed with no log and no rethrow.
- `catch` too broad: hides a whole class of failure (for example a timeout treated like "not found").
- Error converted into a success value or an empty result.
- Cleanup missing on the failure path (open handles, partial writes, locks not released).
- Retry without a limit, or retry of a non-idempotent action.

## 2. Boundary validation
- Untrusted input used without validation at the system edge: user input, external API responses, webhooks, files,
  queue messages.
- Validation only on the client, none on the server.
- `any`, unchecked cast or type assertion used to get past a real type mismatch on untrusted data.
- Parsing that accepts malformed input and produces a partly filled object.

## 3. Writes and state
- Critical write that is **not idempotent** where the trigger can repeat (retries, webhooks, at-least-once queues):
  duplicates a charge, email or row. A uniqueness constraint or dedup key is the usual fix.
- Multi-step write that is **not transactional**: a failure in the middle leaves inconsistent data.
- Read-modify-write in application code where concurrent requests can interleave: lost update. Prefer one atomic
  conditional update or a lock.
- State transition not checked against the current state (for example paying an already-cancelled order).
- Authorisation or tenant scoping done after the object is fetched rather than inside the query.

## 4. Business-critical values
- Silent defaults on business fields: see [fail-first](fail-first.md).
- Money as floating point; amount without its currency; summing different currencies.
- Rounding done at the wrong stage, or inconsistent rounding between display and charge.

## 5. Edge inputs
- null, undefined, empty string, empty list, zero, negative numbers, very large values.
- Off-by-one in ranges, pagination, slicing, inclusive versus exclusive bounds.
- Unicode and case: comparing or keying on text that is normalised differently.
- Division by zero, integer overflow, NaN propagation.

## 6. Time and units
- Time zones and daylight saving; "start of day" computed in the wrong zone.
- Local versus UTC mixing; timestamps compared as strings.
- Units mixed: seconds versus milliseconds, cents versus whole currency units, bytes versus kilobytes.

## 7. Contracts and callers
- Changed signature, return shape or meaning with callers not updated.
- A guard, check or default removed by the diff, with no replacement.
- Behaviour change hidden in a refactor (a "pure" move that alters order of operations).
- Feature flag or config path left inconsistent between the on and off states.

## 8. Concurrency and async
- Missing `await`, unhandled promise rejection, fire-and-forget that must complete.
- Shared mutable state across requests or workers.
- Check-then-act race (check a condition, then act on it, without holding it).

## 9. Tests (report, do not author)
- New behaviour and its failure path not covered.
- Test asserts what the code does rather than what it should do (it would pass with the bug).
- Mocks hide the part under test.
