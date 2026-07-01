# MailDrip — Homepage Low-Fidelity Wireframe Spec

**Deliverable:** Research-backed, Figma-ready lo-fi homepage wireframe.
**Fidelity:** Structural only — greyscale, boxes, placeholders. No brand colour, imagery, or final copy.
**Companion file:** [`maildrip-homepage.html`](./maildrip-homepage.html) — open in a browser to see the layout rendered.

> **How to use this doc:** Each section lists its **objective**, **layout**, **content hierarchy**, **components**, **CTA placement**, and a **rationale** note (UX / conversion / SEO). Rebuild top-to-bottom in Figma as a single-column, 1080px-wide desktop frame (stack to 1 column at ≤780px for mobile).

---

## Design goals (what the page must accomplish)

A visitor should answer these within seconds of scrolling:

| Question | Section that answers it |
|---|---|
| What is MailDrip? | 1 Hero |
| Who is it for? | 1 Hero → 8 Who It's For |
| Why is it different? | 1 Hero → 5 AI → 6 Why Choose |
| What problems does it solve? | 3 Why MailDrip |
| What can I accomplish? | 4 Core Features → 7 How It Works |
| Why should I trust it? | 2 Trusted By → 9 Social Proof |
| How do I get started? | Persistent nav CTA → 7 How It Works → 12 Final CTA |

**Conversion arc:** Awareness (1–2) → Understanding (3–5) → Confidence (6–9) → Conversion (10–12). Every screen carries the primary CTA within reach.

---

## Global Navigation (sticky)

**Layout:** Sticky top bar. `Logo` (left) · primary links (center-left) · utility + CTAs (right).

**Links & CTA order (left→right):** Logo · Product ▾ · Solutions ▾ · Resources ▾ · Pricing · Login · **Request Demo** (outline) · **Start Free** (filled).

**CTA hierarchy:** `Start Free` = filled/primary (self-serve conversion). `Request Demo` = outline/secondary (sales-led, team buyers). `Login` = plain text link. Pricing is a **direct link** (no menu) because it's high-intent.

### Mega-menu contents

- **Product ▾** — *Overview* · **Features:** Email Campaigns, Marketing Automation, Landing Pages, Forms, Audience Segmentation, Analytics, AI Assistant · *Integrations*
- **Solutions ▾** — Small Businesses · Ecommerce · Agencies · Coaches · Creators · Marketing Teams
- **Resources ▾** — split into two columns to tame 9 items:
  - *Learn:* Blog · Tutorials · Guides · Webinars · Templates
  - *Build & support:* Documentation · Help Center · API Docs · Product Updates

> **Rationale:** Clean 4-item primary nav + grouped mega-panels keep discovery easy without overwhelming. A persistent, always-visible `Start Free` means the user never has to hunt for the conversion path.

---

## Section 1 — Hero

- **Objective:** Communicate what MailDrip does, who it's for, and why it's different — instantly.
- **Layout:** Two-column split. **Left:** copy stack. **Right:** product mockup placeholder (~230px tall box). Stacks vertically on mobile with copy first.
- **Content hierarchy:**
  1. Eyebrow: `AI-assisted email marketing`
  2. H1 (outcome-led): *"Grow your business with email marketing that runs itself"*
  3. Supporting copy (1–2 lines): capture leads, AI writes/sends/optimizes.
  4. CTA row · 5. Risk-reversal microcopy · 6. Rating / social proof.
- **Components:** Eyebrow, H1, lede paragraph, primary + secondary button, mockup placeholder, trust microcopy line, star-rating + count.
- **CTA placement:** `Start Free` (primary) + `Request Demo` (secondary), directly under supporting copy. Trust line (`No credit card · Unlimited contacts · Set up in minutes`) sits immediately below the buttons.

> **Rationale:** Lead with the *outcome* (business growth), not the mechanic (sending email) — this is the biggest differentiator vs. commodity ESPs. Risk-reversal + rating placed at the point of hesitation (right under the CTA) is a well-documented conversion lever.

---

## Section 2 — Trusted By

- **Objective:** Borrow credibility before asking for attention on features.
- **Layout:** Full-width, centered. One-line credibility statement + single row of 6 greyscale logo placeholders.
- **Components:** Short statement (`Trusted by 10,000+ growing businesses`), logo strip.
- **CTA placement:** None (trust-only band).

