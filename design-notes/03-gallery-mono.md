# 03 — Gallery Mono: the chosen direction (supersedes Route / Night Run)

## Why we changed

The first build followed Direction B, **Route / Night Run** (graphite-green Midnight, warm Chalk, amber Sodium, green-tinted night scrims, coloured status pills). Looking at it beside the four supplied reference shots — **AVERRA**, **Carvia**, **SENE**, **VELORA** — one root problem stood out: the accent costume was competing with the car photography. Amber buttons, green night scrims and coloured pills made a premium, founder-led dealership read like a category template, and the interface was asking for attention the cars should own.

We kept the *structure* that was working — route/provenance, origin ≠ condition, the inspection caveat, reservation-first flow, Barlow Condensed / Barlow / IBM Plex Mono, and the pinned Arrival sequence — and removed the colour costume. The result is **Gallery Mono / Route**.

## The idea

> Take the colour out. Let the cars speak.

Cars are the only colour on the site. The interface is a neutral gallery wall: graphite ink, warm gallery paper and white surfaces. It frames the photograph, labels it precisely and gets out of the way.

Three pillars:

1. **Car first** — a full-bleed night GLE hero and the pinned Arrival sequence do the wanting; interface furniture stays quiet.
2. **Quiet frame** — no amber, no green, no decorative accent. Paint, glass and chrome in the photos supply every hue.
3. **Clear route** — origin, condition and handover stay separate and legible; in-stock cars invite inspection in Ibadan, China-sourced cars say plainly there is none before arrival.

## What each reference gave us

| Reference | Borrowed | Left behind |
| --- | --- | --- |
| **AVERRA** | Dark full-bleed hero, white headline with one underlined word, **one white pill search dock** that actually searches (`?q=&collection=#search`), counts/meta under the dock | Extra feature card and hero chrome |
| **Carvia** | Light grey canvas (`chalk-soft`), three white stat tiles, white rounded listing tickets, pill search/selects/chips with a black active chip, bottom sourcing band | Dense marketplace nav / carousel noise |
| **SENE** | Confident condensed display type, generous whitespace, premium feel without props | Surface decoration |
| **VELORA** | Editorial pacing: one large statement, one short supporting line, then the metal | Long-form copy blocks |

Guides read from `awesomeakokayo/ai-design`: colour system (03), art direction (08), critique (12), design review playbook.

## Palette (final tokens in `src/app/globals.css`)

| Token | Hex | Role |
| --- | --- | --- |
| `midnight` | `#0D0E10` | Graphite ink — hero scrims, dark bands, footer text on paper |
| `midnight-soft` | `#18191C` | Ink button hover, lifted dark panels |
| `chalk` | `#F4F3EF` | Warm gallery paper — default page field, text on ink |
| `chalk-soft` | `#EAE9E4` | Marketplace canvas, alternating bands |
| `chalk-deep` | `#D9D7D1` | Selection, pressed states, quiet fills |
| `sodium` | `#FFFFFF` | White surfaces, and the "light signal" on ink (focus outline, active dots, accents on dark) |
| `mist` | `#A9ABAE` | Secondary text and rules on graphite ink |
| `slate` | `#5A5D61` | Secondary text on paper, canvas and white |
| `danger` / `danger-light` | `#B42318` / `#FFB4A3` | Functional form errors only |

Hero scrims use neutral `#0A0B0D`. Legacy code names remain for continuity: `midnight` = ink, `chalk` = paper, `sodium` = white signal. **Never hard-code amber or green again.**

Contrast (WCAG 2.1): ink on paper 17.39:1 · ink on white 19.31:1 · slate on paper 5.96:1 · slate on `chalk-soft` 5.44:1 · slate on white 6.62:1 · mist on ink 8.39:1 · danger on white 6.57:1. Secondary-text floor is **5.44:1**, above AA (4.5:1) even for small labels.

## Visual vocabulary

- **Search dock** — the one white object on the night hero: pill container, make/model input, collection select, dark "Search cars" pill. Submits to `/inventory?q=…&collection=…#search`; the inventory page reads both params on load and keeps them in sync as filters change.
- **Listing tickets** — white `rounded-[1.4rem]` cards with a soft neutral shadow, split `From` above price, stock no. + year/condition eyebrow, meta row, tagline, arrow pill, origin footer. On `chalk-soft` or `chalk`, never stacked on photos.
- **Status pills, shape not colour** — in stock: white pill, ink text, *filled* dot. Sourced: dark translucent pill, chalk text, *hollow ring* dot. Meaning survives greyscale and colour-blind viewing.
- **Section rails** — hairline rule with mono index, label and trail; the editorial layer around the marketplace layer.
- **Signal underline** — uses `currentColor`, so one class works on paper and ink; dark headings use a white underline on the one emphasised word.
- **Buttons** — dark solid (hovers to `midnight-soft`), white "light", outline; `midnight` inverts to transparent ink on white; `sodium` white → chalk. No accent fills.
- **Focus** — default two-tone ring (white outer outline + ink inner shadow, in `@layer base` so utilities can refine it). Composite controls draw their own: the search dock field turns into a chalk pill with a 2px inset ink frame; the inventory search takes an ink ring offset on the grey canvas.
- **Logo** — wordmark + city line, dot is quiet ink (white on dark), not an accent.
- **Stamp** — circular customs-style watermark (house name, Ibadan, RC 9301384), used as field texture and endorsement, never repeated on cards.

## Typography

Unchanged from Route, and still one of the strongest parts of the identity: **Barlow Condensed** 700 uppercase for display, **Barlow** 400–600 for body and UI, **IBM Plex Mono** 500 for prices, stock numbers, routes and stage labels. No new typefaces. Tight leading on display (0.8–0.86), 16–18px body at 1.55–1.65 line-height.

