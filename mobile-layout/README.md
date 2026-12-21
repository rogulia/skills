# Mobile layout skill for AI agents

An [Agent Skill](https://agentskills.io/specification) that gives your AI agent (Claude Code, Codex, Cursor and
others) one baseline for how web pages and web apps behave on phones: viewport, layout, overflow, the on-screen
keyboard, safe areas, touch, forms, typography, navigation, dialogs, media, performance and testing.

**Why it's different**
- **Sourced rules.** About 130 numbered sources (MDN, web.dev, Chrome for Developers, WebKit, W3C WCAG 2.2
  Understanding documents, Apple HIG, GOV.UK, NN/g, Baymard, Playwright, Lighthouse), checked on 2026-09-28.
  Every rule carries its source tags; community-observed behaviour is labelled as such.
- **Honest about opinions.** Rules tagged `[A]` are the author's own recommendations (for example "no automatic
  infinite scroll", "icon-only hamburger"), each with its reason, not official requirements.
- **Catches the real bugs.** The most common mobile failures, in order: sideways scroll, inputs under 16px,
  `100vh` shells, sticky bars under the keyboard, modals with no Close button, hover-only actions.
- **Testable.** A per-route automated check script, a width and condition matrix, a real-device procedure and a
  checklist.

**Contents:**
- `skills/mobile-layout/SKILL.md`: the rules in compressed form and the index.
- `skills/mobile-layout/references/`: the details:
  - viewport meta, mobile-first layout, horizontal overflow, viewport units;
  - keyboard, sticky UI, safe areas;
  - touch targets, gestures, forms on mobile;
  - typography, navigation, long lists and pagination;
  - dialogs, sheets, scroll lock;
  - images, media, fonts, performance, user preferences;
  - testing, with a runnable check script (`overflow-check.js`);
  - stack notes, common mistakes, the checklist, and the source list.
- `plugin.json` makes the folder a portable [Agent Plugin](https://agent-plugins.org).

**Install:** see the [repository README](../README.md#install-only-the-skills-you-need) for Claude Code, Codex,
Cursor or a plain folder copy.

**Maintained by** [Iurii Rogulia](https://iurii.rogulia.fi).

License: [CC BY 4.0](../LICENSE).
