# Internal linking skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (Codex, Cursor and others) one
clear method for deciding **which pages may link to which** on a site that mixes conversion pages with search and
marketing pages.

**Why it's different**
- **One rule, stated plainly.** Links flow inward: supporting pages (landings, FAQ, blog, comparisons) link to target
  pages (sign-up, pricing, product, checkout). Target pages do not link back out to supporting pages.
- **Honest about its basis.** This is the author's own method, not an official standard. The skill says so, gives the
  reasons, and notes where practitioners differ.
- **Navigation is for users.** Header and footer slots are decided by what a visitor wants, not by what would help a page rank.
- **Orphans are a merit question.** An unlinked page is fixed by earning contextual links or by merging it, never by
  a navigation hack.
- **Checkable.** A short audit procedure and a self-check list turn the rules into findings.

**Contents:**
- `skills/internal-linking/SKILL.md`: the rules and the index.
- `skills/internal-linking/references/`: the details:
  - page classes and the direction rule, with the reasoning and where practitioners differ;
  - navigation chrome and orphan handling;
  - the audit procedure and checklist.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for Claude Code, Codex,
Cursor or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
