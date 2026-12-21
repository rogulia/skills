# Dialogs, sheets and scroll lock (§12)

Source tags `[M#]` resolve in [sources.md](sources.md). `[A]` = author's recommendation.

## 12. Dialogs, sheets and scroll lock

- **Use `<dialog>` with `showModal()`** (Baseline): top layer, inert background, Esc/close requests, focus
  return on `close()`. Custom modals must replicate: inert background, initial focus, focus return. [M78][M79]
- **Phones have no Esc key:** every dialog/sheet has a **visible Close button** (≥ 24px, ideally 44px) in
  reach, and supports Back. Tap-outside and swipe-down are extras, never the only way out. `closedby` is not
  supported in Safari: do not rely on it for light dismiss. [M76][M80]
- **[A] Back closes an overlay through the platform's close request, never through fake history entries.**
  Author's recommendation; the reasons are below.
  - A native `<dialog>` opened with `showModal()` (and a popover) gets it for free.
  - A custom modal, sheet or drawer registers a `CloseWatcher` while it is open and closes on its `close`
    event. Feature-detect it: Chromium (Chrome, Edge, Chrome for Android, Samsung Internet) and Firefox 149+
    ship it; Safari and iOS do not (caniuse, 2026-09). The same watcher also delivers Esc, so a separate Esc
    handler must be idempotent. [M118][M119]
  - Do **not** `history.pushState` an extra entry per open overlay. It fights client-side routers (the Next.js
    App Router handles every `popstate`), races with links inside the overlay, and leaves "dead" Back presses
    that return to the same page once the overlay has closed some other way.
  - Content that deserves its own Back, refresh and share behaviour (a photo, a record, a result opened over a
    list) gets a real URL (e.g. Next.js intercepting and parallel routes) instead of a modal.
  - Drawers also close on any route change (derive "open" from the path it was opened on, so the Back gesture
    that navigates away cannot leave it open on the next page).
  - On iOS there is no Back button; the edge swipe navigates history. That is accepted, because every overlay
    has a visible Close.
  - A dialog that deliberately demands explicit acknowledgement (a one-time notice, a key shown once) may skip
    the close request; it still has a visible Close or confirm button.
- **Sheet vs page:** bottom sheets for short contextual tasks; long or complex tasks get a full-screen view or a
  page. Never stack sheets. [M76]
- **Scroll lock on iOS:** `body { overflow: hidden }` alone leaks while the keyboard is open or the page is
  zoomed (WebKit bug 240860, open). Robust lock: `body { position: fixed; top: -<scrollY>px; width: 100% }`
  while open, restore the scroll position on close; `overscroll-behavior: contain` on the dialog's scroll area
  to stop scroll chaining. Test on a real iPhone, including an installed home-screen web app. [M81][M82]
  Implement it once, as a shared hook, with a reference count (a modal opened from a modal releases the lock
  only when the last one closes), and skip the scroll restore when the URL changed while locked (a link inside
  a drawer, or Back); otherwise the new page opens at the old page's offset.
- **An overlay taller than the screen scrolls as a whole.** The fixed overlay itself is the scroll container
  (`overflow-y: auto; overscroll-behavior: contain`) around a `min-height: 100%` centering wrapper, so the title
  and the Close button stay reachable on a small or landscape phone and with the keyboard open. A centred panel
  in a `display: flex; align-items: center` overlay without that wrapper is cut off at the top.
- **Overlays render above the site's sticky chrome.** Portal them to `<body>` with a z-index above the header;
  rendered in place they can end up inside a page-level stacking context and under the header.
- Dialog height: `max-height: 100dvh` minus safe areas, internal scrolling, actions visible without scrolling
  the whole dialog where possible.
