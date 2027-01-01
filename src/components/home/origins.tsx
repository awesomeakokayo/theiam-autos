import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PassportMark } from "@/components/stamp";
import { SectionRail } from "@/components/section-rail";
import { ImageReveal } from "@/components/ui/image-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { cn } from "@/lib/utils";

const origins = [
  {
    index: "01",
    code: "CN",
    route: "CN → NG",
    title: "Chinese imports",
    copy: "New cars and trucks, built to your brief. One landed price.",
    cta: "Explore Chinese imports",
    href: "/inventory?collection=china-sourcing",
    image: "/images/cars/exeed-txl-rear.jpg",
    alt: "Grey Exeed TXL parked on a tropical street",
    position: "center 55%",
    aspect: "aspect-[4/5]",
    className: "sm:col-span-2 lg:col-span-5",
  },
  {
    index: "02",
    code: "UK",
    route: "UK → NG",
    title: "UK used",
    copy: "Clean UK-used cars, landed and ready to inspect.",
    cta: "Explore UK used",
    href: "/inventory?collection=uk-used",
    image: "/images/cars/prado-fog.jpg",
    alt: "Toyota Land Cruiser Prado parked in a misty forest",
    position: "center 58%",
    aspect: "aspect-[4/5]",
    className: "lg:col-span-4 lg:mt-20",
  },
  {
    index: "03",
    code: "NG",
    route: "IBADAN",
    title: "Nigerian used",
    copy: "Locally owned cars, ready to see in person.",
    cta: "Explore Nigerian used",
    href: "/inventory?collection=nigerian-used",
    image: "/images/cars/hilux-side.jpg",
    alt: "Black Toyota Hilux double cab parked among trees",
    position: "center 55%",
    aspect: "aspect-[4/5] lg:aspect-[3/4]",
    className: "lg:col-span-3 lg:mt-10",
  },
];

export function Origins() {
  return (
    <section id="origins" className="scroll-mt-24 bg-chalk py-20 text-midnight lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionRail
            index="01"
            label="Origins"
            trail="CN · UK · NG → IBADAN"
            className="border-t border-midnight/15 pt-6"
          />
        </Reveal>
        <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <TextReveal
              as="h2"
              className="font-display text-[clamp(3rem,6.4vw,6rem)] font-bold leading-[0.83] tracking-[-0.01em]"
              segments={[
                { text: "Three origins." },
                { text: "One standard.", block: true, underline: true },
              ]}
            />
          </div>
          <Reveal delay={0.08} className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-slate">
              The origin decides how you buy it.
            </p>
            <Link
              href="/inventory"
              className="link-underline mt-5 inline-flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-midnight"
            >
              View the full collection
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
          {origins.map((origin, index) => (
            <Reveal
              key={origin.code}
              delay={index * 0.08}
              className={cn("min-w-0", origin.className)}
            >
              <article className="group">
                <Link href={origin.href} className="block">
                  <div
                    className={cn(
                      "relative overflow-hidden rounded-2xl bg-midnight-soft",
                      origin.aspect,
                    )}
                  >
                    <ImageReveal delay={index * 0.06}>
                      <Image
                        src={origin.image}
                        alt={origin.alt}
                        fill
                        sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        style={{ objectPosition: origin.position }}
                      />
                    </ImageReveal>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/55 via-transparent to-midnight/20" />

                    <span className="absolute left-3 top-3">
                      <PassportMark
                        from={origin.code}
                        className="border-chalk/25 bg-midnight/55 text-chalk backdrop-blur-sm"
                      />
                    </span>
                    <span className="absolute right-4 top-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-chalk/85">
                      {origin.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 right-4 inline-flex size-11 translate-y-2 items-center justify-center rounded-full bg-chalk text-midnight opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <h3 className="font-display text-[2.35rem] font-semibold leading-[0.9] sm:text-[2.6rem]">
                      {origin.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-slate"
                    >
                      {origin.route}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
                    <p className="max-w-md text-[0.95rem] leading-relaxed text-slate">
                      {origin.copy}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-midnight">
                      <span className="link-underline">{origin.cta}</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
