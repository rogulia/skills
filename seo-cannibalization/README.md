# SEO cannibalization skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (any Agent Skills tool) a
short, practical method for keeping pages from competing with each other in search: who owns which query, how to
tell real cannibalization from harmless overlap, and how to fix it.

**Why it's different**
- **Intent first, not keyword overlap.** Two pages sharing words is normal; two pages answering the same intent is
  the problem. The skill tells the agent how to check this before changing anything.
- **Honest about its basis.** It is the author's working method, not an official standard. Every rule is labelled
  as sourced (with a Google documentation URL) or as the author's own position, with the reasoning and where
  practitioners differ.
- **Prevention before cure.** A gate to run before creating a new page, so cannibalization is not built in.
- **Fixes in the right order.** Separate the intents, or consolidate and redirect; `rel="canonical"` is not the
  tool for two genuinely different pages.

**Contents:**
- `skills/seo-cannibalization/SKILL.md`: the rules and the index.
- `skills/seo-cannibalization/references/`:
  - diagnosis from query-to-page data;
  - fixes, with a decision table;
  - the new-content gate and the target-vs-supporting page model.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for the supported tools
or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi). Want it applied to your site by a human?
[SEO/GEO audit](https://iurii.rogulia.fi/services/seo/audit).

License: [CC BY 4.0](../LICENSE).
