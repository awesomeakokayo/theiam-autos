import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionRail } from "@/components/section-rail";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";

const paths = [
  {
    index: "01",
    title: "Source from China",
    copy: "Your brief. One clear landed quote.",
    href: "/sourcing",
  },
  {
    index: "02",
    title: "Join the Private Garage",
    copy: "First look at selected arrivals and private offers.",
    href: "/private-garage",
  },
];

export function ClosingCta() {
  return (
    <section className="bg-sodium text-midnight">
      <div className="shell py-16 lg:py-24">
        <Reveal>
          <SectionRail
            index="04"
            label="Two ways in"
            trail="Sourcing · Private Garage"
            tone="sodium"
          />
        </Reveal>
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <TextReveal
              as="h2"
              className="font-display text-[clamp(3.1rem,6.4vw,6.2rem)] font-bold leading-[0.82]"
              segments={[
                { text: "Not sure where", block: true },
                { text: "to start?", block: true },
              ]}
            />
          </div>
          <Reveal delay={0.08} className="lg:col-span-4 lg:pb-1">
            <p className="max-w-sm text-base leading-relaxed text-midnight">
              Something specific in mind? Pick a path.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-x-10 border-t border-midnight/20 md:grid-cols-2">
          {paths.map((path, index) => (
            <Reveal key={path.href} delay={index * 0.08}>
              <Link
                href={path.href}
                className="group block border-b border-midnight/20 py-6 md:border-b-0"
              >
              <span className="font-mono text-[0.64rem] font-medium uppercase tracking-[0.16em] text-slate">
                {path.index}
              </span>
              <span className="mt-4 flex items-start justify-between gap-5">
                <span>
                  <span className="block font-display text-[clamp(2.2rem,3.6vw,3rem)] font-bold leading-[0.86] underline-offset-[6px] group-hover:underline">
                    {path.title}
                  </span>
                  <span className="mt-2 block max-w-sm text-sm leading-relaxed text-slate">
                    {path.copy}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-midnight/30 transition-colors duration-300 group-hover:border-midnight group-hover:bg-midnight group-hover:text-white"
                >
                  <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
