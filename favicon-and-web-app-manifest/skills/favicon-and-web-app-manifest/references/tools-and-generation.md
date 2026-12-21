# Tools and reproducible generation

Covers sections 7 and 8 of the skill. Tags `[F7]`... refer to `sources.md`; `[A]` = the author's recommendation.

## 7.1 Default decision

The author treats favicon.io as an acceptable simple converter [A]. The full process is not tied to any one tool:
prepared sources -> reproducible export -> checks of files, masks and published URLs. For interactive setup and
checking of the whole set, RealFaviconGenerator is preferred; for maskable geometry, Maskable.app.

| Tool | Where it helps | What you must add |
| --- | --- | --- |
| [favicon.io converter](https://favicon.io/favicon-converter/) | A quick PNG -> ICO/PNG package | Your own SVG; separate maskable files; PNG 96 if missing; check of the manifest and backgrounds |
| [RealFaviconGenerator](https://realfavicongenerator.net/) | Platform previews, SVG, markup generation, live checker | Check the result against this skill; do not accept the files and metadata it picks blindly |
| [Maskable.app](https://maskable.app/) | Safe circle and many launcher masks | It does not produce a correct site integration for you |
| Local rasterizer + Pillow / sharp | Repeatability, CI, independence from a service | Pin versions and check the real pixels |
| Vector editor | Work on the mark, safe margins, optical sizes | It does not check the webmanifest or URL availability |

At the date of checking, favicon.io states ICO, PNG 16/32, Apple 180, app 192/512 and a manifest, converted in the
browser. Such a package is useful but does not prove a separate maskable exists. The file list and the interface of a
service may change. [F7]

RealFaviconGenerator offers platform previews, SVG and a checker. It is a broader interactive tool for this task but not
a guarantee of "perfect on all devices": a service's marketing promise does not replace acceptance testing. [F8]

## 7.2 Process with favicon.io

1. Export the approved square favicon composition to a high-quality PNG.
2. Open the converter, check the small preview, download the ZIP into a temporary directory.
3. Inspect the contents before copying. Do not unpack the whole ZIP over `public`.
4. Check the ICO and PNG; keep only the files that are used.
5. If needed, recreate the Apple and app icons from a **different** composition: the converter does not know the small
   mark should differ from the launcher icon.
6. Prepare the maskable and the 96 px favicon separately. Link the source vector favicon.
7. Move the real name, colours and paths into the project's single manifest.
8. Save the parameters and the source. Re-downloading a ZIP must not become a hidden source of truth.

For third-party generators take the current upload policy into account: do not assume local processing for every tool
because one service works that way. Do not send secrets or private sources to an external service without reason; an
ordinary published logo is not a secret.

## 8.1 Pipeline contract

The code below is a portable baseline for PNG exports, **not an SVG renderer and not a designer**. It does not fix
margins inside a wrong source. Export the SVG separately from a fixed editor/rasterizer; for example with sharp if it is
already installed in the project. sharp has different resize modes (`contain`, `cover`, `fill`): do not use crop or
stretch where a proportional mark on a square canvas is needed. [F9]

Inputs:

- `favicon-1024.png`: the tab composition, transparency allowed;
- `app-icon-1024.png`: the square opaque app/Apple composition;
- `maskable-icon-1024.png`: the separate opaque maskable composition.

All inputs are square, at least 1024 px. For a special Apple composition add a fourth input instead of complicating the
universal script. For hand-made 16/32 optical exports, build the ICO from those verified frames; the example below
assumes ordinary downscaling.

## 8.2 Example `scripts/generate-favicons.py`

Dependency: Pillow in a dedicated project environment, with the version pinned in its lock file or requirements. Do not
install the package globally and do not change application dependencies unnecessarily. Pillow supports a multi-size ICO;
the list of frames is checked after saving. [F10]

```python
from pathlib import Path
import argparse

from PIL import Image


def read_source(path: Path, opaque: bool) -> Image.Image:
    with Image.open(path) as source:
        source.load()
        if source.format != "PNG":
            raise ValueError(f"Expected PNG: {path}")
        image = source.convert("RGBA")
    if image.width != image.height or image.width < 1024:
        raise ValueError(f"Expected square source of at least 1024 px: {path}")
    if opaque and image.getchannel("A").getextrema() != (255, 255):
        raise ValueError(f"Expected fully opaque source: {path}")
    return image


def export_png(image: Image.Image, size: int, path: Path, opaque: bool) -> None:
    result = image.resize((size, size), Image.Resampling.LANCZOS)
    if opaque:
        result = result.convert("RGB")
    result.save(path, format="PNG", optimize=True)
    with Image.open(path) as check:
        check.load()
        if check.format != "PNG" or check.size != (size, size):
            raise ValueError(f"Invalid generated PNG: {path}")
        if opaque and check.convert("RGBA").getchannel("A").getextrema() != (255, 255):
            raise ValueError(f"Unexpected transparency: {path}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    favicon = read_source(args.source / "favicon-1024.png", opaque=False)
    app = read_source(args.source / "app-icon-1024.png", opaque=True)
    maskable = read_source(args.source / "maskable-icon-1024.png", opaque=True)
    if args.out.exists() and any(args.out.iterdir()):
        raise ValueError("Output directory must be empty; review before copying")
    args.out.mkdir(parents=True, exist_ok=True)
    ico_path = args.out / "favicon.ico"
    favicon.save(ico_path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    with Image.open(ico_path) as check:
        expected = {(16, 16), (32, 32), (48, 48)}
        if check.format != "ICO" or check.ico.sizes() != expected:
            raise ValueError("ICO frame mismatch")
        for size in expected:
            check.ico.getimage(size).load()
    export_png(favicon, 96, args.out / "favicon-96x96.png", opaque=False)
    export_png(app, 180, args.out / "apple-touch-icon.png", opaque=True)
    for size in (192, 512):
        export_png(app, size, args.out / f"icon-{size}.png", opaque=True)
        export_png(maskable, size, args.out / f"maskable-icon-{size}.png", opaque=True)
    print(f"Generated and decoded 7 files in {args.out}")


if __name__ == "__main__":
    main()
```

Example run from the web project root, into a new staging directory:

```sh
python scripts/generate-favicons.py \
  --source docs/brand/icons/exports \
  --out .tmp/favicon-review
```

The output is **7 raster files**. The SVG is copied separately from the verified vector source; the manifest is
created from product settings, not from the image. Move specific reviewed files from staging into the runtime location,
keeping the existing `public` or metadata-file mechanism. The script intentionally does not overwrite a non-empty
output directory.

## 8.3 What automation does not prove

The author reports checking the Python and JSON examples on synthetic images: generation of all seven raster files,
reading the sizes and ICO frames, the baseline validator, refusal to overwrite a non-empty directory, and rejection of
a transparent maskable source. That is a check of the examples, not a visual acceptance of a real brand and not a test
of a particular site's production integration.

`alpha = 255` does not prove the safe zone: an opaque mark can be cropped too. To measure a **mark** leaving the circle
you need a separate foreground mask without the background. From the final opaque PNG you cannot reliably tell an
important detail from a decorative area. For an automatic safe-zone gate, keep the foreground mask and test its non-zero
pixels against the formula in `maskable-and-apple.md`, taking the chosen antialias threshold into account. Visual
checking remains mandatory.

A contact sheet is also needed: the favicon at 16/20/24/32/48/96 on light and dark backgrounds, Apple and app at
180/192, the maskable minimum safe circle and several shapes. It is a QA artifact, not a required public file. Do not
judge sharpness from an enlarged picture.
