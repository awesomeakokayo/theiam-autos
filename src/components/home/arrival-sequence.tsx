"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PassportMark } from "@/components/stamp";
import { ButtonLink } from "@/components/ui/button-link";
import {
  carHref,
  priceLabel,
  statusLabel,
  waCarLink,
  type Car,
} from "@/data/cars";
import { cn } from "@/lib/utils";

const shortNames: Record<string, string> = {
  "2022-mercedes-benz-gle-450": "GLE 450",
  "2024-exeed-txl": "TXL",
  "2019-lexus-rx-350": "RX 350",
  "2021-toyota-land-cruiser-prado": "Prado",
};

export function ArrivalSequence({ cars }: { cars: Car[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const distance = el.offsetHeight - window.innerHeight;
      if (distance <= 0) {
        setActive(0);
        return;
      }
      const progress = Math.min(0.9999, Math.max(0, -rect.top / distance));
      setActive(Math.floor(progress * cars.length));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [cars.length]);

  const goTo = useCallback(
    (index: number) => {
      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const distance = el.offsetHeight - window.innerHeight;
      const target = Math.min(top + distance, top + (index / cars.length) * distance + 4);
      window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    },
    [cars.length, reduce],
  );

  return (
    <>
      {/* Desktop: one pinned frame per featured car, driven by natural scroll. */}
      <section
        ref={sectionRef}
        aria-label="The Arrival — featured cars"
        className="relative hidden bg-midnight text-chalk md:block"
        style={{ height: `${cars.length * 100}svh` }}
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          {cars.map((car, index) => (
            <div
              key={car.slug}
              aria-hidden={index !== active}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-out",
                index === active ? "opacity-100" : "opacity-0",
              )}
            >
              <Image
                src={car.images[0].src}
                alt={car.images[0].alt}
                fill
                sizes="100vw"
                quality={88}
                className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  objectPosition: car.images[0].position ?? "center",
                  transform: index === active ? "scale(1.02)" : "scale(1.07)",
                }}
              />
            </div>
          ))}

          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b0d] via-[#0a0b0d]/70 to-[#0a0b0d]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-transparent to-[#0a0b0d]/25" />

          <div className="shell relative z-10 flex h-full flex-col justify-center pb-28 pt-24">
            <div className="flex items-center gap-4">
              <span className="eyebrow text-mist">The Arrival</span>
              <span aria-hidden="true" className="h-px w-10 bg-chalk/25" />
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-mist">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(cars.length).padStart(2, "0")}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={cars[active].slug}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 1 } : { opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 max-w-[52rem]"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <PassportMark
                    from={cars[active].origin}
                    className="border-chalk/25 text-chalk"
                  />
                  <span className="font-mono text-[0.64rem] uppercase tracking-[0.17em] text-mist">
                    {cars[active].year} · {cars[active].condition} ·{" "}
                    {statusLabel(cars[active])}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-[clamp(4rem,8.4vw,8.4rem)] font-bold leading-[0.82] tracking-[-0.01em] text-white">
                  {cars[active].make}
                  <span className="block">{cars[active].model}</span>
                </h2>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-chalk/80 lg:text-lg">
                  {cars[active].tagline}
                </p>

                <div className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                  <span className="font-display text-[2.2rem] font-semibold leading-none">
                    {priceLabel(cars[active])}
                  </span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-mist">
                    {cars[active].trim ? `${cars[active].trim} · ` : ""}
                    {cars[active].mileage}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ButtonLink href={carHref(cars[active])} variant="light">
                    View this car
                  </ButtonLink>
                  <ButtonLink
                    href={waCarLink(cars[active])}
                    external
                    icon="whatsapp"
                    variant="outline-light"
                  >
                    Ask on WhatsApp
                  </ButtonLink>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-20">
            <div className="shell">
              <div className="flex items-stretch">
                {cars.map((car, index) => (
                  <button
                    key={car.slug}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Go to featured car ${index + 1}: ${car.make} ${car.model}`}
                    aria-current={index === active ? "true" : undefined}
                    className="group flex-1 pb-7 pt-5 text-left"
                  >
                    <span className="block h-px w-full bg-chalk/15">
                      <span
                        className={cn(
                          "block h-px bg-white transition-[width] duration-700 ease-out",
                          index <= active ? "w-full" : "w-0",
                        )}
                      />
                    </span>
                    <span
                      className={cn(
                        "mt-3 flex items-baseline gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] transition-colors duration-300",
                        index === active
                          ? "text-white"
                          : "text-mist group-hover:text-chalk",
                      )}
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>{shortNames[car.slug] ?? car.model}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile: a quiet swipeable edit of the same cars. */}
      <section aria-label="The Arrival — featured cars" className="bg-midnight py-16 text-chalk md:hidden">
        <div className="shell flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-mist">The Arrival</p>
            <h2 className="mt-2 font-display text-[2.9rem] font-bold leading-[0.86]">
              Featured <span className="signal-underline">this week.</span>
            </h2>
          </div>
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mist">
            Swipe →
          </span>
        </div>

        <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2">
          {cars.map((car, index) => (
            <article
              key={car.slug}
              className="relative h-[68svh] min-h-[530px] w-[86vw] max-w-[430px] shrink-0 snap-center overflow-hidden rounded-[1.6rem] border border-white/10 bg-midnight-soft"
            >
              <Image
                src={car.images[0].src}
                alt={car.images[0].alt}
                fill
                sizes="86vw"
                quality={85}
                className="object-cover"
                style={{ objectPosition: car.images[0].position ?? "center" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-[#0a0b0d]/65 to-[#0a0b0d]/15" />

              <div className="relative z-10 flex h-full flex-col justify-end p-5 pb-6">
                <div className="flex items-center justify-between gap-3">
                  <PassportMark
                    from={car.origin}
                    className="border-chalk/25 bg-midnight/30 text-chalk backdrop-blur-sm"
                  />
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-mist">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(cars.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[3.5rem] font-bold leading-[0.82] text-white">
                  {car.make}
                  <span className="block">{car.model}</span>
                </h3>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-chalk/80">
                  {car.tagline}
                </p>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <span className="font-display text-[1.55rem] leading-none">
                    {priceLabel(car)}
                  </span>
                  <Link
                    href={carHref(car)}
                    className="inline-flex items-center gap-2 rounded-full border border-chalk/35 px-4 py-3 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-chalk transition-colors hover:bg-white hover:text-midnight"
                  >
                    View car
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
