import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroSearch } from "@/components/home/hero-search";
import { cars, priceLabel } from "@/data/cars";
import { site } from "@/data/site";

export function Hero() {
  const inStock = cars.filter((car) => car.fulfillment === "in_stock").length;
  const sourced = cars.length - inStock;
  const featured = cars.find((car) => car.slug === "2022-mercedes-benz-gle-450");

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-midnight text-chalk">
      <div className="absolute inset-0">
        <Image
          src="/images/cars/gle-450-front-night.jpg"
          alt="White Mercedes-Benz GLE 450 photographed at night"
          fill
          preload
          fetchPriority="high"
          quality={90}
          sizes="100vw"
          className="hero-img-anim object-cover object-[58%_center] sm:object-center"
        />
      </div>

      {/* Neutral scrims: the photograph supplies the only colour. */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-[#0a0b0d]/55 to-[#0a0b0d]/25 md:bg-gradient-to-r md:from-[#0a0b0d] md:via-[#0a0b0d]/60 md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0a0b0d] to-transparent" />

      <div className="shell relative z-10 flex flex-1 flex-col justify-end pb-8 pt-28 sm:pb-10 lg:pb-12 lg:pt-32">
        <div className="flex flex-1 flex-col justify-end">
          <p
            className="hero-anim flex flex-wrap items-center gap-x-3 gap-y-1.5 text-mist"
            style={{ animationDelay: "80ms" }}
          >
            <span className="eyebrow inline-flex items-center gap-2.5 text-white">
              <span
                aria-hidden="true"
                className="inline-block size-1.5 rounded-full bg-white"
              />
              Ibadan, Nigeria
            </span>
            <span aria-hidden="true" className="text-mist">
              /
            </span>
            <span className="eyebrow">RC {site.rc}</span>
          </p>

          <h1
            className="hero-anim mt-5 max-w-[11ch] font-display text-[clamp(4rem,9.4vw,9.4rem)] font-bold leading-[0.8] tracking-[-0.012em] text-white"
            style={{ animationDelay: "160ms" }}
          >
            Find a car that moves{" "}
            <span className="signal-underline whitespace-nowrap">you.</span>
          </h1>

          <div
            className="hero-anim mt-6 flex flex-col gap-5 sm:mt-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
            style={{ animationDelay: "280ms" }}
          >
            <p className="max-w-[29rem] text-[1.02rem] leading-relaxed text-chalk sm:text-lg">
              Curated cars from China, the UK and Nigeria. Inspect them in
              Ibadan, or have one sourced to your door.
            </p>
            <Link
              href="/about"
              className="group inline-flex w-fit items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-chalk transition-colors duration-300 hover:text-white"
            >
              <span className="link-underline">Meet Akintunde</span>
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div
          className="hero-anim mt-8 sm:mt-10"
          style={{ animationDelay: "420ms" }}
        >
          <HeroSearch />
          <div className="mt-3.5 flex flex-col gap-1.5 px-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-mist sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p>
              {String(cars.length).padStart(2, "0")} curated vehicles ·{" "}
              {String(inStock).padStart(2, "0")} in Ibadan ·{" "}
              {String(sourced).padStart(2, "0")} sourced from China
            </p>
            {featured ? (
              <p className="normal-case tracking-[0.08em] text-chalk/80">
                Featured: {featured.year} {featured.make} {featured.model} ·{" "}
                {priceLabel(featured)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
