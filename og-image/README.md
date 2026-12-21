# OG image skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (Claude Code, Codex and others) a
complete method for social preview images (`og:image`, `twitter:image`): where the files live, how they are
generated, what is drawn on them, how they are wired into metadata and how they are verified.

**Why it's different**
- **Pre-rendered, not on request.** One 1200×630 image per indexable page, drawn by a script from one template at
  build time. At runtime it is a plain static file: no per-scrape CPU, no cold start for a bot.
- **Honest about evidence.** Every platform fact carries a confidence level: confirmed by a primary source,
  secondary-source only, or the author's own recommendation. Disputed facts (such as WebP support) are marked as such.
- **Brand recognition by position.** Logo, domain and title sit at fixed places in a safe zone on every image.
- **Marketing rules, not decoration.** Result over product, one message, proof over promise, an information gap the
  page really answers, and a different approach per page type.
- **Checkable.** Four automated tests, a manual validator routine, a diagnostics table and a new-project checklist.

**Contents:**
- `skills/og-image/SKILL.md`: core rules and the index.
- `skills/og-image/references/`: the details:
  - layout and build pipeline;
  - image specification (size, format, weight);
  - content and design of the image;
  - marketing principles and measurement;
  - metadata, serving and caching;
  - verification, diagnostics and checklist;
  - sources and confidence levels.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for Claude Code, Codex,
Cursor or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
