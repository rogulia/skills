# Code review (correctness) skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI coding agent a
repeatable procedure for reviewing a diff for **correctness only**: does the change do what it claims, on every input
it will actually meet. It is not a security audit and not a style review.

**Why it's different**
- **Fail-first on business fields.** A silent default in place of a missing country, currency, rate, tenant or owner
  is treated as a defect and must throw. The skill lists the code shapes that give it away and the exact finding to
  write.
- **The reviewer checks invariants, it does not invent them.** Project rules are read first; a missing invariant is a
  `REVISE` and a question to the owner, never a rule inferred from the code under review.
- **Narrow, honest scope.** One verdict (`APPROVE | REVISE | BLOCK`) about correctness. Security, tests strategy, API
  contracts, browser behaviour and product policy are handed to their owners.
- **Usable format.** A step list, a severity-ranked finding format with generic examples, and a checklist of
  correctness bug classes.
- **Honest about basis.** Rules tagged `[A]` are the author's own method; the general checklist is common
  engineering practice, not a cited standard.

**Contents:**
- `skills/code-review/SKILL.md`: scope, procedure, fail-first rule, verdict, and the index.
- `skills/code-review/references/`: the details:
  - the fail-first rule with code shapes and examples;
  - approved defaults and project invariants;
  - the correctness bug-class checklist;
  - the finding format, severities and example findings;
  - the reviewer's boundaries.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for supported agents
or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
