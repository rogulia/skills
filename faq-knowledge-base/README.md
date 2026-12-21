# FAQ & knowledge base skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (Claude Code, Codex and others) a
method for building an FAQ or knowledge base that works as a durable organic-search surface, not a support dumping
ground.

**Why it's different**
- **One question, one permanent URL.** Each question is its own page with an immutable slug, a separate internal id,
  and redirects instead of renames.
- **Full answer once, short answers elsewhere.** The main page carries the complete answer; every other surface
  (index, product pages, accordions, related questions) shows a deliberately written short answer plus a crawlable link.
- **One source of truth.** Index, detail pages, sitemap, metadata and any structured data are derived from one entry.
- **Honest about basis.** Only canonical-URL behaviour is tied to an official source (Google Search Central). The
  structure itself is the author's method and is labelled `[A]`. The skill also records that Google no longer shows
  FAQ rich results, so structured data is not a reason to build an FAQ.

**Contents:**
- `skills/faq-knowledge-base/SKILL.md`: rules and the index.
- `skills/faq-knowledge-base/references/`: URLs and ids; choosing and writing questions; surfaces and short answers;
  SEO packaging and canonicals; popularity and curation; the add/change/retire checklist.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for Claude Code, Codex,
Cursor or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
