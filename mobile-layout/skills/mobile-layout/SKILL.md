---
name: mobile-layout
description: "One baseline for how web pages and web apps behave on phones, built from MDN, web.dev, WebKit, W3C WCAG 2.2 and other public sources. Use when building, reviewing or fixing responsive or mobile layouts: viewport meta, designing from 320px, horizontal overflow and sideways scroll, flex/grid min-width bugs, iOS input zoom and 16px inputs, 100vh vs svh/dvh, on-screen keyboard and sticky bars, safe areas and notches, touch target size, hover-only UI, gestures, mobile form fields (inputmode, autocomplete, OTP), hamburger navigation, modals, bottom sheets, scroll lock and Back behaviour, infinite scroll vs Show more, responsive images, fonts, Core Web Vitals on mobile, Tailwind/Next.js mobile setup, and testing on real iPhone and Android devices."
license: CC-BY-4.0
metadata:
  author: Iurii Rogulia
  source: https://iurii.rogulia.fi
  version: "1.0.0"
  verified: "2026-09-28"
  basis: mixed
---

# Mobile layout

One baseline for every surface a person can open on a phone: marketing pages, sign-in, onboarding, dashboards,
public pages, checkout. Not only the pages someone labelled "mobile".

**The one sentence:** design at 320 CSS px first and let the layout grow; nothing may scroll sideways, nothing
the user types into is under 16px, nothing important depends on hover, and no sticky bar, keyboard, notch or
home indicator may cover what the user is working on, verified on a real iPhone and a real Android phone, not
only in DevTools.

**Basis (read this first).** Sourced rules carry source tags `[M1]`…`[M129]`; each resolves to a public URL in
`references/sources.md` (MDN, web.dev, Chrome for Developers, WebKit, W3C WCAG 2.2 Understanding documents,
Apple HIG, GOV.UK, NN/g, Baymard, Playwright, Lighthouse, StatCounter), checked 2026-09-28. Rules tagged `[A]`
are the author's own recommendation, not an official standard; each states why, and where reasonable teams
differ it says so. Behaviour reported by practitioners but not documented by a vendor is marked *community*.
Browser-support statements are as of the check date: re-verify before relying on them.

## Where the details live

Section numbers (§) are shared across files. Read only the file the task needs.

| § | Topic | File |
|---|---|---|
| 1–4 | Viewport meta, mobile-first layout, horizontal overflow, viewport units | [references/viewport-and-layout.md](references/viewport-and-layout.md) |
| 5–6 | On-screen keyboard, sticky/fixed UI, floating chat button, safe areas | [references/keyboard-sticky-safe-areas.md](references/keyboard-sticky-safe-areas.md) |
| 7–8 | Touch targets, hover, pressed state, gestures | [references/touch-and-gestures.md](references/touch-and-gestures.md) |
| 9 | Forms on mobile: 16px inputs, keyboards, autofill, OTP, errors | [references/forms.md](references/forms.md) |
| 10–11 | Typography, tables, navigation, long lists (Show more, pagination) | [references/typography-navigation-lists.md](references/typography-navigation-lists.md) |
| 12 | Dialogs, sheets, Back, scroll lock | [references/dialogs-and-scroll-lock.md](references/dialogs-and-scroll-lock.md) |
| 13–15 | Images, media, fonts, Core Web Vitals, user preferences | [references/media-performance-preferences.md](references/media-performance-preferences.md) |
| 16 | Test widths, real devices, automated check, tooling | [references/testing.md](references/testing.md), [references/overflow-check.js](references/overflow-check.js) |
| 17 | Next.js, Tailwind, plain CSS notes | [references/stack-notes.md](references/stack-notes.md) |
| 18–19 | 25 common mistakes, the checklist | [references/mistakes-and-checklist.md](references/mistakes-and-checklist.md) |
| 20 | Sources `[M1]`–`[M129]` | [references/sources.md](references/sources.md) |

**For a review or audit:** run the check script (§16.4) at 320 / 375 / 414, then go through §19.

## 0. How to apply

- The rules are universal. A team records only its **decisions and accepted deviations** (breakpoint scale, a
  component that legitimately needs a fixed layout) with the reason, in its own docs. A team's recorded
  decision overrides the corresponding rule; record every deviation.
- A design system that owns form controls, buttons and layout primitives implements these rules **in the
  primitive**, once (e.g. the 16px rule lives in the input class, not in every form).
- "Phone" = a viewport narrower than the project's first breakpoint (typically 640px). "Touch" = a coarse
  primary pointer, which includes tablets.
- Neighbouring skills own their topics: `forms` (structure, validation, error placement), `seo-geo-optimization`
  (mobile-first indexing, parity, Core Web Vitals as a ranking input), `visual-consistency`, `testing-and-ci`.

## Rules in brief

### Viewport and layout (§1–4)
- Viewport meta is exactly `width=device-width, initial-scale=1`. Never `maximum-scale`, `minimum-scale`,
  `user-scalable=no` (WCAG 1.4.4). `viewport-fit=cover` only with safe-area padding. [M1][M3][M4][M5][M6]
- Base styles for the narrowest screen, `min-width` layers upward; works at 320px with no two-dimensional
  scroll (WCAG 1.4.10); every multi-column shell has a phone form; container queries for components; fluid type
  with `clamp()` and `rem` bounds, never pure `vw`; never lock orientation. [M11][M12][M13][M15]
