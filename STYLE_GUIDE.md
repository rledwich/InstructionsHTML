# The Evergreen Bear — Style Guide

Rules for keeping every page of the cabin guide looking and sounding the same. Use it when adding or editing pages. For the file list, hosting, and housekeeping, see [`README.md`](README.md).

---

## Concept

A **dark, immersive guide** that feels like a native phone app, inspired by Apple Maps. The home page has a cabin photo that fades into a blurred copy of itself, with a frosted glass panel on top. Every other page shares the same dark background and the same card components. There is no header bar on subpages.

---

## Colour

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--bg` | `#f4f1ea` | `#141715` | Fallback background (the three unfinished pages) |
| `--surface` | `#ffffff` | `#1f2421` | Card surfaces on those pages |
| `--text` | `#22261f` | `#ecebe6` | Body text on those pages |
| `--muted` | `#6c6f66` | `#a3a69e` | Secondary text |
| `--brand` | `#2c5444` | `#8cc3ac` | Accent |
| `--brand-soft` | `#a9c4b6` | `#4f7a68` | Hover borders |
| `--border` | `#e3ded3` | `#2f3632` | Card borders |

**Direct values used on the dark pages (not tokenised):**

| Value | Usage |
|---|---|
| `#0e1510` | Page background |
| `#f0ece3` | Primary text on dark |
| `#a8d4be` | Sage green accent: icons, back link, step numbers, links, share button |
| `rgba(255,255,255,.07)` | Card and row background |
| `rgba(255,255,255,.1)` | Card border, icon tile background |
| `rgba(255,255,255,.08)` | Dividers between fields and between long steps |
| `rgba(255,255,255,.4)` | Field labels and section labels |
| `rgba(255,255,255,.7)` | Instruction text beside photos |
| `rgba(16,22,18,.65)` | Home page frosted panel (with `blur(28px)`) |
| `rgba(200,100,30,.15)` / `.35` / `#e8a060` | Warning card background, border, and icon |
| `rgba(100,200,140,.15)` / `.35` / `#7dd4a8` | Green pill (`.pill-included`) background, border, and text |
| `#1a2420` | Maps picker sheet background |
| `rgba(8,12,10,.6)` | Maps picker backdrop |
| `rgba(8,12,10,.88)` | Photo viewer backdrop |
| `#fff` | White tile behind remote photos |

---

## Capitalization

| Element | Style | Example |
|---|---|---|
| Page titles (`<h1>`) and home page row titles | Title Case | "Outdoor Grill", "TVs & Streaming" |
| Panel (card) titles (`<h2>`) | Title Case | "Fireplace Troubleshooting", "Good to Know", "Documentation" |
| Numbered step titles (the bold lead-in of each step) | Sentence case | "Check for the pilot light." |
| Instruction body text | Sentence case | "Hold the **START/PAUSE** button for 3 seconds." |
| Field labels, buttons, link text, captions, subtitles | Sentence case | "Book direct", "College sports", "Select to join — Android" |

**Control labels** (the printed names on buttons, knobs, and switches that we call out in instructions, such as ON, OFF, PILOT, HIGH, START/PAUSE, PROGRAM) are written in **bold capitals**, wherever they appear: step titles, instruction text, warnings, and field values. Example: "Turn the knob to **PILOT** and push it in."

Other rules:

- In Title Case, small words (a, an, the, and, to, for, of, in) stay lowercase unless they come first.
- Acronyms and proper nouns keep their own capitalization (WiFi, YouTube TV, Airbnb, VRBO, Fire TV).
- Touch actions: use "Select" or "Touch", never "Tap". Physical buttons use "Press" or "Hold".
- On-screen menu names in apps (Live, Library, Sports) are bold with a normal capital letter, not all caps.
- **Manual links:** the card is titled "Documentation". Each link says "User Manual" with the make and model as the subtitle (for example "Weber Genesis S-335"). No "PDF" or file-type wording.

---

## Punctuation

**Always use the Oxford comma.** In any list of three or more items, put a comma before the final "and", "or", or "&". This applies everywhere: instructions, subtitles, labels, image alt text, and these docs.

| Wrong | Right |
|---|---|
| "the kitchen island, the table or the coffee table" | "the kitchen island, the table, or the coffee table" |
| "Living Room, Primary Bedroom and Basement" | "Living Room, Primary Bedroom, and Basement" |
| "Cover, temperature & care" | "Cover, temperature, & care" |

A pair joined inside one item does not need a comma ("wine and hard cider tasting", "heating and cooling").

---

## Typography

| Element | Font | Size | Weight |
|---|---|---|---|
| Cabin name (home) | `ui-serif` / New York / Georgia | `clamp(1.5rem, 5vw, 2.1rem)` | 600 |
| Tagline | `ui-serif` italic | `1rem` | 400 |
| Address | System sans, uppercase | `0.8rem` | 400 |
| Page title `<h1>` | System sans | `clamp(1.5rem, 5vw, 2rem)` | inherited |
| Card title `<h2>` | System sans | `1.1rem` | bold |
| Row title | System sans | `1.08rem` | 600 |
| Row subtitle | System sans | `0.9rem` | 400 |
| Field label and section label | System sans, uppercase | `0.8rem` | 600 |
| Field value (large) | System sans | `1.35rem` | 600 |
| Field value (small) `.value-sm` | System sans | `1rem` | 500 |
| Instruction text beside photos | System sans | `0.95rem` | 400 |

