# 01 — Content model & real copy

## Core message hierarchy

1. **H1:** Find a car that moves you.
2. **Deck:** Curated cars from China, the UK and Nigeria. Inspect them in Ibadan, or let Akintunde source the right one and deliver it to your door.
3. **Primary CTA:** Explore inventory.
4. **Secondary CTA:** Meet Akintunde.
5. **Proof hint:** Physical inspection in Ibadan · Transparent China sourcing · RC 9301384.

## Navigation

Inventory · Origins · The House · How buying works · Private Garage · Track order

## Content rules

- Name the origin, the condition and the handover route on every listing.
- Prices are always shown in naira; China-sourced prices are marked "From" and "Indicative landed cost".
- Never imply a China-sourced vehicle has been locally inspected.
- Write vehicle descriptions as one editorial line plus two short paragraphs; no buzzwords.
- CTAs name the outcome: "Reserve this car", "Request a quote", "Book a physical inspection".

## Vehicle data model

- **Identity:** year, make, model, trim, slug, stock number (`IAM-0042`).
- **Commercial:** price, price prefix (`From`), price note, status (`in_stock` | `sourced`).
- **Provenance:** origin code (`UK` | `CN` | `NG`), origin label, condition, provenance stops.
- **Useful specs:** body, transmission, fuel, engine, drive, mileage, exterior, interior, seats.
- **Narrative:** tagline, description paragraphs, equipment list, image set with alt text.
- **Discovery:** collections (`in-stock`, `china-sourcing`, `uk-used`, `nigerian-used`), createdAt, arrival order.

Origin and condition are separate fields. "UK Used" is not an origin; "Brand New" is not an origin.

## States written for the prototype

- Empty inventory filter: "Nothing matches that view." + clear filters + sourcing CTA.
- Private Garage invalid email: "Enter a valid email address so we know where to send your invitation."
- Private Garage success: "You're on the list." + prototype disclosure.
- Enquiry validation: "Tell us your name." / "Enter a phone or WhatsApp number we can reach." / "That email address doesn't look right."
- Enquiry success: "Thank you, [first name]." + action summary + WhatsApp fallback + prototype disclosure.
- Gallery single image: "More photos and a walkaround video are available on request."

## Assumptions marked [verify]

- Vehicle specs, mileage, prices and equipment are illustrative placeholders.
- Reservation deposit amount, refund policy, delivery coverage and timelines are not yet confirmed; copy avoids promising specifics.
- Email consent/double opt-in wording is drafted but the provider is not connected.
- "Delivered to your door" reflects the user's brief; coverage details need confirmation.
