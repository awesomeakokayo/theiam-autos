import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CarCard } from "@/components/car-card";
import { HeroSearch } from "@/components/home/hero-search";
import { Logo } from "@/components/logo";
import { SectionRail } from "@/components/section-rail";
import { PassportMark, Stamp } from "@/components/stamp";
import { StatusPill } from "@/components/status-pill";
import { TrackingTimeline } from "@/components/tracking-timeline";
import { ButtonLink } from "@/components/ui/button-link";
import { arrivalCars } from "@/data/cars";
import { demoOrder } from "@/data/process";

export const metadata: Metadata = {
  title: "Design direction — Gallery Mono",
  description:
    "The visual direction behind TheIAM Autos: Gallery Mono. Graphite ink, warm gallery paper and white surfaces, with the cars as the only colour.",
};

const pillars = [
  {
    number: "01",
    title: "Car first",
    copy: "A full-bleed night hero and a pinned arrival sequence do the wanting. Interface furniture stays quiet so the photograph reads before the copy.",
  },
  {
    number: "02",
    title: "Quiet frame",
    copy: "Graphite ink, warm paper and white surfaces. No amber, no green, no decorative accent — the paint, glass and chrome in the photos supply every hue.",
  },
  {
    number: "03",
    title: "Clear route",
    copy: "Origin, condition and handover stay separate and legible. In-stock cars invite inspection; China-sourced cars say plainly there is none before arrival.",
  },
];

const references = [
  {
    name: "AVERRA",
    lesson: "A dark full-bleed hero earns desire; one white pill dock turns it into a search.",
  },
  {
    name: "Carvia",
    lesson: "A light grey canvas, white listing tickets and black active pills make stock easy to scan.",
  },
  {
    name: "SENE",
    lesson: "Confident condensed display type and generous whitespace carry the premium feel without props.",
  },
  {
    name: "VELORA",
    lesson: "Editorial pacing: one large statement, one short supporting line, then the metal.",
  },
];

const palette = [
  {
    name: "Midnight",
    hex: "#0D0E10",
    role: "Graphite ink · hero scrims, dark bands and footer",
    sample: "bg-midnight text-chalk",
    note: "text-mist",
  },
  {
    name: "Midnight Soft",
    hex: "#18191C",
    role: "Hover state for ink buttons and lifted dark panels",
    sample: "bg-midnight-soft text-chalk",
    note: "text-mist",
  },
  {
    name: "Chalk",
    hex: "#F4F3EF",
    role: "Warm gallery paper · default page field",
    sample: "bg-chalk text-midnight",
    note: "text-slate",
  },
  {
    name: "Chalk Soft",
    hex: "#EAE9E4",
    role: "Marketplace canvas and alternating bands",
    sample: "bg-chalk-soft text-midnight",
    note: "text-slate",
  },
  {
    name: "Chalk Deep",
    hex: "#D9D7D1",
    role: "Text selection, pressed states and quiet fills",
    sample: "bg-chalk-deep text-midnight",
    note: "text-slate",
  },
  {
    name: "White",
    hex: "#FFFFFF",
    role: "Cards, the search dock and light signals on ink",
    sample: "bg-white text-midnight",
    note: "text-slate",
  },
  {
    name: "Slate",
    hex: "#5A5D61",
    role: "Secondary text on paper, canvas and white",
    sample: "bg-slate text-white",
    note: "text-white",
  },
  {
    name: "Mist",
    hex: "#A9ABAE",
    role: "Secondary text and rules on graphite ink",
    sample: "bg-mist text-midnight",
    note: "text-midnight",
  },
];

const motionRules = [
  {
    number: "01",
    title: "One cinematic move",
    copy: "The pinned Arrival sequence is the only scroll-driven moment. Natural scroll, never hijacked; a snap carousel on mobile.",
  },
  {
    number: "02",
    title: "Everything else snaps",
    copy: "Hover, focus, gallery and timeline states change in 180–320ms with a decelerating ease. No bounce, no ambient motion, no preloader.",
  },
  {
    number: "03",
    title: "Reduced motion is a state",
    copy: "With prefers-reduced-motion, image reveals and transforms collapse to instant changes. Content is never hidden behind an animation.",
  },
  {
    number: "04",
    title: "No video tax",
    copy: "No autoplay video. Stills are sized, served in AVIF/WebP and lazy-loaded below the fold so the site stays fast on Nigerian mobile data.",
  },
];

