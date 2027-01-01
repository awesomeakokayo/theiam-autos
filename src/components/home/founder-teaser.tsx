import Image from "next/image";
import { SectionRail } from "@/components/section-rail";
import { Stamp } from "@/components/stamp";
import { ButtonLink } from "@/components/ui/button-link";
import { ImageReveal } from "@/components/ui/image-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { generalWhatsApp, site } from "@/data/site";

export function FounderTeaser() {
  return (
    <section className="bg-chalk py-20 text-midnight lg:py-28">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-x-10">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-midnight-soft">
            <ImageReveal scale={1.05}>
              <Image
                src="/images/akintunde-portrait.jpg"
                alt="Placeholder founder portrait for TheIAM Autos"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_24%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.025]"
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
              <Stamp className="size-16 text-chalk/80 sm:size-20" accent={false} />
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
          <Reveal>
            <SectionRail index="03" label="The House" trail={`RC ${site.rc}`} />
          </Reveal>
          <TextReveal
            as="h2"
            className="mt-6 font-display text-[clamp(3rem,6.4vw,5.8rem)] font-bold leading-[0.83]"
            segments={[
              { text: "The person" },
              { text: "behind the keys.", block: true, underline: true },
            ]}
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-midnight">
              Akintunde buys, imports and hands over cars from Ibadan — and
              shows you every step.
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate">
              Inspect in person in Ibadan. Or have one sourced to your door.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about" variant="solid">
                Meet Akintunde
              </ButtonLink>
              <ButtonLink
                href={generalWhatsApp}
                external
                icon="whatsapp"
                variant="outline"
              >
                WhatsApp
              </ButtonLink>
            </div>

            <p className="mt-7 font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.14em] text-slate">
              {site.city}, {site.state} · TikTok {site.tiktokHandle}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
