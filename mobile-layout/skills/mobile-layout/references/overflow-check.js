// Mobile layout check. Paste into the browser console, or evaluate from Playwright at each width
// (320 / 375 / 414, plus landscape). Returns an array of issues; an empty array means clean.
// Review hits: links inside running text are exempt from the WCAG 2.5.8 target size rule.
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
    if (el.matches('a,button,[role=button],input,select,textarea') && (r.width < 24 || r.height < 24))
      issues.push(['target < 24px', el])
  }
  const vp = document.querySelector('meta[name=viewport]')?.content ?? 'MISSING'
  if (!/width=device-width/.test(vp) || /maximum-scale|user-scalable\s*=\s*no/.test(vp)) issues.push(`viewport: ${vp}`)
  return issues
})()
