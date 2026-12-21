# Typography, navigation, long lists (§10–11)

Source tags `[M#]` resolve in [sources.md](sources.md). `[A]` = author's recommendation.

## 10. Typography and content on small screens

- **Body text 16px** (1rem); secondary text rarely below 13px; nothing under 12px in quantity (Lighthouse flags
  pages where ≥ 40% of text is < 12px). [M65][M66]
- **Line length ≤ ~75 characters** on wide screens (`max-width: 65ch`), comfortable line-height (~1.5 for
  body). [M67]
- **Contrast** 4.5:1 body text, 3:1 large text and UI components/focus indicators (WCAG 1.4.3, 1.4.11). Phones
  are read outdoors; do not design to the minimum. [M68]
- **Survive 200% text size and user text spacing** (WCAG 1.4.4, 1.4.12): no fixed-height text containers
  (buttons, chips, cards); use `min-height` and padding; nothing clips when line-height is 1.5× and letter
  spacing 0.12×. [M4][M69]
- **Translated strings are longer:** short UI strings grow 200–300% in some languages, and German, Finnish,
  Hungarian compounds do not break. Buttons and tabs use `min-width`, wrap, and have `overflow-wrap: anywhere`
  as a fallback; test the longest locale at 320–360px. [M70]
- **Tables:** keep data tables in their own horizontal scroll container with a visible cue and, where useful, a
  sticky first column; or reformat rows as cards/accordions on phones. Never shrink the text to make a table
  fit. [M11][M71]

## 11. Navigation and sticky chrome

- **[A] The phone menu is a hamburger icon with no text label.** Author's recommendation: users recognise the
  icon, and a "Menu" label competes for the ~270px a phone header has next to the logo and the cart. The button
  still has an accessible name (`aria-label` in the page's language), a ≥ 44px hit area, and stays visually
  distinct from the logo. The research on hamburger discoverability [M72][M73][M74] points the other way
  (visible labels and tab bars are more discoverable), so a destination that must be seen without opening the
  menu (the main purchase path) gets its own entry point on the page, not a text label on the icon. Teams that
  prefer a labelled button have the research on their side.
- **Every multi-pane layout collapses** at phone width (viewport-and-layout.md §2).
- **Sticky header budget:** keep it short (one row), opaque, not animated; consider hide-on-scroll-down /
  show-on-scroll-up; question whether it needs to be sticky at all. Stacked sticky layers (header + banner +
  sticky toolbar + cookie bar) can leave half a landscape screen for content. [M75]
- **Back works:** closing an open overlay via Back is expected on Android; the mechanism is in
  dialogs-and-scroll-lock.md §12. A step, filter state or detail view that feels like navigation gets its own
  URL, so Back, refresh and share work without tricks. [M76]
- Keep primary actions reachable without stretching to the top corners; do not over-engineer "thumb-zone
  heat-maps" (the evidence is weaker than their popularity). [M77]

### 11.1 [A] Long lists: show all, "Show more" or pages, never automatic infinite scroll

Author's recommendation. Why: infinite scroll (items load by themselves as the user nears the end) makes the
footer and everything after the list unreachable, loses the user's place on Back, cannot be shared at a
position, grows the DOM without bound, and gives crawlers nothing to follow. [M121][M122][M123][M124] Google
tried continuous scrolling in its own results (mobile 2021, desktop 2022) and returned to explicit "more"
controls in 2024. [M125] "Show more" keeps the footer reachable and loads only what the user asked for;
numbered pages suit finding and comparing. [M121][M126] Reasonable teams still ship infinite scroll for some
feeds; the last table row says when and with what safeguards.

| List | Pattern |
| --- | --- |
| Fits in 3–4 screens | Show everything; no control at all. [M127] |
| Public collection (blog/article index, listing, catalogue grid) | **"Show more"**, variant A or B below |
| On-site search results, dashboard and admin tables, archives, logs | **Numbered pages** (links) |
| Activity feed | "Show older" button; new items are not inserted by themselves, a "Show N new" button instead |
| Infinite scroll | Only as a recorded team decision, for a signed-in, non-indexed, homogeneous feed with nothing after it, and only with the whole checklist in [M123] (Back to the same place, a way past it, a switch to pages, bounded DOM) |

**"Show more", variant A: the whole list is in the server HTML** (a list small enough for one response,
roughly up to 150 items; every item link is then crawlable without pagination URLs):

- The server renders all items; after hydration the client shows the first batch (e.g. 12–24) and hides the
  rest.
- The control is a real `<button>` with the count in its label or next to it ("Show 12 more · 36 of 109").
  Nothing loads without a press.
- Keep the number of revealed items in `history.state` (`replaceState`) and restore it on Back, so returning
  from an item lands where the user was.

**"Show more", variant B: larger or data-driven lists:** each `?page=N` is a server-rendered page with only its
own items, a URL declaration pointing to itself and a crawlable `<a href>` to the next page (see the
`seo-geo-optimization` skill on pagination and duplicate-URL handling). The "Show more" control is that link, intercepted by
JavaScript to append the next page in place and `replaceState` the URL to `?page=N`. Landing on `?page=N`
directly shows that page with a "Show previous" link at the top. After ~10 appended pages the control navigates
instead of appending (bounded DOM).

**Both variants:**

- On success, insert a small visible divider ("Posts 13–24 of 109") with `tabindex="-1"` and move focus to it,
  so keyboard and screen-reader users continue at the new items; do not also announce the same thing in a live
  region (double announcement). Where the layout cannot hold a divider (a masonry grid spreads new items across
  columns), focus the first new item's link instead and keep the count ("36 of 109 posts shown") in a
  `role="status"` line next to the control. [M128][M129]
- After the last batch, remove the control and show "All 109 posts shown"; focus never falls to `<body>`.
- On a failed load keep the control, show the error next to it and allow a retry.
- New cards reserve their space (media-performance-preferences.md §13); no smooth scrolling under
  `prefers-reduced-motion`.

**Numbered pages:** `<nav aria-label="Pagination">` with `<a href>` links, `aria-current="page"`, visible
"Previous"/"Next" text; on phones only current, previous/next and first/last with ellipses; the page number in
`<title>`; a filter or sort change resets to page 1; page, sort and filter live in the URL. [M126][M127]
