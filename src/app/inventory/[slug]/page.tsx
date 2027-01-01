import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import { CarCard } from "@/components/car-card";
import { PassportMark, Stamp } from "@/components/stamp";
import { StatusPill } from "@/components/status-pill";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { EnquiryForm } from "@/components/vehicle/enquiry-form";
import { VehicleGallery } from "@/components/vehicle/gallery";
import { StickyMobileCta } from "@/components/vehicle/sticky-cta";
import {
  carBySlug,
  carHref,
  carTitle,
  cars,
  originStamp,
  priceLabel,
  priceNoteLabel,
  waCarLink,
  waSourcingLink,
  type Car,
} from "@/data/cars";
import { site } from "@/data/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const originNames: Record<Car["origin"], string> = {
  UK: "United Kingdom",
  CN: "China",
  NG: "Nigeria",
};

export function generateStaticParams() {
  return cars.map((car) => ({ slug: car.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const car = carBySlug(slug);
  if (!car) return {};

  const title = `${carTitle(car)} — ${priceLabel(car)}`;
  const description = `${car.tagline} ${car.condition}, ${car.originLabel}. Available through TheIAM Autos, Ibadan.`;

  return {
    title,
    description,
    alternates: { canonical: carHref(car) },
    openGraph: {
      title: `${title} · TheIAM Autos`,
      description,
      images: [
        {
          url: car.images[0].src,
          width: 2000,
          height: 1333,
          alt: car.images[0].alt,
        },
      ],
    },
  };
}

function similarCarsFor(car: Car) {
  return cars
    .filter((candidate) => candidate.slug !== car.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.body === car.body) score += 3;
      if (candidate.origin === car.origin) score += 2;
      if (candidate.fulfillment === car.fulfillment) score += 1;
      if (candidate.condition === car.condition) score += 1;
      return { candidate, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.candidate.createdAt).getTime() -
          new Date(a.candidate.createdAt).getTime(),
    )
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}

export default async function VehiclePage({ params }: PageProps) {
  const { slug } = await params;
  const car = carBySlug(slug);
  if (!car) notFound();

  const inStock = car.fulfillment === "in_stock";
  const whatsappHref = inStock ? waCarLink(car) : waSourcingLink(car);
  const collection = car.collections.find((item) => item !== "in-stock");
  const similar = similarCarsFor(car);
  const routeStart = car.origin === "NG" ? "NG" : originStamp(car).split("→")[0].trim();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: carTitle(car),
    vehicleModelDate: String(car.year),
    brand: { "@type": "Brand", name: car.make },
    bodyType: car.body,
    fuelType: car.fuel,
    vehicleTransmission: car.transmission,
    vehicleIdentificationNumber: car.stockNo,
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: Number(car.mileage.replace(/[^\d]/g, "")) || 0,
      unitCode: "KMT",
    },
    offers: {
      "@type": "Offer",
      price: car.price,
      priceCurrency: "NGN",
      availability: "https://schema.org/InStock",
      seller: { "@type": "AutoDealer", name: site.name },
    },
  };

  return (
    <div className="overflow-clip bg-chalk pt-[4.5rem] lg:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="shell pt-6 lg:pt-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-slate"
        >
          <Link
            href="/inventory"
            className="transition-colors hover:text-midnight hover:underline hover:decoration-midnight hover:underline-offset-4"
          >
            Inventory
          </Link>
          <span aria-hidden="true">/</span>
          {collection ? (
            <>
              <Link
                href={`/inventory?collection=${collection}`}
                className="transition-colors hover:text-midnight hover:underline hover:decoration-midnight hover:underline-offset-4"
              >
                {car.originLabel}
              </Link>
              <span aria-hidden="true">/</span>
            </>
          ) : null}
          <span className="text-midnight">{carTitle(car)}</span>
        </nav>
      </div>

      <section className="shell pb-20 pt-7 lg:pb-28 lg:pt-9">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          <div className="min-w-0 lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <VehicleGallery images={car.images} title={carTitle(car)} />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <PassportMark from={car.origin} className="border-midnight/25 text-midnight" />
              <StatusPill car={car} tone="plain" />
            </div>

            <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.17em] text-slate">
              Vehicle passport · {car.stockNo}
            </p>

            <TextReveal
              as="h1"
              className="mt-3 font-display text-[clamp(3rem,5.4vw,5.2rem)] font-bold leading-[0.82] tracking-[-0.01em]"
              segments={[
                { text: car.make },
                { text: car.model, block: true, underline: true },
              ]}
            />
            {car.trim ? (
              <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-slate">
                {car.trim} · {car.year}
              </p>
            ) : null}

            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-midnight">
              {car.tagline}
            </p>

            <div className="mt-8 border-t border-midnight/15 pt-6">
              <p className="eyebrow text-slate">{priceNoteLabel(car)}</p>
              <p className="mt-2 font-display text-[clamp(2.7rem,4.2vw,3.7rem)] font-bold leading-none tracking-[-0.01em]">
                {priceLabel(car)}
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate">
                {car.priceNote ??
                  "Reserve first. Payment confirmed directly with Akintunde."}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={whatsappHref}
                external
                icon="whatsapp"
                variant="solid"
                className="flex-1"
              >
                {inStock ? "Enquire on WhatsApp" : "Ask about sourcing"}
              </ButtonLink>
              <ButtonLink href="#enquire" variant="outline" className="flex-1">
                {inStock ? "Reserve this car" : "Request a quote"}
              </ButtonLink>
            </div>

            <ul className="mt-8 space-y-3 border-t border-midnight/15 pt-6 text-sm leading-relaxed text-midnight">
              <li className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-midnight"
                  aria-hidden="true"
                />
                <span>
                  {inStock
                    ? "In Ibadan. Inspect it before you commit."
                    : "Sourced from China. No local inspection before arrival."}
                </span>
              </li>
              <li className="flex gap-3">
                <ShieldCheck
                  className="mt-0.5 size-4 shrink-0 text-midnight"
                  aria-hidden="true"
                />
                <span>
                  {inStock
                    ? "Reserve first. Payment and handover confirmed directly."
                    : "One written landed quote before you pay."}
                </span>
              </li>
              <li className="flex gap-3">
                <Truck
                  className="mt-0.5 size-4 shrink-0 text-midnight"
                  aria-hidden="true"
                />
                <span>
                  {inStock
                    ? "Collect in Ibadan, or arrange handover."
                    : "Updates from sourcing to your door."}
                </span>
              </li>
            </ul>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-midnight/15 pt-6 sm:grid-cols-4 lg:grid-cols-2">
              {[
                ["Year", String(car.year)],
                ["Mileage", car.mileage],
                ["Transmission", car.transmission],
                ["Fuel", car.fuel],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="eyebrow text-slate">{label}</dt>
                  <dd className="mt-2 text-[0.95rem] font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Vehicle passport band */}
      <section className="bg-midnight text-chalk">
        <div className="shell py-16 lg:py-20">
          <div className="flex items-start justify-between gap-6 border-t border-chalk/15 pt-6">
            <div>
              <p className="eyebrow text-mist">The vehicle passport</p>
              <TextReveal
                as="p"
                className="mt-4 max-w-2xl font-display text-[2.2rem] font-bold leading-[0.92] sm:text-[2.9rem]"
                segments={[
                  { text: "Where it came from." },
                  { text: "How you get it.", block: true, underline: true },
                ]}
              />
            </div>
            <Stamp
              className="hidden size-24 text-chalk/75 sm:block"
              accent={false}
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-[1.45rem] font-semibold uppercase leading-none text-chalk/85 sm:text-[1.7rem]">
            <span>{routeStart}</span>
            <span className="route-rule w-24 sm:w-40" aria-hidden="true" />
            <span>{car.origin === "NG" ? "Ibadan" : "Nigeria"}</span>
            {!inStock ? (
              <>
                <span className="route-rule w-24 sm:w-40" aria-hidden="true" />
                <span className="text-white">Your door</span>
              </>
            ) : null}
          </div>

          <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-9 border-t border-chalk/15 pt-8 lg:grid-cols-4">
            <div>
              <dt className="eyebrow text-mist">Origin</dt>
              <dd className="mt-3 font-display text-[2rem] font-semibold leading-none">
                {originNames[car.origin]}
              </dd>
              <dd className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-mist">
                {originStamp(car).replace("→", "to")}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-mist">Condition</dt>
              <dd className="mt-3 font-display text-[2rem] font-semibold leading-none">
                {car.condition}
              </dd>
              <dd className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-mist">
                {car.year} · {car.mileage}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-mist">Handover</dt>
              <dd className="mt-3 font-display text-[2rem] font-semibold leading-none">
                {inStock ? "Inspect in Ibadan" : "To your door"}
              </dd>
              <dd className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-mist">
                {inStock
                  ? "Physical inspection welcome"
                  : "Not in Nigeria before arrival"}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-mist">Stock number</dt>
              <dd className="mt-3 font-mono text-[1.65rem] leading-none tracking-[0.03em]">
                {car.stockNo}
              </dd>
              <dd className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-mist">
                TheIAM Autos · RC {site.rc}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Description, equipment and provenance */}
      <section className="bg-chalk py-20 text-midnight lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-slate">In detail</p>
            <TextReveal
              as="h2"
              className="mt-5 font-display text-[clamp(2.8rem,4.8vw,4.7rem)] font-bold leading-[0.84]"
              segments={[
                { text: "The full" },
                { text: "picture.", underline: true },
              ]}
            />

            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-slate">
              {car.description.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-midnight/15 pt-8">
              <p className="eyebrow text-slate">Notable equipment</p>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {car.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed text-midnight"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-midnight"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-9 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.13em] text-slate">
              Prototype listing — specs, mileage and equipment are illustrative.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-midnight/10 bg-white p-6 shadow-[0_1px_2px_rgba(13,14,16,0.04)] sm:p-8">
              <p className="eyebrow text-slate">Provenance</p>
              <TextReveal
                as="h3"
                className="mt-4 font-display text-[2.3rem] font-bold leading-[0.9]"
                segments={
                  inStock
                    ? [
                        { text: "Here." },
                        { text: "Ready to see.", block: true, underline: true },
                      ]
                    : [
                        { text: "From China." },
                        { text: "To your door.", block: true, underline: true },
                      ]
                }
              />
              <p className="mt-4 text-sm leading-relaxed text-slate">
                {inStock
                  ? "In Nigeria now. Inspect it in Ibadan — walkaround, service file and paperwork."
                  : "Sourced from China to order. Not in Nigeria before arrival — you get a written quote and updates at every stage."}
              </p>

              <ol className="mt-8">
                {car.provenance.map((stop, index) => (
                  <li
                    key={stop.place}
                    className="relative grid grid-cols-[1.25rem_1fr] gap-3 pb-6 last:pb-0"
                  >
                    {index < car.provenance.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-[0.34rem] top-3 h-[calc(100%-0.4rem)] w-px bg-midnight/25"
                      />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="relative z-10 mt-1.5 size-2.5 rounded-full border border-midnight bg-white"
                    >
                      <span className="absolute inset-[2px] rounded-full bg-sodium-deep" />
                    </span>
                    <div>
                      <p className="text-[0.98rem] font-semibold leading-none">
                        {stop.place}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate">
                        {stop.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7 border-t border-midnight/15 pt-6">
                <p className="eyebrow text-slate">Specifications</p>
                <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 text-sm">
                  {[
                    ["Body", car.body],
                    ["Engine", car.engine],
                    ["Drive", car.drive],
                    ["Seats", `${car.seats} seats`],
                    ["Exterior", car.exterior],
                    ["Interior", car.interior],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="font-mono text-[0.56rem] uppercase tracking-[0.13em] text-slate">
                        {label}
                      </dt>
                      <dd className="mt-1 text-midnight">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry / reservation */}
      <section id="enquire" className="scroll-mt-24 bg-midnight-soft text-chalk">
        <div className="shell py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-5">
              <p className="eyebrow text-mist">Next step</p>
              <TextReveal
                as="h2"
                className="mt-5 font-display text-[clamp(3rem,5.4vw,5.2rem)] font-bold leading-[0.82]"
                segments={
                  inStock
                    ? [
                        { text: "Reserve it." },
                        {
                          text: "Or come and see it.",
                          block: true,
                          underline: true,
                        },
                      ]
                    : [
                        { text: "Tell us what you need." },
                        {
                          text: "We\u2019ll price it clearly.",
                          block: true,
                          underline: true,
                        },
                      ]
                }
              />
              <p className="mt-6 max-w-md text-base leading-relaxed text-chalk/75">
                {inStock
                  ? "Send a request. Akintunde confirms availability, inspection and reservation directly. No payment is taken here."
                  : "Send the brief. Akintunde comes back with the landed cost, timeline and next steps. Nothing is paid here."}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink
                  href={whatsappHref}
                  external
                  icon="whatsapp"
                  variant="light"
                >
                  WhatsApp Akintunde
                </ButtonLink>
                <ButtonLink
                  href={`tel:${site.phoneRaw}`}
                  variant="outline-light"
                  icon="none"
                >
                  <Phone className="size-3.5" aria-hidden="true" />
                  {site.phoneDisplay}
                </ButtonLink>
              </div>

              <div className="mt-9 border-t border-chalk/15 pt-6">
                <p className="eyebrow text-mist">Enquiring about</p>
                <p className="mt-3 font-display text-[2.2rem] font-bold leading-[0.9]">
                  {car.make} <span className="text-white">{car.model}</span>
                </p>
                <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist">
                  {car.stockNo} · {priceLabel(car)} · {car.originLabel}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="rounded-2xl border border-chalk/15 bg-midnight/40 p-6 sm:p-8 lg:p-10">
                <EnquiryForm car={car} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar vehicles */}
      <section className="bg-chalk-soft py-20 lg:py-28">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-midnight/15 pt-6">
            <div>
              <p className="eyebrow text-slate">Keep looking</p>
              <TextReveal
                as="h2"
                className="mt-4 font-display text-[clamp(2.7rem,4.8vw,4.6rem)] font-bold leading-[0.84]"
                segments={[
                  { text: "Similar" },
                  { text: "vehicles.", underline: true },
                ]}
              />
            </div>
            <ButtonLink href="/inventory" variant="outline" size="sm">
              View all inventory
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {similar.map((candidate, index) => (
              <Reveal key={candidate.slug} delay={index * 0.06} className="h-full">
                <CarCard
                  car={candidate}
                  compact
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StickyMobileCta car={car} />
    </div>
  );
}
