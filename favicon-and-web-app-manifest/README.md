# Favicon & web app manifest skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (Claude Code, Codex and others) a
complete, checkable procedure for site icons: the browser tab favicon, the Apple Touch Icon, ordinary and maskable app
icons, and the web app manifest, for any website and stack.

**Why it's different**
- **Separate compositions.** Tab icon, opaque Apple/app icon and opaque maskable icon are different drawings, not one
  logo resized.
- **Geometry done right.** The maskable safe zone is a circle with a radius of 40% of the side, not a square with 10%
  margins, with the formula and the pixel table.
- **Checked, not assumed.** Real file sizes and ICO frames, HTTP and Content-Type, CSP, the rendered head, and real
  devices, with runnable Python checks and a diagnostics table.
- **Honest about its basis.** Rules from specs and vendor docs carry a source tag and URL; the author's own
  recommendations are tagged `[A]` and are not presented as standards.

**Contents:**
- `skills/favicon-and-web-app-manifest/SKILL.md`: core rules, the quick route and the index.
- `skills/favicon-and-web-app-manifest/references/`: the details:
  - scope and project types;
  - the file matrix and source art;
  - maskable icons, Apple Touch Icon, SVG and dark theme;
  - tools and reproducible generation (a runnable Pillow script);
  - the manifest: identity, `display`, localization, multi-origin;
  - HTML linking and Next.js;
  - HTTP, CSP, caching and favicon in search;
  - verification, definition of done and diagnostics;
  - migration, rebranding and the task brief;
  - sources.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for Claude Code, Codex,
Cursor or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
