import Image from "next/image";
import { SectionRail } from "@/components/section-rail";
import { Stamp } from "@/components/stamp";
import { ButtonLink } from "@/components/ui/button-link";
import { ImageReveal } from "@/components/ui/image-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { generalWhatsApp, site } from "@/data/site";

const houseStats = [
  {
    value: "03",
    label: "Origins",
    note: "China, the UK, Nigeria.",
  },
  {
    value: "01",
    label: "Written quote",
    note: "One figure, agreed before you pay.",
  },
  {
    value: "05",
    label: "Tracked stages",
    note: "Reservation to delivery.",
  },
];

export function HouseStats() {
  return (
    <section className="bg-midnight text-chalk">
      <div className="shell py-16 lg:py-24">
        <Reveal>
          <SectionRail
            index="02"
            label="The short version"
            trail="03 · 01 · 05"
            tone="dark"
            className="border-t border-chalk/15 pt-6"
          />
        </Reveal>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
          <TextReveal
            as="h2"
            className="max-w-2xl font-display text-[clamp(2.6rem,5vw,4.6rem)] font-bold leading-[0.85] tracking-[-0.01em]"
            segments={[
              { text: "The standard" },
              { text: "doesn\u2019t move.", block: true, underline: true },
            ]}
          />
          <Stamp className="size-20 text-chalk/75 sm:size-24" accent={false} />
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-3">
          {houseStats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className="border-t border-chalk/15 pt-6"
            >
              <p className="font-display text-[clamp(4rem,7vw,6.5rem)] font-bold leading-[0.8] tracking-[-0.02em] text-chalk">
                {stat.value}
              </p>
              <p className="mt-5 font-display text-[1.55rem] font-semibold uppercase leading-[0.95] text-chalk">
                {stat.label}
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-mist">
                {stat.note}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section id="house" className="bg-chalk py-20 text-midnight lg:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-midnight-soft">
              <ImageReveal scale={1.05}>
                <Image
                  src="/images/akintunde-portrait.jpg"
                  alt="Placeholder founder portrait for TheIAM Autos"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[center_24%]"
                />
              </ImageReveal>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-midnight/20" />
              <span className="absolute left-4 top-4 rounded-full border border-chalk/25 bg-midnight/50 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-chalk/85 backdrop-blur-sm">
                Placeholder portrait
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-chalk sm:p-6">
                <div>
                  <p className="font-display text-[2.1rem] font-semibold leading-none">
                    Akintunde
                  </p>
                  <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-chalk/80">
                    Founder, TheIAM Autos
                  </p>
                </div>
                <Stamp className="size-20 text-chalk/80" accent={false} />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
            <Reveal>
              <SectionRail index="01" label="The House" trail={`RC ${site.rc}`} />
            </Reveal>
            <TextReveal
              as="h1"
              className="mt-6 font-display text-[clamp(3rem,6.4vw,5.8rem)] font-bold leading-[0.83]"
              segments={[
                { text: "The person" },
                { text: "behind the keys.", block: true, underline: true },
              ]}
            />

            <Reveal delay={0.12}>
              <div className="mt-6 space-y-4 text-[1.04rem] leading-relaxed text-midnight">
                <p>
                  TheIAM Autos is run by Akintunde from Ibadan — known on TikTok
                  for the cars, trucks and sourcing journeys that pass through
                  the house.
                </p>
                <p className="text-slate">
                  Inspect a car in Ibadan. Or have one sourced from China, with
                  clear updates to your door.
                </p>
              </div>

              <blockquote className="mt-8 border-l-2 border-sodium-deep pl-5">
                <p className="font-display text-[1.9rem] font-medium leading-[1.02] text-midnight sm:text-[2.2rem]">
                  &ldquo;You should know exactly what you&rsquo;re buying, who
                  you&rsquo;re buying it from, and what happens next.&rdquo;
                </p>
                <footer className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-slate">
                  Akintunde · Founder
                </footer>
              </blockquote>

              <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-midnight/15 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="eyebrow text-slate">Based in</dt>
                  <dd className="mt-2 text-sm font-medium">
                    {site.city}, {site.state}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-slate">Registration</dt>
                  <dd className="mt-2 font-mono text-xs tracking-[0.1em]">
                    RC {site.rc}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-slate">On TikTok</dt>
                  <dd className="mt-2 text-sm font-medium">
                    <a
                      href={site.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline"
                    >
                      {site.tiktokHandle}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink
                  href={generalWhatsApp}
                  external
                  icon="whatsapp"
                  variant="solid"
                >
                  Talk to Akintunde
                </ButtonLink>
                <ButtonLink href="/how-it-works" variant="outline">
                  How buying works
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
