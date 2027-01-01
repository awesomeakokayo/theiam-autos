import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionRail } from "@/components/section-rail";
import { TrackingTimeline } from "@/components/tracking-timeline";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { buyingSteps, demoOrder } from "@/data/process";

export function BuyingProcess() {
  return (
    <section
      id="process"
      className="scroll-mt-24 bg-midnight py-20 text-chalk lg:py-28"
    >
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionRail
                index="01"
                label="How buying works"
                trail="Five steps"
                tone="dark"
                className="border-t border-chalk/15 pt-6"
              />
            </Reveal>
            <TextReveal
              as="h1"
              className="mt-6 font-display text-[clamp(2.9rem,5vw,4.8rem)] font-bold leading-[0.84] tracking-[-0.01em]"
              segments={[
                { text: "From first message" },
                { text: "to delivery.", block: true, underline: true },
              ]}
            />

            <div className="mt-10 border-t border-chalk/15">
              {buyingSteps.map((step, index) => (
                <Reveal
                  key={step.number}
                  delay={index * 0.04}
                  className="grid grid-cols-[2rem_1fr] gap-4 border-b border-chalk/15 py-5 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:py-6"
                >
                  <span className="pt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-sodium">
                    {step.number}
                  </span>
                  <div>
                    <h2 className="font-display text-[1.85rem] font-semibold leading-[0.9] sm:text-[2.05rem]">
                      {step.title}
                    </h2>
                    <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-chalk/70">
                      {step.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.08}>
              <p className="mt-7 max-w-xl border-l border-chalk/20 pl-5 text-sm leading-relaxed text-chalk/70">
                <strong className="font-medium text-chalk">
                  On inspection:
                </strong>{" "}
                cars in Nigeria can be seen in Ibadan before you commit. Cars
                sourced from China cannot be inspected before arrival.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <div className="rounded-2xl border border-chalk/15 bg-midnight-soft p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.17em] text-mist">
                  Purchase #{demoOrder.id}
                </p>
                <span className="inline-flex items-center gap-2 rounded-full border border-sodium/50 px-2.5 py-1 font-mono text-[0.56rem] uppercase leading-none tracking-[0.14em] text-sodium">
                  <span className="size-1.5 rounded-full bg-sodium" aria-hidden="true" />
                  {demoOrder.status}
                </span>
              </div>

              <h2 className="mt-6 font-display text-[2.4rem] font-bold leading-[0.88]">
                Mercedes-Benz <span className="text-sodium">GLE 450</span>
              </h2>
              <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mist">
                Reserved {demoOrder.placed} · {demoOrder.route}
              </p>

              <div className="mt-7 border-t border-chalk/15 pt-7">
                <TrackingTimeline steps={demoOrder.steps} />
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-chalk/15 pt-5">
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.15em] text-mist">
                  Illustrative preview
                </span>
                <Link
                  href="/track"
                  className="inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-chalk transition-colors duration-300 hover:text-white"
                >
                  Open tracking demo
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
