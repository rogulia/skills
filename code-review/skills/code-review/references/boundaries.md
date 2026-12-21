# Reviewer boundaries `[A]`

Author's method. A correctness review stays narrow so the verdict means one thing.

The reviewer does **not** decide:

| Out of scope | Why | Hand off to |
|---|---|---|
| Business policy (what the rate should be, who qualifies) | A product or finance decision, not a code property | The product or business owner |
| Exploitability and security posture (injection, authorisation bypass, secrets, headers) | Needs threat modelling and attacker reasoning | A security review |
| Browser behaviour, layout, accessibility | Needs rendering and devices | Front-end or QA owner |
| API contract and versioning policy | A compatibility decision across consumers | The API owner |
| Test strategy and CI design | A project-wide quality decision | See the testing-and-ci skill |
| Style, naming, formatting | Taste, enforced by tooling | Formatter or linter, or a separate style pass |
| Release decision | Depends on risk appetite and schedule | The release owner |

A correctness reviewer may still **notice** such issues. Report them in one line as "out of scope, handed to X"
without ranking them or letting them change the verdict. The boundary is that the reviewer does not rule on them.

Where a correctness defect and a security defect coincide (for example, a missing tenant filter returns another
tenant's rows), report it as a correctness defect (the query does not do what it claims) and also flag it for the
security owner.
