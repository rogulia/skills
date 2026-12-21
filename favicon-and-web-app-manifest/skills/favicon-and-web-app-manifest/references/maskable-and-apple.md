# Maskable icons, Apple Touch Icon, SVG and themes

Covers sections 5 and 6 of the skill. Source tags `[F1]`... refer to `sources.md`. `[A]` = the author's recommendation.

## 5.1 What maskable means

The OS may crop such an icon to a circle, squircle, rounded rectangle or another mask. The guaranteed safe zone is a
**circle centred on the image with a radius of 40% of the image side**. It is not a square with a 10% margin: the
corners of such a square lie outside the guaranteed circle. The rule is set by the specification; the background must
survive the removal of the outer area. [F1][F2]

| Canvas | Centre | Safe-zone radius | Diameter |
| --- | --- | --- | --- |
| 192x192 | (96, 96) | 76.8 px | 153.6 px |
| 512x512 | (256, 256) | 204.8 px | 409.6 px |
| 1024x1024 | (512, 512) | 409.6 px | 819.2 px |

For a meaningful point `(x, y)` on a square canvas of side `S`:

```text
(x - S/2)^2 + (y - S/2)^2 <= (0.4*S)^2
```

Conservative derivation: if the **whole square bounding box** of the mark must be guaranteed to fit in the circle, its
side must not exceed `0.8*S/sqrt(2) ~ 0.5657*S`. This is a sufficient constraint for a square mark, not a required
size for any emblem: a round or narrow composition may take more along one axis and still stay inside the circle.
(The derivation is the author's arithmetic from the circle rule.)

## 5.2 Layout rules [A]

1. Fill the whole square with an agreed opaque background. Every pixel of the final PNG has alpha = 255.
2. Draw no outer rounding, no transparent corners, no decorative "icon inside an icon".
3. Put every recognizable element inside the safe circle with a small visual reserve.
4. Let the background and non-essential decoration extend beyond the circle.
5. Prepare separate 192 and 512 exports and check both: rasterization changes the edges.
6. Run the minimum safe area and a variety of shapes in [Maskable.app](https://maskable.app/).
7. Check on an Android launcher: the mark is not cropped and does not look accidentally shrunk.

An ordinary favicon composition usually fills more of the canvas. If a mask is applied to it, the outermost elements
suffer; if a shrunken maskable is used everywhere, the tab icon becomes too small.

```json
{
  "src": "/maskable-icon-512.png",
  "sizes": "512x512",
  "type": "image/png",
  "purpose": "maskable"
}
```

`"purpose": "any maskable"` is syntactically valid. This skill prefers separate files and separate entries [A]; allow
the combined purpose only for a truly universal composition after visually checking both uses and recording the
project exception. [F3]

**Do not confuse** Safari's `rel="mask-icon"`, the manifest `purpose: "maskable"` and `purpose: "monochrome"`: they are
three different mechanisms. One does not replace another.

## 6.1 Apple Touch Icon

Ship a 180x180 PNG with `rel="apple-touch-icon"`. This is a practical common size; add other sizes only for a specific
device matrix. Apple describes choosing the most suitable size and looking for a root file when there is no explicit
link. [F4]

The author's rule [A]: an opaque square, background to the edges, without pre-cut rounded corners. Leave the outer
shape to the system; a brand drawing with its own rounding inside is acceptable. Do not just fill the transparent
corners of a previously rounded container with a random colour: prepare the source composition with the right margin.

The Apple icon does not have to inherit the 40% circle of maskable. Choose margins from how it actually renders; the
ordinary app composition can be used if it fits. Do not promise support for new iOS visual modes automatically: check the
current OS, including tinted/dark modes, if they are in the project's matrix.

## 6.2 SVG and dark theme

For a new project a good starting point [A] is a single SVG with its own colours and a fallback, recognizable even
without theme switching. An external SVG may use `prefers-color-scheme`; check the favicon specifically in the target
browsers. The site theme stored in localStorage is not the browser/OS theme. [F5]

A mechanism example only, not a finished brand mark:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <style>
    .mark { fill: #17324d; }
    @media (prefers-color-scheme: dark) {
      .mark { fill: #f5f7fb; }
    }
  </style>
  <path class="mark" d="M6 6h8v20H6zM18 6h8v20h-8z"/>
</svg>
```

The ICO/PNG must be a self-sufficient recognizable fallback. Generate them with an explicitly chosen palette rather
than hoping which theme the rasterizer picks. Do not assume `theme_color` repaints an image or an SVG.

## 6.3 What not to include automatically [A]

- `browserconfig.xml`, `msapplication-TileImage`, dozens of Windows tile sizes: only for a real legacy-support
  requirement.
- `apple-touch-icon-precomposed`: not a modern default.
- `apple-mobile-web-app-capable` and status-bar settings: do not add as part of an icon conversion; they control launch
  behaviour and the window and must be agreed with the chosen install experience.
- `orientation: "portrait"`: do not lock landscape without a product requirement.
- `display: "fullscreen"`: do not choose it just to remove the browser frame.
- `monochrome`: a separate alpha silhouette for a supported scenario; not a recoloured opaque square, otherwise the
  whole square becomes the mask. [F3]

For a legacy Safari pinned-tab scenario that you really need, Apple describes a separate black single-layer SVG on a
transparent background plus `rel="mask-icon"` with a colour. The archived document requires `viewBox="0 0 16 16"`; this
is specialised compatibility, not a universal SVG favicon. [F6]
