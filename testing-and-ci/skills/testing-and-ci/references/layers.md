# 4. Where a check runs

| Layer | Runs | Contains | Budget |
| ----- | ---- | -------- | ------ |
| Pre-commit | every commit | formatter, linter, type-check, secret scan on staged files | seconds |
| CI on push/PR | every push | build, the fast offline suite, anything that can block a merge | minutes |
| Pre-release | once, at release | slow corpus runs, release evidence, integration against real services | as needed |
| Post-deploy | after deploy | health and smoke probes against the deployed system | seconds |

## Rules

- A check goes in the **earliest** layer where it is both meaningful and fast. A slow check does not belong on every
  push; a release-only concern does not belong in the push suite.
- A release artifact (evidence, measurements) is **produced** at release time. It is not re-validated on every commit
  between releases.
- Advisory checks (`continue-on-error` or equivalent non-blocking mode) are allowed only with a named owner and a
  removal date **[A]**. Otherwise promote them to blocking or delete them. Reason: a permanently advisory check is
  read by nobody; the date forces the decision.
- Post-deploy probes are about the running system (is it up, does the key path respond), not a re-run of the test
  suite.

## Notes

- The layer budgets (seconds, minutes) are rules of thumb, not standards; set your own numbers, but keep the order:
  the further left a layer is, the faster and narrower it must be.
