# MailDrip Homepage

A production-quality marketing homepage for **MailDrip** — AI-powered email
marketing for busy people. Built with plain **HTML, CSS, and vanilla
JavaScript**. No frameworks, no build step, no dependencies.

## Run it

Option 1 — just open the file:

```
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

Option 2 — serve it locally (nicer for testing):

```
cd maildrip-homepage
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Structure

```
maildrip-homepage/
├── index.html          All 8 sections, semantic markup
├── css/style.css       Design tokens, layout, components, responsive, motion
├── js/script.js        Header shadow · mobile nav · FAQ accordion · scroll reveal
├── assets/
│   ├── images/         (product screenshots go here)
│   ├── icons/          (icons are currently inline SVG in index.html)
│   └── illustrations/  (the empathy illustration is inline SVG)
└── README.md
```

## Page sections (in order)

1. **Hero** — headline, dual CTA, floating CSS-built dashboard mockup with AI chip
2. **Social proof** — trust statement, placeholder logos, avatars, rating
3. **Empathy** — "built for YOU", write → send → MailDrip handles the rest
4. **Who it's for** — five audience cards + closing conversion tile
5. **Core features** — six feature cards (automation, signup pages, analytics, unlimited contacts, Gmail/provider sending, AI)
6. **How it works** — three-step timeline + CTA
7. **Final CTA** — bold brand-gradient conversion band
8. **FAQ** — accessible accordion (aria-expanded, keyboard operable)

## Design system

Everything is driven by CSS custom properties at the top of `css/style.css`:

- `--primary` `#5227cc` — MailDrip violet (change this one value to retheme)
- `--accent` `#f5a623` — warm accent (ratings, gradient warmth)
- Neutrals `--ink-900 … --ink-050` — text and surface scale
- Type: **Inter** (Google Fonts, with system-font fallback so the page works offline)
- Radii, shadows, and section rhythm are tokenized as well

## Accessibility

- Semantic landmarks (`header/main/section/footer`), one `h1`, ordered headings
- Skip-to-content link
- Accordion uses real `<button>`s with `aria-expanded` / `aria-controls`
- Mobile menu is keyboard operable and closes on `Escape`
- `prefers-reduced-motion` disables all animation
- Color contrast meets WCAG AA (violet on white ≈ 7:1)

## Notes

- Customer logos are neutral placeholders — swap with real logos in
  `assets/images/` when available.
- The dashboard mockup is pure CSS so it stays crisp at every size; replace
  with a real product screenshot later if preferred.
- No fake testimonials or statistics were added, per the brief.
