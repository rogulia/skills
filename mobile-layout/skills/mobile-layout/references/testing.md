# Testing mobile layout (§16)

Source tags `[M#]` resolve in [sources.md](sources.md).

## 16.1 Widths and conditions

| Width | Why |
| --- | --- |
| **320** | WCAG Reflow floor; small/old phones; 400% zoom of a 1280px window |
| **360, 384** | Common Android (360×800 is among the most used screens) |
| **390 / 393** | Common iPhone / Pixel |
| **414, 430** | Largest phones (414×896 is the most used mobile screen in StatCounter, Aug 2026) |
| **768** | Small tablets, large phones in landscape, a common breakpoint edge |
| **Landscape ~844×390** | Short height: sticky chrome, modals, keyboard |

Plus: **200% text size**, **the longest shipped locale**, **dark mode**, **keyboard open** on every form.
[M108][M11]

## 16.2 What DevTools device mode cannot show

It is Chromium, not iOS Safari; no real on-screen keyboard; no real safe-area insets or notch; no dynamic
toolbar, so `vh`/`svh`/`dvh` differences are invisible; host fonts and rendering; mouse events, not touch.
Google calls it a "first-order approximation" and recommends real hardware. [M109]

## 16.3 Real devices

- **iPhone:** Safari Web Inspector (iPhone: Settings → Safari → Advanced → Web Inspector; Mac: Develop menu →
  device → page). Needs a Mac; the iOS Simulator works the same way. [M110]
- **Android:** Chrome remote debugging (`chrome://inspect#devices`, USB debugging on). [M111]
- Cloud device labs fill the gaps for devices nobody owns.
- **Screen readers:** smoke-test the critical flows with VoiceOver (iOS) and TalkBack (Android): order, labels,
  sticky UI not trapping or hiding focus.

## 16.4 Automated checks (run per route, at 320 / 375 / 414, in CI where possible)

The script is also in this folder as [overflow-check.js](overflow-check.js). Paste it into the console or
evaluate it from Playwright at each width. It reports sideways page scroll, elements outside the viewport,
collapsed (zero-width) fields, inputs under 16px, targets under 24px, and a bad viewport meta.

```js
(() => {
  const vw = document.documentElement.clientWidth
  const issues = []
  if (document.documentElement.scrollWidth > vw) issues.push(`page scrolls sideways: ${document.documentElement.scrollWidth} > ${vw}`)
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect()
    if (!r.width && !r.height) continue
    if (r.right > vw + 0.5 || r.left < -0.5) issues.push(['overflow', el])
    if (el.matches('input:not([type=checkbox],[type=radio],[type=hidden]),textarea,select')) {
      if (r.width < 40) issues.push(['collapsed field', el, r.width])
      if (parseFloat(getComputedStyle(el).fontSize) < 16) issues.push(['input < 16px (iOS zoom)', el])
    }
    // Links inside running text are exempt from 2.5.8: review these hits, don't auto-fail them.
    if (el.matches('a,button,[role=button],input,select,textarea') && (r.width < 24 || r.height < 24))
      issues.push(['target < 24px', el])
  }
  const vp = document.querySelector('meta[name=viewport]')?.content ?? 'MISSING'
  if (!/width=device-width/.test(vp) || /maximum-scale|user-scalable\s*=\s*no/.test(vp)) issues.push(`viewport: ${vp}`)
  return issues
})()
```

- **Playwright:** use `devices[...]` descriptors (`isMobile`, `hasTouch`, viewport, DPR); Playwright's WebKit is
  not branded Safari, so it catches layout bugs, not every iOS quirk. Visual-regression baselines are generated
  and compared in one pinned environment. [M112][M113][M114]
- **Lighthouse ≥ 12:** tap targets moved to the Accessibility `target-size` audit (axe, WCAG 2.5.8); viewport
  and font-size audits live under Best Practices; the PWA category was removed; Lighthouse 13 replaced many
  performance audits with "insights", so update CI parsers. [M115][M116]
- **axe:** `meta-viewport` and `target-size` rules. [M5][M117]
- Automated checks do not replace one manual pass per release on a real iPhone and a real Android phone
  through the critical flows (sign-up, onboarding, checkout/booking, the main form), keyboard open.
