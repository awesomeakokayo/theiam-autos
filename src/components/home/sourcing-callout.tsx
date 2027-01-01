import { CarCard } from "@/components/car-card";
import { SectionRail } from "@/components/section-rail";
import { Stamp } from "@/components/stamp";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { cars } from "@/data/cars";
import { sourcingWhatsApp } from "@/data/site";

const steps = [
  {
    number: "01",
    title: "Send the brief",
    copy: "Make, model, year, spec, budget. A TikTok link works.",
  },
  {
    number: "02",
    title: "Get one landed quote",
    copy: "A written figure to your door, before you pay.",
  },
  {
    number: "03",
    title: "Follow it home",
    copy: "Sourcing, shipping, clearing, handover.",
  },
];

export function SourcingCallout() {
  const sourcedCars = cars.filter((car) => car.fulfillment === "sourced");

  return (
    <>
      <div className="bg-sodium pt-[4.5rem] text-midnight lg:pt-20">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-10 hidden size-[26rem] items-center justify-center rounded-full border border-midnight/10 lg:flex"
          >
            <Stamp accent={false} className="size-[23rem] text-midnight/15" />
          </div>

          <div className="shell relative z-10 py-16 lg:py-24">
            <Reveal>
              <SectionRail
                index="01"
                label="China sourcing"
                trail="CN → NG → Your door"
                tone="sodium"
              />
            </Reveal>

            <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-x-8">
              <div className="lg:col-span-7">
                <TextReveal
                  as="h1"
                  className="font-display text-[clamp(3.5rem,7.2vw,7rem)] font-bold leading-[0.82] tracking-[-0.01em]"
                  segments={[
                    { text: "Not on the floor?", block: true },
                    { text: "We\u2019ll find it.", block: true },
                  ]}
                />
              </div>

              <Reveal delay={0.1} className="lg:col-span-5 lg:pt-1">
                <p className="max-w-md text-base leading-relaxed text-midnight">
                  New cars, SUVs and trucks, sourced from China to your brief.
                  One clear landed quote.
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
                  Sourced vehicles arrive from China — no local inspection
                  before arrival.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <ButtonLink
                    href={sourcingWhatsApp}
                    external
                    icon="whatsapp"
                    variant="midnight"
                  >
                    Start a sourcing request
                  </ButtonLink>
                  <ButtonLink
                    href="/inventory?collection=china-sourcing"
                    variant="outline-dark"
                  >
                    See sourced vehicles
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <div className="mt-14 grid border-t border-midnight/25 sm:grid-cols-3 lg:mt-16">
              {steps.map((step, index) => (
                <Reveal
                  key={step.number}
                  delay={index * 0.07}
                  className="border-b border-midnight/25 py-6 sm:border-b-0 sm:border-r sm:px-7 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
                >
                  <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-slate">
                    {step.number}
                  </p>
                  <h2 className="mt-3 font-display text-[1.9rem] font-semibold leading-[0.9]">
                    {step.title}
                  </h2>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate">
                    {step.copy}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="bg-chalk-soft py-20 text-midnight lg:py-24">
        <div className="shell">
          <Reveal>
            <SectionRail
              index="02"
              label="Sourced from China"
              trail="Built to order"
              className="border-t border-midnight/15 pt-6"
            />
          </Reveal>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
            <TextReveal
              as="h2"
              className="font-display text-[clamp(2.7rem,4.8vw,4.6rem)] font-bold leading-[0.84]"
              segments={[
                { text: "Available to" },
                { text: "source.", underline: true },
              ]}
            />
            <Reveal delay={0.08}>
              <ButtonLink href="/inventory" variant="outline" size="sm">
                Browse all inventory
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {sourcedCars.map((car, index) => (
              <Reveal key={car.slug} delay={index * 0.06} className="h-full">
                <CarCard
                  car={car}
                  priority={index === 0}
                  aspect="aspect-[16/10]"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