## Motion

1. **One cinematic move** — the pinned Arrival sequence on the homepage; natural scroll, never hijacked; snap-style carousel on mobile.
2. **Quiet reveals around it** — display headings rise word by word (`TextReveal`, 55ms stagger, 0.72s expo ease, one viewport observer per heading); editorial and car photography settles from a gentle 1.06 crop (`ImageReveal`, 1.35s, no opacity fade); the hero image settles 1.12 → 1.04 and drifts 0 → 14% with scroll; the vehicle gallery crossfades with a 1.04 → 1 settle. All viewport-triggered once, transform/opacity only, no layout reads or ambient loops.
3. **Everything else snaps** — 180–320ms decelerating transitions on hover, focus, gallery controls and timeline states; no bounce, no preloader.
4. **Reduced motion is a state** — `Reveal`, `TextReveal`, `ImageReveal` and `HeroImage` render static under `prefers-reduced-motion`; a `[data-reveal]` CSS override plus a `<noscript>` style keep content visible even before hydration or without JavaScript. Content is never hidden behind animation.
5. **No video tax** — no autoplay video; sized, lazy-loaded images for Nigerian mobile data.

## Copy discipline

Every page was trimmed: each word and sentence must earn its place. Each page leads with one headline, one short deck, then the cars or the next step. No filler, no invented proof (ratings, volumes, testimonials), and every placeholder/disclaimer stays honest.

## Critique log

| Round | Finding | Change |
| --- | --- | --- |
| 1 | Hero felt busy and warm-scrimmed; amber CTA and featured card competed with the car | AVERRA-style full-bleed night hero with neutral `#0a0b0d` scrims, white underline on "you.", no featured card; added white pill search dock |
| 2 | Inventory read as an editorial dark page, harder to scan stock than the Carvia reference | Moved inventory to `chalk-soft` canvas with white stat tiles, a white pill filter panel, black active chips and white listing tickets; sourcing band moved to `bg-midnight` |
| 3 | Coloured status pills and route decorations introduced a second signal next to the photos | Status pills made monochrome by shape (filled dot vs ring); all route/Stamps switched to ink/mist/white |
| 4 | Pinned sequence and mobile drawer still carried green-tinted gradients | Neutralised to `#0a0b0d`/`#1f2024 → #0d0e10`; mobile cards rounded, white type |
| 5 | Secondary text at low opacity (`text-midnight/60`, `text-chalk/70`) risked falling below AA, especially on `chalk-soft` | Replaced with `text-slate` / `text-mist` solids; contrast floor now 5.44:1 |
| 6 | `/design` still documented the old amber system | Rewritten as the Gallery Mono board; later removed from the public site on request (these notes remain the design record) |
| 7 | Mobile Private Garage input and vehicle spec underline overflowed / collided | Input now `w-full sm:flex-1`; `.route-rule` no longer stretches; spec meta spacing opened up |
| 8 | Pluralisation bug in inventory result count ("1 vehicles match") | Fixed singular/plural copy |
| 9 | Search dock active state drew a harsh rectangular ring inside the pill: the unlayered global `:focus-visible` rule beat Tailwind's focus utilities | Moved the default focus rule into `@layer base` so components can refine it; the active dock field is now a rounded chalk pill with a 2px inset ink frame and ink icon/label, and the dark submit button takes an offset ink ring |
| 10 | The static Gallery Mono pass read clean but flat: display type, car photography and the hero all arrived the same way | Added the subtle Framer Motion layer — word-level heading reveals, image settle reveals, hero parallax and gallery crossfade — while keeping the pinned Arrival sequence as the one cinematic move and preserving reduced-motion/no-JS fallbacks |

## QA (this pass)

- `npx tsc --noEmit` — clean. `npm run lint` — 0 errors, 0 warnings (fixed one `set-state-in-effect` error in the header by keying menu state to the current pathname; removed an unused helper).
- `npm run build` — passes; all routes prerender except the dynamic inventory index.
- axe-core + overflow + console audit on the production build — 9 routes × desktop 1440 / mobile 390 = 18 checks: **0 violations, 0 horizontal overflow, 0 console errors**.
- Focused colour-contrast axe pass across 8 routes — **0 violations**. (The former `/design` board was removed from the public routes; its swatch-caption contrast fix was verified before removal.)
- Flow script (`scripts/verify-flows.mjs`) on the production build — **28/28**: hero search → inventory URL sync, result count, clear filters, China chip, empty state + reset, Private Garage validation/success, vehicle enquiry validation/success on mobile, track demo lookup and empty lookup error, mobile menu open/scroll-lock/Escape/navigate-close/reset, and removal of the old `/design` route (404, no links or copy left).
- Search dock focus states checked on desktop and mobile (`scripts/shoot-search-states.mjs`): input, collection select and submit button each show a clear, on-brand ring with no rectangular browser outline.
- Motion pass checks on the production build: after walking 8 routes at 1440/390, every `[data-reveal]` element settles visible; `prefers-reduced-motion` and JavaScript-disabled runs leave no reveal content hidden; gallery main and modal photos crossfade, settle to one image, and Escape still closes the modal.
- Screenshots archived locally in `shots/` (`gm-*.jpg`, `search-focus-*.png`, `motion-*.jpg`); the folder is git-ignored and not part of the deployed app.

## Still needed before launch

- Real photography for every car and the founder portrait (replace Pexels placeholders; keep the label off only once real).
- Real spec, price and availability data; deposit, refund, delivery and inspection policies.
- Backend: form delivery/email double opt-in, database, admin dashboard, auth, WhatsApp notifications, order tracking persistence, payments and analytics.
