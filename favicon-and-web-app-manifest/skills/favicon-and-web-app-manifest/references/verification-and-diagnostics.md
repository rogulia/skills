# Verification, definition of done and diagnostics

Covers sections 14 and 15 of the skill. Tag `[F26]` refers to `sources.md`; `[A]` = the author's recommendation.

## 14.1 Level A: sources and files

- [ ] The approved mark and the correct case of the name; no leftovers of a template / framework logo.
- [ ] PNGs really are PNG and have the stated sizes; all ICO frames decode.
- [ ] The SVG is square, self-contained, with no accidental clipping.
- [ ] Apple and maskable are fully opaque; transparency of the ordinary favicon is meaningful.
- [ ] The maskable foreground fits in the safe circle; a 10% square was not used instead of the circle.
- [ ] 16 px / 32 px are legible; light and dark backgrounds checked.
- [ ] There is a generation command and a source of truth; a re-run is predictable.

A simple read-only check of the artifacts in `public`, after adapting the names:

```python
from pathlib import Path
import json
from urllib.parse import unquote, urlsplit
from PIL import Image

root = Path("public").resolve()
manifest = json.loads((root / "site.webmanifest").read_text(encoding="utf-8"))
assert isinstance(manifest, dict)
for key in ("id", "name", "short_name", "start_url", "scope", "display"):
    assert isinstance(manifest.get(key), str) and manifest[key], key
seen = set()
for icon in manifest["icons"]:
    url = urlsplit(icon["src"])
    assert not url.scheme and not url.netloc and url.path.startswith("/"), icon
    path = (root / unquote(url.path).lstrip("/")).resolve()
    assert path.is_relative_to(root), path
    assert path.is_file(), path
    with Image.open(path) as image:
        image.load()
        assert image.format == "PNG", path
        assert image.width == image.height, path
        assert icon["type"] == "image/png", path
        assert icon["sizes"] == f"{image.width}x{image.height}", path
        purpose = icon.get("purpose", "any")
        assert purpose in {"any", "maskable"}, purpose
        if purpose == "maskable":
            assert image.convert("RGBA").getchannel("A").getextrema() == (255, 255), path
        seen.add((purpose, image.width))
assert {("any", 192), ("any", 512), ("maskable", 192), ("maskable", 512)} <= seen
with Image.open(root / "apple-touch-icon.png") as image:
    image.load()
    assert image.format == "PNG" and image.size == (180, 180)
    assert image.convert("RGBA").getchannel("A").getextrema() == (255, 255)
with Image.open(root / "favicon-96x96.png") as image:
    image.load()
    assert image.format == "PNG" and image.size == (96, 96)
with Image.open(root / "favicon.ico") as image:
    assert image.format == "ICO"
    assert image.ico.sizes() == {(16, 16), (32, 32), (48, 48)}
    for size in image.ico.sizes():
        image.ico.getimage(size).load()
print("Static baseline checks passed; visual and HTTP checks are still required")
```

This is a **project-policy validator for the static PNG baseline shown**, not a full implementation of a W3C validator. It
needs Python >= 3.9 and Pillow; do not run Python with `-O` (it disables `assert`). For a generated (TS) manifest route,
check the JSON fetched over HTTP; for SVG/CDN/subpath adapt the URL-resolution rules. Do not treat a non-standard but
correct manifest as broken just because the example checks a narrower contract.

## 14.2 Level B: real HTML and HTTP

Check the home page, a deep route, a localized route and the needed origins. A read-only inventory in the browser
console:

```js
Array.from(document.querySelectorAll('link[rel], meta[name="theme-color"]'))
  .filter((node) =>
    node.matches('meta[name="theme-color"]') ||
    ["icon", "apple-touch-icon", "manifest", "mask-icon"].some((rel) =>
      node.relList.contains(rel)
    )
  )
  .map((node) => node.outerHTML);
```

- [ ] Exactly one manifest link, the needed icon candidates, no conflicting old URLs.
- [ ] The links are present in the HTML delivered to the browser/bot, not only after a chance client-side effect.
- [ ] All HTTP GETs succeed, Content-Type fits, the body decodes.
- [ ] No login/i18n redirects and no HTML fallback; the CSP console is clean for these resources.
- [ ] Where a proxy/CDN exists, the **public address** was checked, not only localhost.

