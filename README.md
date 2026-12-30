# TheIAM Autos

Premium, founder-led automotive site for **TheIAM Autos** (Akintunde · Ibadan, Oyo State, Nigeria · RC 9301384). Curated cars from China, the UK and Nigeria — inspect in Ibadan, or have one sourced from China to your door.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and Framer Motion.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run start
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Night hero + white search dock, pinned Arrival sequence, origins, collection, China sourcing, founder, buying process, Private Garage |
| `/inventory` | Light-grey marketplace: pill search/select/chips, URL-synced filters (`?q=&collection=`), listing tickets |
| `/inventory/[slug]` | Vehicle passport: gallery, provenance, condition, inspection note, WhatsApp + enquiry form, similar cars |
| `/sourcing` | China sourcing: how it works, indicative landed-cost example, sourcing request |
| `/about` | The house and Akintunde |
| `/how-it-works` | Reservation-first buying process: enquiry → inspection → reservation → docs → delivery |
| `/private-garage` | Private Garage email capture (early access to new arrivals) |
| `/track` | Order tracking demo (`IAM-00241`) showing the stage timeline |
| `/design` | Gallery Mono design direction board (tokens, type, components, motion, critique) |

## Prototype status

- All vehicle data, prices, specs and the founder portrait are **illustrative placeholders**; vehicle images and portrait are labelled Pexels stock until real assets are supplied.
- Forms are client-side only — nothing is sent or stored yet. No admin dashboard, database, auth, email provider, payments or analytics in v1.
- Design decisions and QA: `design-notes/` (`00-brief.md`, `01-content.md`, `02-directions.md`, `03-gallery-mono.md`, `assets.md`).

## Checks

```bash
npx tsc --noEmit
npm run lint
node scripts/audit.mjs http://localhost:3000          # axe, overflow, console per route/viewport
node scripts/contrast-report.mjs http://localhost:3000 # focused colour-contrast pass
node scripts/verify-flows.mjs http://localhost:3000    # search, filters, forms, tracking demo
node scripts/shoot.mjs http://localhost:3000 shots/name 1440 900 walk   # screenshots (needs Chrome)
node scripts/shoot-search-states.mjs http://localhost:3000              # focused search dock states
```