> **Rationale:** A quiet, single-row logo bar reassures skeptics without competing with the hero CTA. Kept greyscale so it reads as "proof," not decoration.

---

## Section 3 — Why MailDrip (value proposition)

- **Objective:** Explain core value in outcomes *before* diving into features.
- **Layout:** Centered heading + intro, then a 3-column benefit-card grid (5 core benefits, room for a 6th).
- **Content hierarchy:** Eyebrow → H2 → intro line → benefit cards.
- **Benefit cards:** Grow your audience · Convert into customers · Automate the busywork · Improve performance · Save time with AI. Each = icon + short title + one-line description.
- **CTA placement:** None (comprehension band).

> **Rationale:** Visitors buy outcomes, not features. Reframing the product around results primes the feature detail that follows. Cards are scannable in a single pass — low cognitive load.

---

## Section 4 — Core Platform Features (grouped)

- **Objective:** Introduce the platform via **grouped capability categories**, not a long list.
- **Layout:** Centered heading + 2×2 card grid. Each card = group title + one-line value + feature chips + a small preview placeholder.
- **Groups (customer-lifecycle order):**
  - **Grow Your Audience** — Forms, Landing Pages
  - **Engage Your Audience** — Email Campaigns, Segmentation
  - **Automate Your Marketing** — Drip Campaigns, Marketing Automation
  - **Improve Performance** — Analytics, AI Recommendations, List Intelligence
- **CTA placement:** Each card deep-links ("Explore →") to its full feature page (not shown in lo-fi; note the link target).

> **Rationale:** Chunking ~9 features into 4 job-based groups follows the Grow→Engage→Automate→Improve lifecycle, reducing cognitive load and aiding discovery. Deep links feed feature-page SEO and let users self-select what matters to them (progressive disclosure).

---

## Section 5 — AI Throughout MailDrip

- **Objective:** Present AI as **embedded across the platform**, not a separate product.
- **Layout:** Two-column split. **Left:** heading + stacked AI-capability rows. **Right:** "AI-in-context" mockup (assistant panel inside an editor).
- **AI capabilities:** AI Email Writing · AI Campaign Generation · AI Landing Page Assistance · AI Deliverability Insights · AI Campaign Optimization.
- **Components:** Eyebrow, H2, lede, capability list rows (icon + name + benefit), contextual mockup placeholder.
- **CTA placement:** Optional inline text link ("See AI in action →"). No hard CTA.

> **Rationale:** Framing AI *inside* real workflows (writing, generation, deliverability, optimization) signals depth over hype and differentiates from bolt-on "AI feature" competitors. Every line emphasizes the benefit (save time / lift results), not the technology.

---

## Section 6 — Why Choose MailDrip (differentiators)

- **Objective:** State unique differentiators / handle objections.
- **Layout:** Centered heading + 4×2 icon-card grid (8 cards).
- **Cards:** Flexible Pricing · Unlimited Contacts · Gmail + SMTP + Provider Support · List Intelligence · AI Assistance · Beginner Friendly · Built to Scale · No Credit Card Required.
- **Components:** Icon + short title + one-line supporting text per card.
- **CTA placement:** None (each card pre-empts a buying doubt).

> **Rationale:** An objection-handling grid neutralizes the top hesitations (cost, list limits, deliverability, learning curve, lock-in) right before pricing and the final CTA. 4×2 is scannable in seconds.

---

## Section 7 — How It Works (3 steps)

- **Objective:** Show the product is fast and easy to adopt.
- **Layout:** Centered heading + 3 equal step cards, connected by arrows (→ desktop, ↓ mobile).
- **Steps:**
  1. **Capture Leads** — build forms & landing pages.
  2. **Engage Automatically** — create campaigns & automations.
  3. **Grow Your Business** — track performance & improve with AI.
- **Components:** Numbered badge, step title, one-line description, small visual placeholder, connecting arrows.
- **CTA placement:** Optional `Start Free` under the row (reinforcement point).

> **Rationale:** A 1-2-3 model lowers *perceived effort* ("I can do this"). Steps intentionally map back to the Section 4 feature groups so the product feels coherent, not a pile of tools.

---

## Section 8 — Who It's For (audience segments)

- **Objective:** Let each visitor self-identify and see relevance.
- **Layout:** Centered heading + 3×2 audience-card grid (6 cards).
- **Cards:** Small Businesses · Ecommerce Brands · Coaches · Agencies · Creators · Marketing Teams — each = icon + segment + one-line "how MailDrip helps you."
- **CTA placement:** Each card links to its Solutions page.

