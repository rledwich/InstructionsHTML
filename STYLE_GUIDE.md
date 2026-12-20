# The Evergreen Bear — Style Guide

A reference for maintaining visual consistency when adding or editing pages in the cabin guide.

---

## Concept

The app has a **dark, immersive feel** throughout — inspired by native mobile apps like Apple Maps. The home page features a full-bleed cabin photo with a gaussian-blurred version behind a frosted glass content panel. Subpages share the same dark background and component language.

---

## Colour

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--bg` | `#f4f1ea` | `#141715` | Fallback background |
| `--surface` | `#ffffff` | `#1f2421` | Card surfaces |
| `--text` | `#22261f` | `#ecebe6` | Body text |
| `--muted` | `#6c6f66` | `#a3a69e` | Secondary text |
| `--brand` | `#2c5444` | `#8cc3ac` | Accent (links, buttons) |
| `--brand-soft` | `#a9c4b6` | `#4f7a68` | Hover borders |
| `--border` | `#e3ded3` | `#2f3632` | Card borders |

**Direct colour values used (not tokenised):**

| Value | Usage |
|---|---|
| `#0e1510` | Global body background, page-bg base |
| `#f0ece3` | Primary text on dark surfaces |
| `#a8d4be` | Sage green accent — icons, back link, step numbers, copy button active |
| `#2c5444` | Dark green — join button, copy button active state |
| `rgba(255,255,255,.07)` | Card background on dark |
| `rgba(255,255,255,.1)` | Icon tile background on dark |
| `rgba(255,255,255,.4)` | Labels on dark |
| `rgba(255,255,255,.08)` | Field dividers on dark |

---

## Typography

| Element | Font | Size | Weight |
|---|---|---|---|
| Cabin name (home) | `ui-serif` / New York / Georgia | `clamp(1.5rem, 5vw, 2.1rem)` | 600 |
| Tagline | `ui-serif` italic | `1rem` | 400 |
| Address | System sans | `0.8rem` uppercase | 400 |
| Page title `<h1>` | System sans | `clamp(1.5rem, 5vw, 2rem)` | inherited |
| Row title | System sans | `1.08rem` | 600 |
| Row subtitle | System sans | `0.9rem` | 400 |
| Field label | System sans uppercase | `0.8rem` | 600 |
| Field value (large) | System sans | `1.35rem` | 600 |
| Field value (small) | System sans | `1rem` | 500 |
| Section label | System sans uppercase | `0.8rem` | 600 |

**System font stack:** `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`

---

## Layout

- **Global body:** `#0e1510` background, `#f0ece3` text, `box-sizing: border-box` everywhere
- **Container:** full width on mobile, capped at `680px` on desktop (960px for home grid), with `env(safe-area-inset-*)` padding
- **Home panel:** `border-radius: 24px`, `margin: -88px 12px 16px`, `backdrop-filter: blur(28px)`, `background: rgba(16,22,18,0.65)`
- **Cards:** `border-radius: 16px`, `background: rgba(255,255,255,.07)`, `border: 1px solid rgba(255,255,255,.1)`, `padding: 18px 20px`, `margin-bottom: 14px`
- **Rows:** `min-height: 76px`, `border-radius: 16px`, press state scales to `0.985`

---

## Home Page Structure

```
body.home-page
├── .page-bg               ← fixed, blurred cabin photo (blur: 20px, scale: 1.06)
├── .hero
│   └── .hero-bg           ← sharp cabin photo, CSS mask fades bottom 45%→100%
└── .sheet-wrap            ← fade-up entrance animation
    ├── .sheet-icon-wrap   ← squircle icon, margin-top: -40px straddles seam
    └── main.container
        ├── .sheet-titles  ← cabin name + tagline + address
        ├── .section-label ("Your Stay")
        └── nav.guide-list ← grid of .row links
```

---

## Subpage Structure

```
body
└── main.container
    ├── a.back             ← sage green, chevron left + "Cabin Guide"
    ├── .page-title        ← icon tile + <h1>
    └── section.card(s)    ← content
```

Subpages have **no header bar** — the back link and page title serve as navigation. The dark background and card styles match the home page panel.

---

## Components

### Cards & Fields
```html
<section class="card">
  <div class="field">
    <span class="label">Label</span>
    <span class="value">Large value</span>
    <!-- or -->
    <span class="value-sm">Descriptive text</span>
  </div>
</section>
```

### Numbered Steps
```html
<ol class="steps">
  <li>Step one.</li>
  <li>Step two.</li>
</ol>
```

### Copy Button
Attach to a `.value.mono` field. Calls `copyPassword()` or equivalent JS. Flashes `.copied` class (green) for 2 seconds on success. Uses `execCommand` fallback for HTTP/older iOS.

### WiFi QR Code
Generated via Python `qrcode` library with `fill_color="#0e1510"` and `back_color="white"`. Stored at `images/wifi-qr.png`.

### Join Button (Android only)
Hidden via inline JS on non-Android devices:
```js
const isAndroid = /Android/.test(navigator.userAgent);
if (!isAndroid) { /* hide button */ }
```

---

## Images

| File | Usage | Size |
|---|---|---|
| `images/cabin-bg.jpg` | Hero photo + blurred background | 1400×1048, ~348 KB |
| `images/profile-icon.png` | Home page squircle icon, favicon | 400×400, ~268 KB |
| `images/wifi-qr.png` | WiFi auto-join QR code | Generated |
| `images/Silhoutte-With-NoText.svg` | Unused (previous iteration) | — |

**Icon display:** 110px, `border-radius: 26px` (squircle), `outline: 2px solid rgba(255,255,255,.18)`

---

## Animations

```css
@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
```
Applied to `.sheet-wrap` on page load: `0.45s cubic-bezier(.22,.68,0,1.2)`.

---

## Adding a New Subpage

1. Copy `wifi.html` as a starting point
2. Update `<title>`, the page title icon SVG, and `<h1>`
3. Replace card content — use `.field` + `.label` + `.value` or `.value-sm` for data, `.steps` for instructions
4. Add a matching `.row` entry in `index.html`
5. No header bar needed — the back link handles navigation

---

## Property & Management

| | |
|---|---|
| **Property** | The Evergreen Bear |
| **Address** | 741 Price Road, Blue Ridge, GA 30064 |
| **Manager** | Unwind Luxury Vacations |
| **Property page** | https://unwindluxuryvacations.com/property/evergreen-bear-ea6c |
| **Email** | booking@unwindluxuryvacations.com |
| **Phone** | (501) 570-6174 |
| **Live site** | https://evergreenbear.blueridgega.workers.dev |
