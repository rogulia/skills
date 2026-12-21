# Testing & CI skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (Claude Code, Codex and others) one
test-and-CI discipline: **a check exists only if its failure is a reason to stop and investigate a real problem.**
It tells the agent when to add a test, what not to test, which pipeline layer a check belongs in, how to keep CI
trustworthy, and how to prune an existing suite.

**Why it's different**
- **An admission test, not a coverage target.** Three questions decide whether a check may be added at all.
- **Deletes noise.** Bookkeeping tests, duplicates of the formatter or linter, snapshot pins and metric gates are
  named and rejected; reviewing a suite means deleting or moving checks, not loosening them.
- **Layered.** Pre-commit, CI on push, pre-release, post-deploy: each check goes in the earliest layer where it is
  meaningful and fast.
- **Honest about its basis.** This is the author's method, not an industry standard. Contested positions are tagged
  `[A]` with the reason, and where reasonable teams differ the skill says so.

**Contents:**
- `skills/testing-and-ci/SKILL.md`: the rules and the index.
- `skills/testing-and-ci/references/`: admission test, what to test and not, layers, CI trust rules, classifier
  (corpus) suites, reviewing an existing suite.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for Claude Code, Codex,
Cursor or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
