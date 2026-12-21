# Visual consistency skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (Claude Code, Codex and others) a
method for keeping a site or app looking the same everywhere: every repeating visual value (radius, shadow,
spacing, type, color, z-index, durations) comes from a closed scale, and the scales are documented and policed.

**Why it's different**
- **Values come from a closed scale.** The skill does not dictate your values. It requires that scales exist, are
  closed (the config cannot produce off-scale values), have a recorded purpose per step, and are audited.
- **Author's method, labelled as such.** The structure is the author's synthesis of public design-system
  practice; only the contrast thresholds are tied to a standard (WCAG 2.1). Rules say which is which.
- **Stack-neutral.** Works with any CSS approach: CSS variables, a utility framework, CSS-in-JS, native tokens.
- **Operational.** Includes an illustrative scale, a step-by-step audit procedure, a change procedure and a
  new-project checklist.

**Contents:**
- `skills/visual-consistency/SKILL.md`: core rules and the index.
- `skills/visual-consistency/references/`: the details:
  - the scales (radius, spacing, shadow, z-index, type, color, borders);
  - an illustrative closed scale;
  - accessibility and component states;
  - governance and the audit procedure;
  - the new-project checklist and sources.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for Claude Code, Codex,
Cursor or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
