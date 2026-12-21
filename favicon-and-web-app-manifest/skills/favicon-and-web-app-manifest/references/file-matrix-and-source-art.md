# File matrix and source art

Covers sections 3 and 4 of the skill: the standard file set, source structure, composition rules and export quality.
Tag `[A]` = the author's recommendation, not a platform requirement.

## 3. File matrix

The names below are the standard for a **new** project, not a reason to rename working URLs.
`android-chrome-192x192.png` is a historical generator name, not a platform-mandated name.

| Public file | Size | Purpose | Status in this skill |
| --- | --- | --- | --- |
| `/favicon.svg` | square viewBox | Scalable tab icon; may switch with the theme | Required when a vector mark exists |
| `/favicon.ico` | frames 16x16, 32x32, 48x48 | Compatibility, tabs and clients that look for a root favicon | Required |
| `/favicon-96x96.png` | 96x96 | Stable raster candidate for search and large browser surfaces | Required |
| `/apple-touch-icon.png` | 180x180 | iOS/iPadOS Web Clip | Required; opaque |
| `/icon-192.png` | 192x192 | Ordinary app icon, `purpose: "any"` | Required |
| `/icon-512.png` | 512x512 | Large ordinary app icon, `purpose: "any"` | Required |
| `/maskable-icon-192.png` | 192x192 | Adaptive launcher icon | Required; `purpose: "maskable"` |
| `/maskable-icon-512.png` | 512x512 | Large adaptive launcher icon | Required; `purpose: "maskable"` |
| `/site.webmanifest` | JSON | Site/app metadata | Required in the standard set |
| `/favicon-16x16.png`, `/favicon-32x32.png` | 16, 32 | Extra exact raster candidates | On demand; not needed on top of the ICO |
| `/safari-pinned-tab.svg` | monochrome SVG | Compatibility with certain Safari pinned tabs | Per the support matrix |
| Other Apple sizes / splash screens | per device | Special support | Only for a confirmed need |

"Required" here means required by this skill's standard set [A], not by a spec: a favicon does not require a manifest,
and a manifest does not make a site an offline app.

If the approved source is raster only, do not "make an SVG" by embedding a PNG in `<image>`: keep the raster baseline
and record explicitly that no true vector exists.

A 512 maskable has practical value, and the 192/512 pair makes the delivery uniform. Do not claim that a specification
requires exactly **two maskable PNGs**: that is this skill's choice [A]. The ordinary PNGs stay separate candidates even
when an SVG and a maskable exist.

An OG image, a social avatar, a notification badge and a favicon are different artifacts. Do not use a 1200x630 OG
image as an icon, and do not load the favicon set into `<head>` through preload. (See also the `og-image` skill.)

## 4. Source preparation and small sizes

### 4.1 Source structure

A recommended structure [A]; in a monorepo the runtime files belong to the specific web workspace:

```text
docs/brand/icons/
  README.md
  favicon.svg
  app-icon.svg
  maskable-icon.svg
  exports/
    favicon-1024.png
    app-icon-1024.png
    maskable-icon-1024.png
scripts/
  generate-favicons.py
public/
  favicon.svg
  favicon.ico
  favicon-96x96.png
  apple-touch-icon.png
  icon-192.png
  icon-512.png
  maskable-icon-192.png
  maskable-icon-512.png
  site.webmanifest
```

The brand `README.md` records: the source of the mark, rights/licence, colours, optical adjustments, the
editor/exporter and its version, the generation command, and the environments checked. Sources and exported files
are kept in version control unless the project has another accepted asset pipeline. Do not hook an external
generator into every production build for static icons.

### 4.2 Composition

- Use the mark or a specially agreed monogram. A full name and a tagline are almost always unreadable at 16 px.
- Look at 16, 20, 24 and 32 CSS px at 100% scale first, then at 48/96. A beautiful enlarged preview does not replace
  this check.
- Keep the characteristic silhouette. Remove details only within the brand guide.
- Judge stroke thickness, gaps and optical centring after rasterization. The centre of the bounding box is not always
  perceived as the centre of mass.
- Check on white, near-black and neutral grey backgrounds. A transparent black mark can vanish on a dark tab; a white
  one on a light tab.
- Do not add a caption, drop shadow, 3D effect or a thin frame without a basis in the brand.
- Do not stretch a rectangular logo into a square. Place the mark proportionally on a square canvas and check the
  empty margins.
- For a very dense mark a separately drawn 16 px / 32 px variant is acceptable. It is a deliberate optical-size
  version, not automatically a different logo.

Do not invent a false universal "accessibility contrast threshold for a favicon". Contrast and recognizability are
checked practically; interface accessibility requirements are not replaced by a made-up norm for a logo in a tab.

### 4.3 Export quality

**Vector:** square `viewBox`, explicit colours, self-contained paths; text converted to outlines. No external fonts,
page CSS variables, linked images, scripts or `foreignObject`. `currentColor` from the site DOM does not carry over to
a standalone SVG favicon.

**Raster:** PNG, sRGB, a source of sufficient resolution (the generation example below uses at least 1024x1024), no
accidental ICC conversions, no extra canvas, no semi-transparent fringe from wrong compositing. Generate each size from
the large source, not as a chain 512 -> 192 -> 180 -> 96 -> 16.

Do not run an optimizer blindly: after it, compare colours, transparency, the media query and the look at 16 px.
A few saved bytes matter less than a vanished element of the mark.