export default function DesignPage() {
  const sourcedCar = arrivalCars[1];

  return (
    <div className="bg-chalk pt-[4.5rem] text-midnight lg:pt-20">
      {/* Cover */}
      <section className="shell pb-16 pt-10 lg:pb-20 lg:pt-14">
        <SectionRail
          index="00"
          label="Design direction"
          trail="Prototype v1.1"
          className="border-t border-midnight/15 pt-6"
        />
        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(4rem,9.2vw,9rem)] font-bold leading-[0.8] tracking-[-0.01em]">
              Gallery
              <span className="signal-underline block">Mono.</span>
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-slate">
              Cars are the only colour on the site. Graphite ink, warm gallery
              paper and white surfaces hold the frame; photography and honest
              route data do the rest.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/" variant="solid" size="sm">
                View homepage
              </ButtonLink>
              <ButtonLink
                href="/inventory/2022-mercedes-benz-gle-450"
                variant="outline"
                size="sm"
              >
                View vehicle page
              </ButtonLink>
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-midnight/15 pt-5 lg:grid-cols-4">
          {[
            ["Guides studied", "4 references"],
            ["Signature object", "White search dock"],
            ["Fields", "Ink · paper · white"],
            ["Display", "Barlow Condensed"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="eyebrow text-slate">{label}</dt>
              <dd className="mt-2 font-display text-[1.8rem] font-semibold leading-none">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Idea */}
      <section className="bg-midnight text-chalk">
        <div className="shell py-20 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-7">
              <p className="eyebrow text-mist">The idea</p>
              <h2 className="mt-5 font-display text-[clamp(2.9rem,5.2vw,5rem)] font-bold leading-[0.83]">
                Take the colour out.
                <span className="signal-underline block text-white">
                  Let the cars speak.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-1">
              <p className="max-w-md text-base leading-relaxed text-chalk/85">
                A premium car page usually adds a brand colour and ends up
                competing with the paintwork. Gallery Mono removes that fight.
                The interface is a neutral gallery wall: it frames the car,
                labels it precisely and gets out of the way.
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-chalk/85">
                The restraint is checked against the brief at every step: does
                this help a buyer see the car, trust the route, or take the next
                step?
              </p>
            </div>
          </div>

          <div className="mt-14 grid border-t border-chalk/15 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="border-b border-chalk/15 py-7 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-mist">
                  {pillar.number}
                </p>
                <h3 className="mt-4 font-display text-[2.2rem] font-bold leading-[0.86] text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-chalk/80">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* References */}
      <section className="bg-chalk pb-16 pt-20 lg:pb-20 lg:pt-28">
        <div className="shell">
          <div className="grid gap-8 border-t border-midnight/15 pt-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-slate">Reference study</p>
              <h2 className="mt-5 font-display text-[clamp(2.9rem,5.2vw,5rem)] font-bold leading-[0.83]">
                What we took.
                <span className="signal-underline block">What we left.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-base leading-relaxed text-slate">
                Four supplied shots set the bar. We borrowed structure and
                restraint, not surface decoration — every borrowing had to make
                the car easier to see or the next step easier to take.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {references.map((reference, index) => (
              <article
                key={reference.name}
                className="flex flex-col justify-between rounded-2xl border border-midnight/10 bg-white p-6 shadow-[0_1px_2px_rgba(13,14,16,0.04)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-slate">
                    0{index + 1}
                  </p>
                  <ArrowUpRight
                    className="size-4 text-slate"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-10">
                  <h3 className="font-display text-[2.1rem] font-bold leading-[0.86]">
                    {reference.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {reference.lesson}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Palette + identity */}
      <section className="bg-chalk-soft py-20 lg:py-28">
        <div className="shell">
          <SectionRail
            index="01"
            label="Colour & identity"
            trail="Neutral system"
            className="border-t border-midnight/15 pt-6"
          />
          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.9rem,5.2vw,5rem)] font-bold leading-[0.83]">
                Three neutrals.
                <span className="signal-underline block">No accent.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-base leading-relaxed text-slate">
                White is the only highlight. On dark fields it is the signal;
                on light fields ink takes that role. There is no amber, green
                or decorative brand colour left in the system.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-midnight/15 bg-midnight/15 sm:grid-cols-4">
            {palette.map((swatch) => (
              <div key={swatch.name} className="flex flex-col bg-white">
                <div
                  className={`flex h-28 items-end justify-between gap-2 border-b border-midnight/10 p-4 ${swatch.sample}`}
                >
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em]">
                    {swatch.hex}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="font-display text-[1.2rem] font-semibold leading-none">
                    {swatch.name}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate">
                    {swatch.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 max-w-4xl font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.12em] text-slate">
            Code aliases: midnight = graphite ink · chalk = gallery paper ·
            sodium = light signal (white).{" "}
            <span className="text-midnight">Contrast floor 5.44:1</span> for
            secondary text; ink on paper 17.39:1; ink on white 19.31:1.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="flex min-h-[15rem] flex-col justify-between rounded-2xl border border-midnight/10 bg-chalk p-6">
              <Logo />
              <div>
                <p className="eyebrow text-slate">Lockup on paper</p>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  The wordmark carries the house name; the smaller line carries
                  the city. The dot is quiet ink, not an accent.
                </p>
              </div>
            </div>

            <div className="flex min-h-[15rem] flex-col justify-between rounded-2xl bg-midnight p-6 text-chalk">
              <Logo />
              <div>
                <p className="eyebrow text-mist">Reversed on ink</p>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  The same lockup, no glow, bevel or gradient. A thin rule and a
                  circle stamp carry the trade mark.
                </p>
              </div>
            </div>

            <div className="flex min-h-[15rem] flex-col justify-between rounded-2xl border border-midnight/10 bg-white p-6">
              <div className="flex flex-wrap items-center gap-2">
                <PassportMark from="UK" className="border-midnight/25" />
                <PassportMark from="CN" className="border-midnight/25" />
                <PassportMark from="NG" className="border-midnight/25" />
              </div>
              <div>
                <p className="eyebrow text-slate">Origin is not condition</p>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  <span className="font-semibold text-midnight">UK → NG</span>{" "}
                  says where the car came from.{" "}
                  <span className="font-semibold text-midnight">UK used</span>{" "}
                  says what it is. They never collapse into one label.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="bg-chalk py-20 lg:py-28">
        <div className="shell">
          <SectionRail
            index="02"
            label="Typography"
            trail="Three voices"
            className="border-t border-midnight/15 pt-6"
          />
          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.9rem,5.2vw,5rem)] font-bold leading-[0.83]">
                Road-sign display.
                <span className="block">Plain-spoken body.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-base leading-relaxed text-slate">
                Barlow Condensed gives headlines the stance of film titles and
                number plates. Barlow keeps reading ordinary. IBM Plex Mono
                makes prices, stock numbers and routes exact.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-10">
            <div className="border-t border-midnight/15 pt-5 lg:col-span-7">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-slate">
                Display · Barlow Condensed 700
              </p>
              <p className="mt-5 font-display text-[clamp(3.4rem,7vw,6.6rem)] font-bold leading-[0.8]">
                Find a car
                <br />
                that moves
                <br />
                <span className="signal-underline">you.</span>
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-slate">
                Tight leading, uppercase, one underlined phrase. The underline
                inherits the field&rsquo;s ink, so it reads on paper and ink
                alike without a second colour.
              </p>
            </div>

            <div className="space-y-8 lg:col-span-5">
              <div className="border-t border-midnight/15 pt-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-slate">
                  Body / UI · Barlow 400–600
                </p>
                <p className="mt-4 text-[1.06rem] leading-relaxed text-midnight">
                  Curated cars from China, the UK and Nigeria. Inspect them in
                  Ibadan, or have one sourced to your door.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  Body stays at 16–18px with 1.55–1.65 line-height and a 60–70
                  character measure. Buttons and labels are 600 weight, never
                  letterspaced into illegibility.
                </p>
              </div>

              <div className="border-t border-midnight/15 pt-5">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-slate">
                  Data · IBM Plex Mono 500
                </p>
                <p className="mt-4 font-mono text-sm uppercase leading-relaxed tracking-[0.12em] text-midnight">
                  CN → NG · IAM-0047
                  <br />
                  FROM ₦24,900,000
                  <br />
                  SOURCED FROM CHINA · TO ORDER
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  Mono is reserved for prices, stock numbers, routes and stage
                  labels. It never sets paragraphs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Components */}
      <section className="bg-chalk-soft py-20 lg:py-28">
        <div className="shell">
          <SectionRail
            index="03"
            label="Components"
            trail="Quiet controls"
            className="border-t border-midnight/15 pt-6"
          />
          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.9rem,5.2vw,5rem)] font-bold leading-[0.83]">
                Rounded objects.
                <span className="signal-underline block">Plain states.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-base leading-relaxed text-slate">
                The marketplace layer is softer than the old square-rule
                system: pill controls, white tickets and rounded image frames.
                The editorial layer keeps hairline rails and condensed display.
                Shape — not colour — separates in-stock from sourced.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-midnight p-5 text-chalk sm:p-7">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-4">
                <p className="eyebrow text-mist">Search dock</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-chalk/80">
                  One white object on the night hero carries the hunt. The same
                  search logic wakes the inventory page through{" "}
                  <span className="font-mono text-[0.72rem] tracking-[0.06em] text-white">
                    ?q=&amp;collection=
                  </span>
                  .
                </p>
              </div>
              <div className="lg:col-span-8">
                <HeroSearch />
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-6">
              <div className="border-t border-midnight/15 pt-6">
                <p className="eyebrow text-slate">Actions</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <ButtonLink href="/inventory" variant="solid" size="sm">
                    Explore inventory
                  </ButtonLink>
                  <ButtonLink href="/about" variant="outline" size="sm">
                    Meet Akintunde
                  </ButtonLink>
                </div>
                <div className="mt-3 flex flex-wrap gap-3 rounded-2xl bg-midnight p-4">
                  <ButtonLink href="/inventory" variant="light" size="sm">
                    Explore inventory
                  </ButtonLink>
                  <ButtonLink href="/about" variant="outline-light" size="sm">
                    Meet Akintunde
                  </ButtonLink>
                </div>
                <div className="mt-3 flex flex-wrap gap-3 rounded-2xl border border-midnight/10 bg-white p-4">
                  <ButtonLink href="/sourcing" variant="midnight" size="sm">
                    Start a sourcing request
                  </ButtonLink>
                  <ButtonLink
                    href="/inventory?collection=china-sourcing"
                    variant="outline-dark"
                    size="sm"
                  >
                    See sourced vehicles
                  </ButtonLink>
                </div>
              </div>

              <div className="mt-8 border-t border-midnight/15 pt-6">
                <p className="eyebrow text-slate">Focus</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
                  Every interactive element takes a two-tone focus ring — a
                  dark inner shadow with a white outline — so it stays visible
                  on paper, ink and white panels alike.
                </p>
              </div>

              <div className="mt-8 border-t border-midnight/15 pt-6">
                <p className="eyebrow text-slate">Port mark + stamp</p>
                <div className="mt-4 flex flex-wrap items-center gap-6">
                  <Stamp className="size-24 text-midnight" accent={false} />
                  <p className="max-w-xs text-sm leading-relaxed text-slate">
                    A circular customs-style stamp carries the house name,
                    Ibadan and RC 9301384. It is a watermark and endorsement,
                    never a repeated badge on every card.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-midnight/10 bg-white p-6 shadow-[0_1px_2px_rgba(13,14,16,0.04)] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow text-slate">Status pills</p>
                  <div className="flex flex-wrap gap-2">
                    <StatusPill car={arrivalCars[0]} tone="overlay" />
                    <StatusPill car={sourcedCar} tone="overlay" />
                  </div>
                </div>
                <h3 className="mt-5 font-display text-[2.5rem] font-bold leading-[0.86]">
                  Filled dot.
                  <span className="signal-underline block">Hollow ring.</span>
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
                  White pill with a filled dot means in stock in Ibadan. Dark
                  translucent pill with a ring means sourced from China. Label,
                  dot shape and tone all agree, so meaning survives greyscale
                  and colour-blind viewing.
                </p>
              </div>

              <div className="rounded-2xl border border-midnight/10 bg-white p-6 shadow-[0_1px_2px_rgba(13,14,16,0.04)] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow text-slate">Tracking timeline</p>
                  <span className="inline-flex items-center gap-2 rounded-full border border-midnight/15 px-3 py-1.5 font-mono text-[0.58rem] uppercase leading-none tracking-[0.14em] text-slate">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full border border-midnight"
                    />
                    In progress
                  </span>
                </div>
                <div className="mt-5 rounded-2xl bg-midnight p-5 text-chalk sm:p-6">
                  <h3 className="font-display text-[2.4rem] font-bold leading-[0.86] text-white">
                    Mercedes-Benz GLE 450
                  </h3>
                  <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist">
                    Purchase #{demoOrder.id} · Reserved {demoOrder.placed}
                  </p>
                  <div className="mt-6 border-t border-chalk/15 pt-6">
                    <TrackingTimeline steps={demoOrder.steps} />
                  </div>
                  <Link
                    href="/track"
                    className="mt-7 inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-chalk transition-colors hover:text-white"
                  >
                    Open the tracking demo
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl bg-chalk-soft p-5 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow text-slate">Listing ticket</p>
                  <Link
                    href="/inventory"
                    className="inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-midnight underline decoration-midnight decoration-2 underline-offset-4"
                  >
                    See all
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="mx-auto mt-5 max-w-sm">
                  <CarCard
                    car={arrivalCars[0]}
                    aspect="aspect-[16/11]"
                    compact
                    sizes="(min-width: 1024px) 24rem, 90vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Motion + critique */}
      <section className="bg-midnight text-chalk">
        <div className="shell py-20 lg:py-28">
          <SectionRail
            index="04"
            label="Motion & behaviour"
            trail="One move"
            tone="dark"
            className="border-t border-chalk/15 pt-6"
          />
          <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.9rem,5.2vw,5rem)] font-bold leading-[0.83]">
                One cinematic move.
                <span className="signal-underline block text-white">
                  Everything else snaps.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-1">
              <p className="max-w-md text-base leading-relaxed text-chalk/85">
                Motion follows the same hierarchy as colour. One moment makes
                the cars feel alive; every other state change is quick and
                quiet, and all of it yields to prefers-reduced-motion.
              </p>
            </div>
          </div>

          <div className="mt-12 grid border-t border-chalk/15 sm:grid-cols-2 lg:grid-cols-4">
            {motionRules.map((rule) => (
              <div
                key={rule.number}
                className="border-b border-chalk/15 py-6 sm:border-r sm:px-6 sm:odd:pl-0 sm:even:border-r-0 lg:border-b-0 lg:even:border-r lg:last:border-r-0 lg:last:pr-0"
              >
                <p className="font-mono text-[0.64rem] font-medium uppercase tracking-[0.16em] text-mist">
                  {rule.number}
                </p>
                <h3 className="mt-4 font-display text-[1.8rem] font-semibold leading-[0.9] text-white">
                  {rule.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-chalk/80">
                  {rule.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-8 border-t border-chalk/15 pt-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-mist">What the critique changed</p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-chalk/80">
                Critique against the four reference shots and the Atelier
                colour and art-direction notes found one root problem in the
                previous Route / Night Run direction: amber and green were
                competing with the car photography and made the site read like
                a category template. The route idea and type stayed. The accent
                costume went.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist">
                  Removed
                </p>
                <p className="mt-2 font-display text-[1.6rem] font-semibold leading-[0.9]">
                  Amber + green
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  Sodium amber CTAs, green-tinted scrims and coloured status
                  pills pulled focus from the cars.
                </p>
              </div>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist">
                  Kept
                </p>
                <p className="mt-2 font-display text-[1.6rem] font-semibold leading-[0.9]">
                  Route &amp; type
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  Barlow Condensed, mono data, the vehicle passport and the
                  pinned arrival sequence still carry the house.
                </p>
              </div>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist">
                  Chosen
                </p>
                <p className="mt-2 font-display text-[1.6rem] font-semibold leading-[0.9] text-white">
                  Gallery Mono
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  Neutral gallery frame, dark hero, white search dock and
                  marketplace utility built for trust.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-6 border-t border-chalk/15 pt-8 sm:grid-cols-3">
            {[
              {
                label: "Accessibility",
                value: "0 axe violations",
                note: "Across ten routes at 1440 and 390; 5.44:1 contrast floor; focus ring on every control.",
              },
              {
                label: "Mobile",
                value: "390 px first",
                note: "No horizontal overflow. Hero, dock, cards and chip rail all fit the viewport.",
              },
              {
                label: "Motion",
                value: "Reduced-motion safe",
                note: "Scroll reveals and the pinned sequence collapse to static content when requested.",
              },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mist">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-[1.8rem] font-semibold leading-none text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-chalk/80">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-3">
            <ButtonLink href="/" variant="light">
              Explore the homepage
            </ButtonLink>
            <ButtonLink href="/inventory" variant="outline-light">
              Browse the collection
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
