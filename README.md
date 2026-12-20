# The Evergreen Bear — Cabin Guest Guide

A static web app that serves as a digital guest guide for **The Evergreen Bear**, a cabin at 741 Price Road, Blue Ridge, GA 30064.

**Live site:** https://evergreenbear.blueridgega.workers.dev

---

## What it is

A mobile-friendly, single-page-style HTML guide guests can open on their phone to quickly find instructions for cabin essentials. No frameworks, no build step — just HTML, CSS, and SVG.

## Pages

| File | Topic |
|---|---|
| `index.html` | Home — links to all guide sections |
| `wifi.html` | Network name & password |
| `dishwasher.html` | Loading & starting a cycle |
| `hot-tub.html` | Cover, temperature & care |
| `laundry.html` | Washer & dryer |
| `heating-cooling.html` | Thermostat settings |
| `fireplace.html` | Lighting & safety |
| `tv-streaming.html` | Remotes, apps & signing in |

## Other files

| File | Purpose |
|---|---|
| `style.css` | Shared styles across all pages |
| `logo.svg` | Cabin logo used in the header and as the favicon |

## Hosting

The site is deployed as a static bundle on **Cloudflare Workers** (Workers Sites / `wrangler`). Every file is served as-is — no server-side logic. The Cloudflare account is tied to **741priceroad@gmail.com**.

To deploy:

```sh
wrangler deploy
```

## Editing content

Each page is self-contained HTML. Open the relevant `.html` file, update the text, and redeploy. The shared layout (header, footer, colors, typography) lives in `style.css`.

## Adding a new guide section

1. Copy an existing page (e.g. `laundry.html`) and rename it.
2. Update the content inside `<main>`.
3. Add a matching `<a class="row" …>` entry in `index.html`.
4. Deploy.
