# Web app manifest, identity and multi-origin setups

Covers sections 9 and 11 of the skill. Tags `[F11]`... refer to `sources.md`; `[A]` = the author's recommendation.

## 9.1 One source of truth

A manifest is a JSON object with app metadata. The standard does not require the literal file name `site.webmanifest`;
the link is set by `<link rel="manifest">`. The preferred MIME type is `application/manifest+json`. The set of fields
this skill requires is wider than the minimal syntax. [F11]

Author's default [A]: a static `public/site.webmanifest` plus an explicit reference to it in the framework's metadata.
Reasons: a stable public URL, no coupling to the framework runtime, a validator can read it directly, and one flat file
needs no build. Moving to a generated manifest (for example a framework route) is justified when the manifest must be
built from configuration (localized values, several brands); that is a separate URL migration and a team decision. Do
not rewrite an existing working generated manifest. Drift of values (name, description) is fixed by editing the file,
not by switching mechanism; compare the manifest name and description with the site configuration whenever positioning
changes.

Options, for reference:

- a static file in the public directory with an explicit link: **default** [A];
- a framework-native generated manifest: only by the condition above, or if it is already adopted in the project;
- a framework file convention for a static manifest file (for Next.js: see `html-and-frameworks.md`).

Do not keep identical manifest JSON and TS "for compatibility" by hand. If two URLs are required, they must come from one
source, and pages must link to the chosen preferred endpoint.

## 9.2 Baseline `site.webmanifest`

An example for a new app at the origin root. Replace `Example` and the colours with brand data. `display: "browser"` suits
an informational site. For a deliberately installable app choose `standalone` after checking navigation,
authentication and the return from external services.

```json
{
  "id": "/",
  "name": "Example",
  "short_name": "Example",
  "description": "A concise description of the product.",
  "lang": "en",
  "dir": "ltr",
  "start_url": "/",
  "scope": "/",
  "display": "browser",
  "background_color": "#ffffff",
  "theme_color": "#17324d",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/maskable-icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "maskable"
    },
    {
      "src": "/maskable-icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ]
}
```

An SVG in `icons` is acceptable as an additional candidate; it does not replace these PNGs. Do not add `"sizes": "any"`
to a fixed-size PNG. `purpose` is a string of tokens, not a JSON array. A relative `icons[].src` is resolved against the
**manifest URL**, not the page. [F3]

## 9.3 Fields not to fill in at random

| Field | Rule | Common mistake |
| --- | --- | --- |
| `name` | The real name, no SEO stuffing | A copy of a long title with keywords |
| `short_name` | A short recognizable name; check the launcher | Treating 12 characters as a universal limit of the standard |
| `description` | A short statement of purpose | Leaving the generator's text |
| `lang`, `dir` | Language of the manifest text and its direction | Copying `en/ltr` into an RTL product |
| `id` | A stable identifier within the origin | Changing it on every rebrand/release |
| `start_url` | A useful start page | A one-time login token or another origin |
| `scope` | An explicit URL area of the app | Treating it as an access permission or a service worker scope |
| `display` | A deliberate window behaviour | Making every landing page `standalone` |
| `background_color` | A consistent startup background | Expecting it to repaint the page CSS |
| `theme_color` | A suitable UI colour for the shell | Expecting identical display on every platform |

**`id`.** Resolved against the origin of `start_url` and must be same-origin; when absent or invalid the browser uses
`start_url`. The path need not exist as a page. The query is part of the identity; the fragment is ignored. Changing `id`
may create a different app for the browser. [F12]

**Migration without `id`.** Find out the current computed App ID in DevTools / the installed app. The value you add must
preserve the former identity. If the old `start_url` was `/dashboard?source=pwa`, you cannot replace its identity with
`/` without checking. A new project gets a stable `id` at once, free of campaign/user/build parameters.

**`start_url`.** Pick a same-origin route suitable for relaunch; check redirects and the final page. Do not include
personal or secret data. A localized site must predictably open the last or suitable locale. [F13]

**`scope`.** Use an explicit prefix with a trailing `/`, for example `/app/`; the start page must fall inside that area.
Leaving the scope may bring browser controls back. It is not a security boundary or an authorization mechanism. [F14]

**`display`.** `browser` keeps the ordinary browser experience; `standalone` asks for a separate window without the usual
browser controls. There is fallback behaviour and implementation differences. Choose the mode from the product's
functionality. [F15]

