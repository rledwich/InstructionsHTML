# The Evergreen Bear — Cabin Guest Guide

A static web app that serves as a digital guest guide for **The Evergreen Bear**, a cabin at 741 Price Road, Blue Ridge, GA 30064. Guests open it on their phone to find instructions for the WiFi, TVs, appliances, and outdoor features, plus local restaurant and activity recommendations.

**Live site:** https://evergreenbear.blueridgega.workers.dev

No frameworks and no build step. Just HTML, CSS, a little JavaScript, and images.

For design rules, components, and copy conventions, see [`STYLE_GUIDE.md`](STYLE_GUIDE.md).

---

## Pages

| File | Topic | Status |
|---|---|---|
| `index.html` | Home: photo header and a list of every guide page | Done |
| `wifi.html` | Network name and password, copy button, QR code, Android join button, mesh details | Done |
| `tv-streaming.html` | YouTube TV, Fire TV remote, local channels, own streaming services | Done |
| `dishwasher.html` | Starting a cycle with photos and an animated GIF, user manual link | Done |
| `coffee-maker.html` | Single-serve pods, full carafe, user manual link | Done |
| `fireplace.html` | Remote use, good to know, troubleshooting and relighting the pilot, user manual link | Done |
| `outdoor-grill.html` | Lighting the Weber Genesis S-335, shutting it down, user manual link | Done |
| `outdoor-deck-firepit.html` | Lighting the deck firepit, gas warning, animated GIF | Done |
| `ev-charger.html` | Tesla Wall Connector: handle, NACS plug, charging lights, technical details (40 A charge rate, 50 A breaker, adapters), manual link | Done |
| `restaurants.html` | Dinner and lunch recommendations, each with Apple Maps and Google Maps directions | Done |
| `activities.html` | Things to Do: downtown, scenic railway, wineries, Mercier Orchards, Lake Blue Ridge, hikes, and day trips, each with map directions | Done |
| `book.html` | Book the next stay on six platforms, share button | Done |
| `hot-tub.html` | Glass warning, cover, control panel, temperature, jets, waterfall and jet adjustment | Done |
| `heating-cooling.html` | Three Ecobee thermostat zones: changing, heating and cooling, open-door note, user manual link | Done |
| `laundry.html` | LG WashTower: power, laundry pod, washer and dryer cycles, lint tray, user manual link | Done |

Every page is in the dark design.

## Other files

| File | Purpose |
|---|---|
| `style.css` | All styles, shared by every page |
| `lightbox.js` | Click-to-enlarge viewer for photos that have a `data-full` attribute |
| `maps-picker.js` | Bottom sheet that offers Apple Maps or Google Maps when a place link is selected |
| `STYLE_GUIDE.md` | Design and writing rules for the guide |
| `images/` | All photos, logos, and animations (see below) |

## Images folder

| Path | Contents |
|---|---|
| `images/cabin-bg.jpg`, `images/profile-icon.png` | Home page photo and the squircle icon (also the favicon) |
| `images/wifi-qr.png` | WiFi QR code |
| `images/youtube-tv-logo.svg` | YouTube TV logo (TV page) |
| `images/Unwind.png`, `airbnb-logo.svg`, `vrbo-logo.svg`, `booking-logo.svg`, `vacasa-logo.png`, `marriott-logo.svg` | Booking page logos, white versions made for the dark cards |
| `images/tv/` | Fire TV remote photo |
| `images/Fireplace-Remote.jpg`, `images/fireplace-remote-web.jpg` | Fireplace remote photo (original and web copy) |
| `images/fireplace/`, `dishwasher/`, `coffeemaker/`, `evcharger/`, `heatingac/`, `hottub/`, `laundry/`, `outdoorgrill/`, `outdoordeckfirepit/` | Photos for each page |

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
2. Update `<title>`, the page icon, the `<h1>`, and the cards. Delete anything you do not need.
3. Add the photos and make web copies (see the image steps in `STYLE_GUIDE.md`).
4. Add a matching `<a class="row" …>` to the right section in `index.html` (Inside the Cabin, Outdoors, Local Favorites, or Come Back Soon).
5. Preview it on a phone, then deploy.

## To do and housekeeping

- **`images/evcharger/Charging.mov` (6 MB)** is not used by the site (the page uses `charging.gif`). It is under the file limit, but you can move it out.
- **`images/hottub/HotTub-JetsOn.mov` (31 MB) must be moved out of the project.** It is over Cloudflare's 25 MB file limit and nothing uses it now that `jets-on.gif` exists.
- `images/hottub/` also holds the full-size original photos (about 35 MB in total). The page uses the smaller `*-web.jpg` and `*-full.jpg` copies, so the originals can be moved out to keep the site light.
- `images/booking-logo.png`, `marriott-logo.png`, and `vrbo-logo.png` are empty leftovers from failed downloads. Nothing uses them, so they can be deleted.
- The Airbnb logo is still its coral color. The others are white (Booking.com has a light blue ".com"). Make the Airbnb logo white too if you want them to match.
- No user manual link yet for the hot tub (a Caldera Spas model).
- The EV charger "User Manual" link is Tesla's Gen 3 Wall Connector **installation** manual. Swap it if a guest-facing user manual turns up.
- Map directions on the Restaurants and Things to Do pages are searches by name and town, not exact addresses. Spot-check that each one lands on the right place, especially Kerith House. Twisted Tomato's search points to Blue Ridge, not the McCaysville location.
- The heating page links the Ecobee3 user guide, but the exact Ecobee model in each zone is not recorded. The page subtitle just says "Ecobee thermostat".
