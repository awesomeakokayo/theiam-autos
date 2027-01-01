import { SectionRail } from "@/components/section-rail";
import { Stamp } from "@/components/stamp";
import { PrivateGarageForm } from "@/components/home/private-garage-form";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";

const benefits = [
  "Selected arrivals, before they go public.",
  "Private offers, never posted on TikTok.",
  "Early China-sourced deals.",
];

export function PrivateGarage() {
  return (
    <section
      id="private"
      className="relative overflow-hidden bg-chalk text-midnight"
    >
      <div className="shell relative z-10 py-20 lg:py-28">
        <Reveal>
          <SectionRail index="01" label="The Private Garage" trail="By invitation" />
        </Reveal>

        <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <TextReveal
              as="h1"
              className="font-display text-[clamp(3.2rem,7vw,6.8rem)] font-bold leading-[0.82] tracking-[-0.01em]"
              segments={[
                { text: "Some cars never" },
                { text: "reach the public page.", block: true, underline: true },
              ]}
            />
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-md text-base leading-relaxed text-slate">
                First look at selected arrivals and private offers.
              </p>

              <ul className="mt-8 max-w-md space-y-3 border-t border-midnight/15 pt-6">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex gap-3 text-sm leading-relaxed text-midnight"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.42rem] block size-1.5 shrink-0 rotate-45 bg-sodium-deep"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="lg:col-span-5 lg:pt-24">
            <PrivateGarageForm />

            <p className="mt-3 text-xs leading-relaxed text-slate">
              Double opt-in. No spam. Unsubscribe anytime.
            </p>
          </Reveal>
        </div>
      </div>

      <Stamp
        accent={false}
        className="pointer-events-none absolute -bottom-40 -right-24 hidden size-[30rem] text-midnight opacity-[0.05] lg:block"
      />
    </section>
  );
}
