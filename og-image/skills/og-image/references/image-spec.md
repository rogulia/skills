# Image specification (§3, §4)

Tags: `[V]` primary source, `[2]` secondary only, `[A]` author's recommendation; see `sources.md`.

| Parameter | Value | Why |
|---|---|---|
| Size | **1200×630** (1.91:1) `[2]` | Common denominator of Facebook, LinkedIn, X, Telegram, WhatsApp, Slack, Discord. Facebook shows a large card at ≥ 600×315 `[2]`; 1200 leaves headroom for Retina |
| Format | PNG for graphics and text; JPEG (quality 82, mozjpeg) only if the frame is a large product photo and PNG exceeds the limit `[A]` | Crisp text. WebP and AVIF are not used by default (below) |
| Weight | **≤ 300 KB** target, **≤ 600 KB** hard CI limit `[A]` | Old data: WhatsApp did not show previews above ~300 KB `[2]`; current validity unconfirmed, cost of complying is zero |
| Colour | sRGB, solid opaque background; strip the alpha channel from the final PNG (`flatten()` or `removeAlpha()` in sharp), because resvg writes RGBA by default `[2]` | Transparency renders black or white depending on the platform |
| URL access | absolute `https://`, no redirect, no authentication, not blocked by `robots.txt` | Scrapers do not log in and fetch with one request |

The same file serves `og:image` and `twitter:image`. A separate 2:1 image for X is not made: X crops a few percent at the
edges of 1.91:1 `[2]`, and the safe zone (`content-and-design.md`) survives that `[A]`.

Related platform facts:

- WhatsApp link previews: width ≥ 300 px and aspect ratio no more than 4:1, otherwise a small preview. `[V]`
- Next.js file-convention limits (for those who use it anyway): `opengraph-image` 8 MB, `twitter-image` 5 MB,
  formats `.jpg/.jpeg/.png/.gif`. `[V]`

## One format per project

Default `.png`. If most pages have a product photo and PNG is steadily above 300 KB, the whole project uses `.jpg`.
Mixing formats within a project is forbidden by this method (the manifest and tests assume one extension).

## WebP for og:image: default is no `[A]`

The sources disagree and no platform documents it:

- Facebook and Messenger/WhatsApp accept WebP, by secondary data `[2]`.
- For LinkedIn there are complaints that WebP is not shown `[2]`.
- Reddit: in one test by the author, a link post whose site had a WebP `og:image` got a placeholder globe, while sites
  with PNG and JPEG got the picture; UTM parameters and post-body text did not matter. Single observation `[A]`.
- Telegram: unconfirmed either way.

The gain from WebP is small here (≤ 300 KB is reachable with PNG/JPEG), the loss is an empty preview for some
recipients. Allow WebP in a project only if all of these hold: (1) on the real domain you checked Facebook Sharing
Debugger, LinkedIn Post Inspector, X, Telegram, WhatsApp, Slack/Discord; (2) the result is recorded in the project's
documentation with a date; (3) the whole project moves to `.webp`. Photos displayed on the site itself in WebP are a
separate question; this rule concerns only `og:image`/`twitter:image`.
