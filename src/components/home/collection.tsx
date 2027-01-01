import { CarCard } from "@/components/car-card";
import { SectionRail } from "@/components/section-rail";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { carBySlug, cars } from "@/data/cars";

const previewSlugs = [
  "2024-jac-js6",
  "2021-toyota-land-cruiser-prado",
  "2018-toyota-hilux-adventure",
  "2016-toyota-corolla",
];

export function Collection() {
  const selection = previewSlugs
    .map((slug) => carBySlug(slug))
    .filter((car): car is NonNullable<typeof car> => Boolean(car));

  return (
    <section className="bg-chalk-soft py-20 text-midnight lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionRail
            index="02"
            label="The Collection"
            trail={`${cars.length} vehicles · Ibadan`}
            className="border-t border-midnight/15 pt-6"
          />
        </Reveal>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
          <div>
            <TextReveal
              as="h2"
              className="font-display text-[clamp(3rem,6.2vw,5.8rem)] font-bold leading-[0.83]"
              segments={[
                { text: "Freshly landed." },
                { text: "Worth a look.", block: true, underline: true },
              ]}
            />
          </div>
          <Reveal delay={0.08} className="lg:pb-1">
            <p className="text-base leading-relaxed text-slate">
              Five in Ibadan. Two on order from China.
            </p>
            <ButtonLink
              href="/inventory"
              variant="outline"
              size="sm"
              className="mt-4 hidden sm:inline-flex"
            >
              View all {cars.length} vehicles
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {selection.map((car, index) => (
            <Reveal key={car.slug} delay={index * 0.05} className="h-full">
              <CarCard
                car={car}
                compact
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 sm:hidden">
          <ButtonLink href="/inventory" variant="outline" className="w-full">
            View all {cars.length} vehicles
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