**Choosing `browser` or `standalone`** [A] (the author's decision procedure; apply in order and stop at the first that
matches):

1. **`standalone` only if all of these hold:**
   - the product is a tool or app used repeatedly and in sessions (dashboard, account area, editor, tracker, PWA), not
     pages for reading;
   - the main navigation lies entirely inside `scope` and does not depend on the address bar, tabs and browser buttons
     (the app has its own navigation and a way back);
   - external navigations are rare or open in a new tab / the system browser, and authentication and the return from
     external services (OAuth, payment) have been checked in the app window;
   - the project already has, or explicitly requires, installation as an app.
2. **Otherwise `browser`:** landing pages, portfolios, blogs, documentation, corporate and marketing sites, online shops
   without a separate app-like account area, sites with many external links, mixed sites "public part + account area"
   (an account area does not make the whole origin an app).
3. **In doubt, `browser`.** `standalone` without full checking is worse: the user loses the address bar and "back", and
   external links open in a window with foreign controls.
4. **Do not change the `display` of an installed app** without checking how the installation updates; migrating the mode
   is a separate task.

Record the chosen mode and the rule that fired in the report, in one line. If a project has `standalone` from a generator
or template with no supporting scenario, change it to `browser` as a manifest defect.

**Colours.** `background_color` is the background until the content is ready, not the page CSS. `theme_color` is a hint
for the environment; the value may be overridden by a page-level `meta name="theme-color"`, and the browser may display
it differently. For predictability use opaque hex colours. [F16][F17]

## 9.4 What not to add without a scenario

`shortcuts`, `screenshots`, `categories`, `related_applications`, `share_target`, `file_handlers`, `protocol_handlers`,
`display_override` are separate capabilities with their own support and testing. Filling every possible field does not
make a manifest better. Do not add arbitrary `email`, API endpoints or secret data "for completeness". Do not present
experimental fields from a fresh W3C draft as a general browser baseline.

## 9.5 Manifest and PWA are not the same thing

For manifest-based install promotion, Chromium documents: a name, icons of 192/512, a start URL, a display mode and no
preference for a native app; HTTPS or a supported localhost context is required. The concrete install prompt depends on
the browser. A service worker is not a universal modern condition for installation, and offline capabilities must be
implemented separately. Do not add an empty worker to get a green tick. [F18]

A favicon task does not automatically include push, offline caching, an install banner, IndexedDB or publishing to app
stores. An installed shell is not obliged to work offline until that is explicitly implemented and verified.

## 11. Domains, locales and several apps

### 11.1 App in a subfolder

For `https://example.com/tools/`:

```json
{
  "id": "/tools/",
  "start_url": "/tools/",
  "scope": "/tools/"
}
```

This is a fragment of fields, not a full manifest. When assets live inside the subfolder, all `src` values and HTML
`href` values must include `/tools/` too. A root-relative `/icon-192.png` always points at the origin root. `id` and
`icons[].src` have different resolution rules: do not assume a single base for all fields.

### 11.2 Marketing and app on different hostnames

`example.com` and `app.example.com` are different origins. Put the manifest and the start page of the app in its own
origin; the marketing site must not install a shell that immediately navigates to a foreign origin. Public icons may use a
shared drawing, but the URL and App ID are designed separately for each app. For a structure like
`example.com` / `app.example.com`, check the actual host-routing scheme instead of carrying over `start_url: "/"` from
the first file at hand.

### 11.3 Localization

By default [A] one stable app identity for all languages. Do not translate the brand name or change its case without a
brand decision. Do not create a new `id` for `/en`, `/de`, `/fr`. The start route may choose a locale but must not
redirect endlessly or leave the scope.

If the manifest is localized, use explicit locale URLs or a correct cache variation; one CDN key must not serve the
first cached language to everyone. The text of `name/description` and `lang/dir` must match each other. Do not make the
manifest personalized just to choose a language. Do not treat new `*_localized` draft fields as a general baseline
without checking the target browsers.

### 11.4 Multi-tenant and white label

Different brands / installable tenant apps need an explicit model of identity, scope and caching. Do not substitute an
arbitrary `Host` into public URLs: use a verified domain map. Do not cache a tenant's icon under a global URL without a
tenant key. For ordinary tenant pages on one hostname, Google does not promise a separate favicon per subfolder.