A read-only example of fetching the manifest (replace the domain):

```sh
curl --fail --silent --show-error --dump-header /tmp/favicon-manifest.headers \
  https://example.com/site.webmanifest \
  --output /tmp/favicon-site.webmanifest
python -m json.tool /tmp/favicon-site.webmanifest
```

Check the headers separately; the absence of `--location` helps to notice an unexpected redirect. The command is not a
full check of the contract and does not check the icons for you.

## 14.3 Level C: browser and devices

In Chrome DevTools -> Application -> Manifest check the parsed fields, icons, errors and the maskable minimum safe area.
This is convenient diagnostics, not a model of all platforms. [F26]

| Environment | What to check |
| --- | --- |
| Chromium desktop | Tab in light/dark, bookmark, manifest, a new install and the update of an old one |
| Firefox desktop | Tab, SVG/ICO fallback, bookmark; do not assume the same install UX |
| Safari macOS | Tab, bookmark/Favorites; Add to Dock if in scope; pinned tabs if required |
| Safari iPhone/iPad | Add to Home Screen, name, background/shape, launch and navigation |
| Chrome Android | Install, launcher masks, mark size, start, splash/background, return from auth |

Test the available current stable versions and the oldest version the project supports. Record versions and OS, especially
when results differ. Responsive emulation does not reproduce the system launcher and does not replace a real device.

Do not use an old Lighthouse PWA badge/score as the only criterion. The properties that matter are checked directly:
files, the manifest, HTTP, masks and real launch scenarios. An online checker is an additional signal, not proof of full
platform support. [A]

## 14.4 Definition of done

The task is complete when the artifacts and integration match the agreed scope, the A/B checks pass, the available C
checks are done and the unavailable ones are stated explicitly. A claim "verified on iOS and Android" needs both checks,
not an assumption.

Sufficient evidence: a list of files/sizes/purpose, a contact-sheet screenshot and mask screenshots, HTTP results and the
manifest panel, browser versions, the result of a new and an existing install. When only documentation is updated, check
the document itself, the JSON and the runnable examples; do not present such checks as checks of a running site.

## 15. Diagnostics

| Symptom | Likely causes | Next action |
| --- | --- | --- |
| Old icon in the tab | Favicon cache, CDN, an old head link | Compare the URL/body in Network; then a clean profile; do not change everything at once |
| Right in the tab, wrong in the launcher | The launcher uses the manifest/Apple icon and its own OS cache | Check the specific source; compare a new install with an old one |
| The mark is cropped on Android | An ordinary icon declared maskable; a safe square instead of a circle | Fix the separate source and show the minimum safe area |
| The mark is very small | A maskable with large margins used as `any`; padding already in the source | Compare the compositions and visible bounding boxes; keep separate files |
| Black/odd corners on iOS | Transparency, pre-made rounding, an old export | Make an opaque Apple composition; check on a device |
| Manifest not detected | Wrong file-name convention, missing link, CSP | Check the real head and GET, not only the file in the repo |
| Manifest 200 but a parser error | HTML fallback / login page, JSON with comments | Check the first bytes, Content-Type, middleware |
| Works on `/`, not on `/de/...` | Relative URLs, nested metadata, i18n redirects | Check URL resolution and the head of a deep page |
| Two installs after a rebrand | `id`/origin changed, or the old implicit identity | Match the previous App ID; restore a compatible model |
| Browser controls appear in standalone | Leaving the scope or a cross-origin navigation | Check the final URL and the target of the navigation |
| Favicon disappears in dark theme | An unsuitable silhouette/colour, wrong SVG CSS | Open the SVG on its own and check the actual tab, then the raster fallback |
| Google shows a globe | Crawl/URL/cache/format; a recrawl may not have happened yet | Check the home-page link and the PNG, robots and URL stability |
| A checker complains about a missing legacy tile | Its matrix is wider than the project's support | Check whether it is needed; do not generate a legacy bundle automatically |

Diagnostic order: **the chosen URL -> the file body -> metadata -> HTTP/CSP -> cache -> OS**. Do not start by reinstalling
dependencies or clearing all user data.