**System font stack:** `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`

---

## Layout

- **Page:** `#0e1510` background, `#f0ece3` text, `box-sizing: border-box` everywhere.
- **Container:** full width on phones with 16px side padding plus `env(safe-area-inset-*)`. On screens 900px and wider it caps at `680px` and centers. The home page list switches to two columns at that width.
- **Home panel:** `border-radius: 24px`, `margin: -88px 12px 16px`, `backdrop-filter: blur(28px)`.
- **Cards:** `border-radius: 16px`, `padding: 18px 20px`, `margin-bottom: 14px`.
- **Home rows:** `min-height: 76px`, `border-radius: 16px`. Pressing a row scales it to `0.985`.
- **Long steps:** `.steps-spaced` puts a divider line and 26px of space between steps.

---

## Home Page Structure

```
body.home-page
├── .page-bg               ← fixed, blurred cabin photo (blur 20px, scale 1.06)
├── .hero
│   └── .hero-bg           ← sharp cabin photo, CSS mask fades the bottom out
└── .sheet-wrap            ← fade-up entrance animation
    ├── .sheet-icon-wrap   ← squircle icon, straddles the photo and panel
    └── main.container
        ├── .sheet-titles  ← cabin name, tagline, address
        ├── .section-label ("Inside the Cabin")
        ├── nav.guide-list ← indoor rows, in this order:
        │     WiFi, TVs & Streaming, Dishwasher, Coffee Maker, Fireplace,
        │     Heating & Air Conditioning, Laundry
        ├── .section-label ("Outdoors", 24px gap above)
        ├── nav.guide-list ← outdoor rows, in this order:
        │     Hot Tub, Outdoor Grill, Outdoor Deck Firepit, EV Charger
        ├── .section-label ("Local Favorites")
        ├── nav.guide-list ← Restaurants, Things to Do
        ├── .section-label ("Come Back Soon")
        └── nav.guide-list ← "Book Your Next Stay" row
footer.site-footer         ← managed-by line, email and phone (each on its own line), booking note
```

---

## Subpage Structure

```
body
└── main.container
    ├── a.back                  ← "Cabin Guide" with a left chevron
    ├── .page-title             ← icon tile + <h1>
    ├── img.page-banner         ← optional wide photo (3:2 crop, opens in the viewer)
    ├── section.card(s)         ← instructions
    ├── section.card.card-warning   ← optional, for gas appliances
    └── section.card            ← "Documentation" with the manual link
script lightbox.js              ← only on pages with enlargeable photos
script maps-picker.js           ← only on pages with place links (restaurants, things to do)
```

Subpages have no header bar and no footer. The back link and the page title are the navigation.

---

## Components

### Cards and fields
```html
<section class="card">
  <h2>Card Title</h2>
  <div class="field">
    <span class="label">Label</span>
    <span class="value">Large value</span>   <!-- or -->
    <span class="value-sm">Descriptive text</span>
  </div>
</section>
```

### Numbered steps
Short steps use `<ol class="steps">`. Long steps with photos use `<ol class="steps steps-spaced">`. The step title is the bold lead-in:
```html
<li>
  <strong>Check for the pilot light.</strong>
  <p class="step-note">Extra text under the title.</p>
</li>
```

### Text with a photo on the right
Put one or more `.media-row` blocks inside a step. Portrait photos display 104px wide. Add `class="wide"` for landscape photos (140px).
```html
<div class="media-row">
  <p>Instruction text.</p>
  <img src="images/x/thing-web.jpg" data-full="images/x/Thing.jpeg" alt="…" width="300" height="400">
</div>
```

### Remote photo beside steps
Wrap the list and a `<figure class="remote-figure">` in `<div class="card-split">`. The photo sits on a white tile so a black remote stays visible.

### Page banner
`<img class="page-banner" …>` directly under the page title. Crop the photo to 3:2 and point `data-full` at the original.

### Click-to-enlarge photos
Add `data-full="path/to/original"` to any image and load `<script src="lightbox.js" defer></script>`. Clicking or touching the image opens the original over a dimmed, blurred page. Esc, a click, or the × button closes it. Do not add `data-full` to small animated GIFs.

### Warning card
`section.card.card-warning` with a triangle icon and `.warning-text`. Every gas appliance page (fireplace, grill, firepit) has one with this wording: if you smell gas, shut it off, keep away, call the host, and call 911 if the smell continues.

### Documentation link
```html
<section class="card">
  <h2>Documentation</h2>
  <a class="doc-link" href="…" target="_blank" rel="noopener">
    <span class="doc-text">
      <span class="doc-title">User Manual</span>
      <span class="doc-sub">Make and model</span>
    </span>
    <!-- chevron svg -->
  </a>
</section>
```