> **Rationale:** Self-identification ("that's me") raises perceived fit and conversion. Cards double as internal links to segment landing pages — strong for segment-specific search intent (SEO).

---

## Section 9 — Social Proof

- **Objective:** Stack credibility to its peak right before the ask.
- **Layout:** Centered heading → 4-stat metric row → 3 testimonial cards → 5-logo strip.
- **Metrics (placeholders):** 10k+ active businesses · 500M+ emails/mo · 32% avg open-rate lift · 4.8★ rating.
- **Testimonials:** 3 quotes from *different* audience segments (e.g. small business, ecommerce, AI/deliverability), each with avatar + name/role placeholder.
- **CTA placement:** None (pure credibility band).

> **Rationale:** Combining hard metrics + human quotes + logos gives both quantitative and qualitative proof. Diverse quotes echo Section 8's "this is for me" and maximize trust just before pricing.

---

## Section 10 — Flexible Pricing Preview

- **Objective:** Answer "can I afford this?" without a full pricing table.
- **Layout:** Centered heading + intro, then 2 model cards (PAYG vs. Subscription), then a trust-chip row + single strong CTA.
- **Cards:** **Pay As You Go** (occasional senders) · **Subscription Plans** (regular senders, emphasized). Trust chips: Unlimited Contacts · No Hidden Fees · No Credit Card.
- **CTA placement:** `View full pricing →` (primary) centered below the cards; each card also has its own secondary CTA.

> **Rationale:** Preview, don't overwhelm. Two clear models + trust chips resolve affordability anxiety; the detailed comparison lives on the dedicated pricing page, where a single strong CTA routes serious buyers.

---

## Section 11 — Resource Preview

- **Objective:** Show MailDrip helps users succeed beyond the product; capture top-of-funnel visitors.
- **Layout:** Centered heading + 4-card grid.
- **Cards:** Blog · Tutorials · Webinars · Guides — each = thumbnail placeholder + type + one-line description.
- **CTA placement:** Optional `Explore resources →`; each card links to its hub.

> **Rationale:** Education builds authority (trust) and captures organic search traffic (SEO). It also gives not-ready-to-buy visitors a low-commitment next step instead of a dead end.

---

## Section 12 — Final CTA

- **Objective:** Convert the warmed-up visitor.
- **Layout:** Full-width inverted (dark) band, centered. Bold H1-scale headline + one supporting line + dual CTA + trust microcopy.
- **Content:** Headline *"AI-powered marketing, made simple."* Support: *"Start in minutes. Built for growing businesses. No credit card required."*
- **CTA placement:** `Start Free` (primary) + `Request Demo` (secondary), centered. Trust line beneath: `No credit card · Unlimited contacts · Cancel anytime`.

> **Rationale:** Inverted band visually signals "the decision point." Reiterating risk-reversal at the moment of highest intent removes the final friction. Same CTA pair as the hero = consistent, learnable conversion path.

---

## Cross-cutting UX principles applied

- **Reduced cognitive load** — features chunked into 4 groups; Resources nav split into 2 columns; short one-line descriptions everywhere.
- **Grouping / related info** — capability groups, audience cards, objection grid.
- **No long paragraphs** — max ~2 lines of body copy per block.
- **Clear hierarchy** — consistent eyebrow → H2 → intro → cards rhythm; alternating background shades separate sections.
- **Awareness → conversion flow** — section order engineered as a funnel.
- **Progressive disclosure** — homepage previews; depth lives on feature/pricing/solutions pages via deep links.
- **Outcomes before functionality** — Sections 3, 5, and 7 sell results first.
- **Scannability** — headings, cards, whitespace, and visual hierarchy throughout; every screen keeps a CTA in reach.

## Figma rebuild checklist

- [ ] Desktop frame at 1080px content width; define an 8px spacing grid.
- [ ] Build reusable components: Button (primary/ghost/link), Feature Card, Icon Card, Stat, Testimonial, Logo placeholder, Section header (eyebrow+H2+intro).
- [ ] Recreate sticky nav + 3 mega-menu panels as a component set.
- [ ] Lay out sections 1–12 in order; alternate light / light-grey backgrounds; final CTA on dark.
- [ ] Add a mobile variant (≤780px) collapsing all multi-column grids to a single column.
- [ ] Keep everything greyscale until value & UX are validated — then hand to visual design.
