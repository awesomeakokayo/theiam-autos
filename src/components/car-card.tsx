import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PassportMark } from "@/components/stamp";
import { StatusPill } from "@/components/status-pill";
import { ImageReveal } from "@/components/ui/image-reveal";
import { carHref, originStamp, priceLabel, type Car } from "@/data/cars";
import { cn } from "@/lib/utils";

export function CarCard({
  car,
  aspect = "aspect-[4/3]",
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  compact = false,
  className,
}: {
  car: Car;
  aspect?: string;
  priority?: boolean;
  sizes?: string;
  compact?: boolean;
  className?: string;
}) {
  const cover = car.images[0];

  return (
    <article className={cn("group h-full", className)}>
      <Link
        href={carHref(car)}
        className="flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-midnight/10 bg-white shadow-[0_1px_2px_rgba(13,14,16,0.04)] transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-midnight/20 hover:shadow-[0_30px_60px_-34px_rgba(13,14,16,0.45)]"
      >
        <div className={cn("relative overflow-hidden bg-midnight", aspect)}>
          <ImageReveal>
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              sizes={sizes}
              className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
              style={{ objectPosition: cover.position ?? "center" }}
            />
          </ImageReveal>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/35 via-transparent to-midnight/10" />
          <div className="absolute left-3 top-3">
            <PassportMark
              from={car.origin}
              className="border-white/20 bg-midnight/55 text-white backdrop-blur-sm"
            />
          </div>
          <div className="absolute right-3 top-3">
            <StatusPill car={car} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-4 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-slate">
            <span>
              {car.stockNo} · {car.year}
            </span>
            <span>{car.condition}</span>
          </div>

          <h3
            className={cn(
              "mt-2 font-display font-semibold leading-[1] tracking-[-0.005em] text-midnight",
              compact
                ? "text-[1.55rem]"
                : "text-[1.65rem] sm:text-[1.8rem]",
            )}
          >
            {car.make} {car.model}
            {car.trim ? (
              <span className="font-medium text-slate"> {car.trim}</span>
            ) : null}
          </h3>

          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] leading-relaxed text-slate">
            <span>{car.mileage}</span>
            <span aria-hidden="true" className="text-midnight/30">
              /
            </span>
            <span>{car.fuel}</span>
            <span aria-hidden="true" className="text-midnight/30">
              /
            </span>
            <span>{car.transmission}</span>
          </p>

          {!compact ? (
            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate">
              {car.tagline}
            </p>
          ) : null}

          <div className="mt-auto pt-4">
            <div className="flex items-end justify-between gap-3 border-t border-midnight/10 pt-4">
              <div>
                {car.pricePrefix === "From" ? (
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-slate">
                    From
                  </p>
                ) : null}
                <p
                  className={cn(
                    "font-display font-bold leading-none tracking-[-0.01em] text-midnight",
                    compact ? "text-[1.65rem]" : "text-[1.8rem]",
                  )}
                >
                  {priceLabel(car).replace(/^From\s/, "")}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="mb-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-midnight/15 text-midnight transition-colors duration-300 group-hover:border-midnight group-hover:bg-midnight group-hover:text-white"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[0.58rem] uppercase tracking-[0.15em] text-slate">
              <span>{originStamp(car)}</span>
              {car.pricePrefix === "From" ? (
                <span>Indicative landed cost</span>
              ) : null}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