### Place link and maps picker
Used on the Restaurants and Things to Do pages. Each place is a `<button class="place-link">` with the name, a short description or the town, and a pin icon. Selecting it opens a bottom sheet with "Open in Apple Maps", "Open in Google Maps", and Cancel. Load `<script src="maps-picker.js" defer></script>` on any page that uses it.
```html
<button class="place-link" type="button" data-name="Mercier Orchards" data-query="Mercier Orchards, Blue Ridge, GA">
  <span class="place-text">
    <span class="place-title">Mercier Orchards</span>
    <span class="place-sub">Blue Ridge, GA</span>
  </span>
  <!-- pin svg, class="pin-icon" -->
</button>
```
- `data-name` is the name shown in the sheet ("Get directions to …"). Write `&` as a plain `&` here.
- `data-query` is the map search: the place name plus its town and state. Both map links are built from it.
- A card can start with a `.card-body` paragraph describing the place, followed by one or more place links.

### Other components
- **Green pill:** `.pill-included` for short highlights: "Included with your stay" next to the YouTube TV logo, "Free for guests" on the EV charger card, and "Just 2 miles away!" on Bear Claw Vineyards. Inside a place link, add `style="align-self:flex-start;margin-top:6px"` so it sits under the subtitle.
- **Animation in a card:** `<img class="card-media" src="….gif">` shows a GIF at full card width.
- **Copy button:** `.copy-btn` on a `.value.mono` field. Uses the clipboard API, with an `execCommand` fallback for plain HTTP and older iOS. Turns green for 2 seconds after copying.
- **WiFi QR code:** `images/wifi-qr.png`, made with the Python `qrcode` library (`fill_color="#0e1510"`, white background). iPhones join by scanning it with the Camera app.
- **Join button (Android only):** `.join-btn` uses the `WIFI:` link, which iOS ignores. Inline JavaScript hides it unless `navigator.userAgent` contains "Android".
- **Booking cards:** `.book-card` shows the platform logo on the left and a short link label on the right ("Book direct", "View on Airbnb"), linking to the listing. The direct booking card comes first. Logos are the official files recolored white so they read on the dark cards (Booking.com keeps its light blue ".com"). Taller logos get a size class such as `.book-logo-vacasa`.
- **Share button:** `.share-btn` on the booking page opens the phone's share sheet, or copies the link when sharing is unavailable.

---

## Images

**Naming and folders**

- One folder per page under `images/` (for example `images/outdoorgrill/`). File names are **case-sensitive** on the live site, so keep them exactly as saved.
- Keep the **original** photo and make a small `*-web.jpg` copy. The page shows the copy, and `data-full` points to the original.

**Making web copies** (Pillow, in Python)

| Use | Size | Quality |
|---|---|---|
| Thumbnail beside text | longest side 400px (portrait 300×400, landscape 400×300) | 80, progressive |
| Banner | 3:2 crop of the original | 84, progressive |
| Remote photo | height about 860px | 82 |

**Animated GIFs:** keep them to roughly 0.5–1.5 MB. Shrink to 200–320px wide, drop to 5–8 frames per second, and use 32–64 colors. Never put a raw phone video in the project: Cloudflare rejects any file over 25 MB.

**Home page images**

| File | Usage |
|---|---|
| `images/cabin-bg.jpg` | Header photo and blurred background (1400×1048, about 350 KB) |
| `images/profile-icon.png` | Squircle icon and favicon (400×400) |

**Icon display:** 110px, `border-radius: 26px`, `outline: 2px solid rgba(255,255,255,.18)`.

---

## Animations

```css
@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
```
Applied to `.sheet-wrap` on the home page: `0.45s cubic-bezier(.22,.68,0,1.2)`.

---

## Adding a New Subpage

1. Copy a finished page with a similar layout (`fireplace.html` for steps with photos) and rename it.
2. Change `<title>`, the icon in `.page-title`, and the `<h1>` (Title Case).
3. Write panel titles in Title Case, step titles in sentence case, and control labels in bold capitals. Use the Oxford comma in every list.
4. Add photos, make web copies, and set `data-full` on each image.
5. For a gas appliance, add the warning card. If a manual exists, add a Documentation card. For a list of places, use place links and load `maps-picker.js`.
6. Add a matching `.row` to `index.html` and place it in the list order shown above.
7. Preview on a phone, then deploy.

---

## Property and Management

| | |
|---|---|
| **Property** | The Evergreen Bear |
| **Address** | 741 Price Road, Blue Ridge, GA 30064 |
| **Manager** | Unwind Luxury Vacations |
| **Property page** | https://unwindluxuryvacations.com/property/evergreen-bear-ea6c |
| **Email** | booking@unwindluxuryvacations.com |
| **Phone** | (501) 570-6174 |
| **Live site** | https://evergreenbear.blueridgega.workers.dev |
