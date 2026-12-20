# The Evergreen Bear — Cabin Guest Guide

A static web app that serves as a digital guest guide for **The Evergreen Bear**, a cabin at 741 Price Road, Blue Ridge, GA 30064. Guests open it on their phone to find instructions for the WiFi, TVs, appliances and outdoor features.

**Live site:** https://evergreenbear.blueridgega.workers.dev

No frameworks and no build step. Just HTML, CSS, a little JavaScript, and images.

For design rules, components and copy conventions, see [`STYLE_GUIDE.md`](STYLE_GUIDE.md).

---

## Pages

| File | Topic | Status |
|---|---|---|
| `index.html` | Home: photo header and a list of every guide page | Done |
| `wifi.html` | Network name and password, copy button, QR code, Android join button, mesh details | Done |
| `tv-streaming.html` | YouTube TV, Fire TV remote, local channels, own streaming services | Done |
| `dishwasher.html` | Starting a cycle with photos and an animated GIF, user manual link | Done |
| `fireplace.html` | Remote use, good to know, troubleshooting and relighting the pilot, user manual link | Done |
| `outdoor-grill.html` | Lighting the Weber Genesis S-335, shutting it down, user manual link | Done |
| `outdoor-deck-firepit.html` | Lighting the deck firepit, gas warning, animated GIF | Done |
| `book.html` | Book the next stay on six platforms, share button | Done |
| `hot-tub.html` | Cover, temperature and care | **Original template, not yet restyled** |
| `heating-cooling.html` | Thermostat settings | **Original template, not yet restyled** |
| `laundry.html` | Washer and dryer | **Original template, not yet restyled** |

The three unfinished pages still use the original light header and placeholder text. They will look out of place next to the others until they are rebuilt.

## Other files

| File | Purpose |
|---|---|
| `style.css` | All styles, shared by every page |
| `lightbox.js` | Click-to-enlarge viewer for photos that have a `data-full` attribute |
| `STYLE_GUIDE.md` | Design and writing rules for the guide |
| `images/` | All photos, logos and animations (see below) |

## Images folder

| Path | Contents |
|---|---|
| `images/cabin-bg.jpg`, `images/profile-icon.png` | Home page photo and the squircle icon (also the favicon) |
| `images/wifi-qr.png` | WiFi QR code |
| `images/youtube-tv-logo.svg` | YouTube TV logo (TV page) |
| `images/Unwind.png`, `airbnb-logo.svg`, `vrbo-logo.svg`, `booking-logo.svg`, `vacasa-logo.png`, `marriott-logo.svg` | Booking page logos, white versions made for the dark cards |
| `images/tv/` | Fire TV remote photo |
| `images/Fireplace-Remote.jpg`, `images/fireplace-remote-web.jpg` | Fireplace remote photo (original and web copy) |
| `images/fireplace/`, `dishwasher/`, `outdoorgrill/`, `outdoordeckfirepit/` | Photos for each page |

Each photo folder holds the **original** photos (used for the enlarged view) and small `*-web.jpg` copies (shown on the page). Animated GIFs are already compressed.

## Preview locally

```sh
cd path/to/InstructionsHTML
python3 -m http.server 8080
```

Then open `http://localhost:8080`, or `http://<your-mac-ip>:8080` on a phone on the same WiFi.

## Hosting

The site is deployed as a static bundle on **Cloudflare Workers** (Workers Sites / `wrangler`). Every file is served as-is, with no server-side logic. The Cloudflare account is tied to **741priceroad@gmail.com**.

To deploy:

```sh
wrangler deploy
```

Two hosting rules to remember:

- **File size:** Cloudflare rejects any single file over **25 MB**. Keep videos out of the project folder and use compressed GIFs instead.
- **File names are case-sensitive.** `Fireplace0-PilotLight.jpeg` and `fireplace0-pilotlight.jpeg` are different files on the live site, even though they match on a Mac.

## Editing content

Each page is self-contained HTML. Open the page, change the text, and redeploy. Follow the capitalization and wording rules in `STYLE_GUIDE.md`.

## Adding a new guide page

1. Copy a finished page with a similar layout (`fireplace.html` for steps with photos, `wifi.html` for simple information) and rename it.
2. Update `<title>`, the page icon, the `<h1>` and the cards. Delete anything you do not need.
3. Add the photos and make web copies (see the image steps in `STYLE_GUIDE.md`).
4. Add a matching `<a class="row" …>` to the list in `index.html`.
5. Preview it on a phone, then deploy.

## To do and housekeeping

- Rebuild `hot-tub.html`, `heating-cooling.html` and `laundry.html` in the new design.
- `images/booking-logo.png`, `marriott-logo.png` and `vrbo-logo.png` are empty leftovers from failed downloads. Nothing uses them, so they can be deleted.
- The Airbnb logo is still its coral color. The others are white (Booking.com has a light blue ".com"). Make the Airbnb logo white too if you want them to match.
- No user manual link yet for the hot tub, heating and air conditioning, or laundry pages.
