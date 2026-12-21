# Linking in HTML and Next.js

Covers section 10 of the skill. Tags `[F19]`... refer to `sources.md`. The Next.js part is a framework adapter based on
the Next.js documentation [F20][F21][F22]; in other stacks use the HTML/HTTP contract of 10.1 and the platform's own
assets/metadata mechanism.

## 10.1 Framework-neutral HTML

For the files of the file matrix placed at the site root:

```html
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96">
<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#17324d">
```

The SVG comes after the fallback candidates, but order is not a universal guarantee of selection: the browser takes
`type`, `sizes`, `media` and its own support into account. Check the actual result. The old `shortcut icon` need not be
added as a second duplicate. [F19]

The ICO contains raster frames; the manual HTML above states the actual sizes. Some framework conventions generate
`sizes="any"` for the ICO: do not rewrite working framework output just to match this example.

Do not attach a maskable file through an ordinary `rel="icon"`: its main purpose needs a manifest entry. Do not declare the
whole contents of a ZIP without understanding the role of each file.

## 10.2 Next.js: pick one ownership scheme

This subsection is an adapter for one framework. In other stacks use the HTTP/HTML contract of 10.1 and the platform's
mechanism; `app/manifest.ts` and `metadata` exports are not needed there.

First determine App Router vs Pages Router and the installed version. Check the bundled docs in
`node_modules/next/dist/docs/` if present. The patterns below are for the App Router; an existing Pages Router adds the
standard HTML through its accepted head mechanism.

**Scheme A: everything in `public`, explicit metadata.** Convenient for stable URLs and `site.webmanifest`. In the
existing server layout merge in the following fields, keeping the other metadata:

```tsx
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#17324d",
};
```

Do not add a second `export const metadata`/`viewport`; merge with the existing ones. In the current App Router
`themeColor` is set through `viewport`, not the old metadata field. [F20] No `"use client"` is needed. Do not drop the
existing viewport (for example accessibility settings) when merging.

**Scheme B: metadata files.** Suits projects that already use the conventions:

```text
app/                     # or src/app/
  favicon.ico
  icon.svg
  apple-icon.png
  manifest.ts
public/
  favicon-96x96.png
  icon-192.png
  icon-512.png
  maskable-icon-192.png
  maskable-icon-512.png
```

Next generates links for the special icon files automatically; `favicon.ico` is valid only in the root app segment. Do not
create `public/favicon.ico` in parallel. Other arbitrary files inside `app` are not published as static assets. [F21]
Add the 96 px PNG explicitly through metadata under scheme B **and check the resulting head**; if file-based metadata
displaces it, use the supported numbered `icon1.png` or move to the explicit scheme within the task, rather than duplicating
all methods at once.

A full `app/manifest.ts` example for a **new standalone app**:

```ts
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Example",
    short_name: "Example",
    description: "A concise description of the product.",
    lang: "en",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#17324d",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/maskable-icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/maskable-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
```

The expected endpoint of this convention is `/manifest.webmanifest`; confirm from the actual head and HTTP in the
installed version. A file `app/site.webmanifest` does not replace the special `app/manifest.webmanifest`. If the literal
`/site.webmanifest` is needed, use scheme A or one explicitly defined route. A generated manifest route is cached by
default unless request-time APIs or config make it dynamic. [F22]

## 10.3 Conflicts and inheritance

In a new project choose one scheme and keep it whole. In an existing one fix the concrete defect rather than moving all
assets for aesthetics. Mixing public PNGs for the manifest with file-based SVG/ICO is acceptable: a conflict arises only
between owners of the same URL/metadata.

Check:

- There is no `app/manifest.ts` together with a static `app/manifest.webmanifest` for the same route.
- There is no manual `<head>` + metadata + plugin, each adding a manifest link.
- Localized/nested layouts have not replaced `icons` unexpectedly.
- All root layouts of route groups serve the needed links.
- `basePath`, `assetPrefix` and a reverse proxy do not make a hard-coded `/icon-192.png` wrong.
- i18n/auth middleware does not redirect the favicon/manifest to a locale or to login.

The rule "let any URL with a dot bypass middleware" is too broad. Exclude specific public files/directories according to the
app's architecture, checking both boundaries: the assets are available, and protected pages did not become open.
