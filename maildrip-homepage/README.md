# MailDrip Homepage

A human-focused marketing homepage for **MailDrip** — email marketing you can
do yourself and get results. Built with plain **HTML, CSS, and vanilla
JavaScript**. No frameworks, no build step, no dependencies.

## Run it

```
cd maildrip-homepage
python3 -m http.server 8080     # or just open index.html in a browser
```

> The Unsplash photos and the Paralucent webfont load from the network, so
> open the page with an internet connection for the full design. Offline,
> every photo falls back to a styled placeholder and type falls back to
> Poppins/Inter/system — the page never breaks.

## Structure

```
maildrip-homepage/
├── index.html          Nav (mega dropdowns) + 8 sections, semantic markup
├── css/style.css       Design tokens, layout, components, responsive, motion
├── js/script.js        Dropdown nav · mobile drawer · FAQ accordion · scroll reveal
├── assets/
│   └── icons/maildrip-logo.svg   Official logo exported from the MailDrip 2025 Figma
└── README.md
```

## Design system

Sourced from the **MailDrip 2025 Figma** (nav + hero frame) and modernized:

| Token | Value | Use |
|---|---|---|
| `--blue` | `#273DF2` | MailDrip blue — logo, links, accents, the hero scribble |
| `--ink` | `#212121` | Headlines and primary buttons (per Figma) |
| `--body` | `#545454` | Body copy |
| `--whisper` | `#8C8C8C` | Microcopy |
| `--cloud` | `#F4F5FB` | Blue-biased tinted sections |

- **Type:** Paralucent (via cdnfonts) for display/body — falls back to
  Poppins/Inter. The wordmark and small UI text use Inter, matching the Figma.
- **Buttons:** rectangular (6px radius), Ink fill / ghost outline, per Figma.
- Color is spent sparingly: blue appears in the logo, links, one scribble,
  one conversion tile, and the final CTA glow — everything else stays neutral.

## Navigation (per IA)

- **Product** ▾ — Overview · Features (Email Campaigns, Marketing Automation,
  Landing Pages, Forms, Audience Segmentation, Analytics, AI Assistant) ·
  Integrations
- **Solutions** ▾ — Small Businesses · Ecommerce · Agencies · Coaches ·
  Creators · Marketing Teams
- **Resources** ▾ — Blog · Tutorials · Guides · Webinars · Templates ·
  Documentation · Help Center · API Docs
- **Pricing** (direct) · Login · Request Demo · **Start Free**

Dropdowns open on hover (desktop) and click/tap, close on Escape and outside
click, and collapse into an accordion inside the mobile drawer.

## Photography

Human-first photos are hotlinked from **Unsplash** (free to use under the
Unsplash License). Each `<img>` carries an `onerror` fallback so a blocked or
removed photo degrades to a branded placeholder instead of a broken image.
To swap a photo, replace the `photo-…` id in the URL or drop a local file in
`assets/images/` and point the `src` there.

| Placement | Subject |
|---|---|
| Hero | Small-business owner at the counter |
| Audience cards | Coach, fashion rack, chef plating, writer, consultant |
| Trust bar | Four customer avatars |

## Accessibility

- Semantic landmarks, one `h1`, ordered headings, skip link
- Dropdowns and accordion use real `<button>`s with `aria-expanded`/`aria-controls`
- Keyboard operable throughout; Escape closes menus; focus states visible
- `prefers-reduced-motion` disables all animation (including the hero scribble)
- Contrast: Ink on white 16:1 · body 7.4:1 · blue on white 8.2:1