- **Invariant:** `document.documentElement.scrollWidth === clientWidth` at every width ≥ 320px. Fixes: `min-width:
  0` on flex children, `minmax(0, 1fr)` in grids, wrap `nowrap` labels, `overflow-wrap: anywhere` for long
  strings, `max-width: 100%` on media, wide tables in their own scroll region. No `overflow-x: hidden` on
  `html`/`body`. Never truncate statuses, prices, errors or actions with ellipsis. [M16][M17][M19][M20][M21]
- `100vh` is the large viewport: use `svh` (default), `dvh` (shells that must track the visible area), `lvh`
  (gap-free backgrounds). The on-screen keyboard changes no viewport unit. [M7][M22]

### Keyboard, sticky UI, safe areas (§5–6)
- The keyboard shrinks only the visual viewport; fixed bars do not follow it. Do not pin interactive bars to
  the bottom of a form; keep a bar above the keyboard with `visualViewport`, VirtualKeyboard API only as an
  enhancement. [M7][M24][M25]
- Focused fields, anchors and errors never sit under sticky UI (WCAG 2.4.11): `scroll-padding` / `scroll-margin`
  sized to the sticky header and bar. [M26][M27]
- `[A]` A floating chat/support button keeps its corner free: page ends scroll clear of it, other layers lift
  it or avoid it. Reason: it must never cover content users need.
- Every bottom-anchored element adds `env(safe-area-inset-bottom)`; `html`/`body` have a background colour.
  [M6][M28][M29][M30]

### Touch and gestures (§7–8)
- Targets ≥ 24×24 px (WCAG 2.5.8); aim for 44×44 (48 on Android-heavy products); grow the hit area, not the
  visual. [M31][M32][M33][M34]
- Hover is an enhancement: wrap hover styles in `@media (hover: hover) and (pointer: fine)`; no hover-only
  information or actions; hover menus also open on tap; visible `:active`; act on `click`, not `touchstart`.
  [M35][M36][M37][M39][M40]
- Every swipe/drag/pinch has a single-tap alternative; no custom edge swipes. [M42][M43]

### Forms (§9)
- Every text-entry control ≥ 16px computed font size on phones, or iOS zooms on focus (*community*). Fix it in
  the input primitive, never with `maximum-scale`. [M45][M46]
- Right `type`/`inputmode`/`autocomplete`/`enterkeyhint`; no `type="number"` for codes, prices, phones; OTP is
  one paste-able field with `autocomplete="one-time-code"`. [M47]–[M55]
- One column, visible label (placeholder is not a label), submit button never disabled-until-valid,
  idempotent server side. [M56][M57][M59][M64]
- `[A]` Validate on submit, then re-validate fields in error as they are fixed; on a failed submit focus the
  first invalid field, clear of sticky UI. Reason: avoids premature and stale errors; teams differ on blur
  validation. [M60][M61][M62][M63]

### Typography, navigation, lists (§10–11)
- Body 16px; contrast 4.5:1; survive 200% text size and text spacing; no fixed-height text containers; test the
  longest locale; tables scroll in their own container. [M4][M65][M68][M69][M70][M71]
- `[A]` Icon-only hamburger with an accessible name and a ≥ 44px hit area; a must-see destination gets its own
  entry point. Research favours visible labels: this is a space trade-off. [M72][M73][M74]
- Sticky header: one row, opaque, short; stacked sticky layers can eat a landscape screen. [M75]
- `[A]` Long lists: show all if it fits 3–4 screens; "Show more" for public collections; numbered pages for
  search, admin and archives; never automatic infinite scroll except a recorded exception with the full
  safeguard checklist. [M121]–[M129]

### Dialogs (§12)
- Use `<dialog>` + `showModal()`; every overlay has a **visible Close**; tap-outside and swipe are extras.
  [M78][M79][M80]
- `[A]` Back closes overlays through `CloseWatcher` (feature-detected), never extra `history.pushState`
  entries; content that needs its own Back gets a real URL. [M118][M119]
- Robust iOS scroll lock (`position: fixed` body, ref-counted, restore position) tested on a real iPhone; an
  overlay taller than the screen scrolls as a whole; portal overlays above sticky chrome. [M81][M82]

### Media and performance (§13–15)
- Reserve space for every image/embed; `srcset` + accurate `sizes`; LCP image never lazy, `fetchpriority="high"`;
  WOFF2 fonts with a metric-matched fallback. [M83]–[M91]
- Mobile Core Web Vitals at p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Lab tests with mobile throttling; field
  data has no iOS or logged-in coverage, so run your own RUM. [M92]–[M98]
- Respect `prefers-reduced-motion`; declare `color-scheme`; set `theme-color`. [M104][M105][M106]

### Testing (§16)
- Widths 320, 360/384, 390/393, 414/430, 768, landscape ~844×390; plus 200% text, longest locale, dark mode,
  keyboard open on every form. DevTools device mode is a first-order approximation only. [M108][M109]
- Run the check script per route at 320 / 375 / 414; one manual pass per release on a real iPhone and a real
  Android phone through the critical flows. [M110][M111][M112]

## Stack notes (§17)
Next.js: configure viewport only via `export const viewport`. Tailwind: unprefixed = phone; fixed arbitrary
widths are the usual overflow source; `[A]` `hoverOnlyWhenSupported` on v3 and a `minmax(0, 1fr)` base for
template-less grids. Details in `references/stack-notes.md`.

## Finding format for a review

For each defect: route and width; rule (§ and `[M#]`/`[A]`); evidence (script output, screenshot, device);
fix; the check that proves it. Mark whether the rule is sourced or `[A]` so the team can weigh it.
