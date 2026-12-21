# Forms skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (Claude Code, Codex and others) one
consistent set of rules for building web forms: layout, labels and hints, when to validate, where an error appears and
what it says, what the submit button does, where focus goes after a failed submit, and how it is wired for assistive
technology.

**Why it's different**
- **Sourced where it can be.** Rules carry tags pointing to WCAG 2.2 Understanding documents, the W3C forms tutorial,
  the GOV.UK Design System, Nielsen Norman Group, Baymard, MDN and others. Each source was re-read against the rule
  that cites it.
- **Honest about the author's choices.** Where the sources disagree (validate on submit or on blur, one error
  summary or none, `required` attribute or not), the skill picks one behaviour, tags it `[A]` and says where the
  established guidance differs.
- **Operational.** A decision order for validation, a React pattern with focus handling, a "most common mistakes" list
  and a per-form checklist including a 320 px with-keyboard test.
- **Stack-neutral.** Works for any framework; the React example is generic.

**Contents:**
- `skills/forms/SKILL.md`: core rules and the index.
- `skills/forms/references/`: the details:
  - structure, field types, required and optional;
  - when to validate, where errors go, what they say;
  - submitting, anti-bot checks, focus handling, consent and after-submit;
  - accessibility wiring and the React pattern;
  - common mistakes, the per-form checklist, sources and a source-verification table.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for Claude Code, Codex,
Cursor or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
