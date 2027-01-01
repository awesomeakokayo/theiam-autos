"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { CarCard } from "@/components/car-card";
import { SectionRail } from "@/components/section-rail";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import {
  cars,
  collectionCopy,
  collectionOptions,
  type CollectionKey,
} from "@/data/cars";
import { sourcingWhatsApp } from "@/data/site";
import { cn } from "@/lib/utils";

type Collection = "all" | CollectionKey;
type PriceBand = "any" | "under-15" | "15-35" | "over-35";
type BodyFilter = "any" | "SUV" | "Pickup" | "Sedan";
type SortKey = "newest" | "price-asc" | "price-desc";

const selectClass =
  "cursor-pointer appearance-none rounded-full border border-midnight/15 bg-white py-2.5 pl-4 pr-9 text-[0.66rem] font-semibold uppercase tracking-[0.13em] text-midnight transition-colors duration-300 hover:border-midnight focus:border-midnight";

export function InventoryClient({
  initialCollection = "all",
  initialQuery = "",
}: {
  initialCollection?: string;
  initialQuery?: string;
}) {
  const validInitial = collectionOptions.some(
    (option) => option.key === initialCollection,
  )
    ? (initialCollection as Collection)
    : "all";

  const [collection, setCollection] = useState<Collection>(validInitial);
  const [query, setQuery] = useState(initialQuery);
  const [priceBand, setPriceBand] = useState<PriceBand>("any");
  const [body, setBody] = useState<BodyFilter>("any");
  const [sort, setSort] = useState<SortKey>("newest");

  useEffect(() => {
    const url = new URL(window.location.href);
    if (collection === "all") url.searchParams.delete("collection");
    else url.searchParams.set("collection", collection);
    if (query.trim()) url.searchParams.set("q", query.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }, [collection, query]);

  const filtered = useMemo(() => {
    let list = cars.filter(
      (car) => collection === "all" || car.collections.includes(collection),
    );

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((car) =>
        [
          car.make,
          car.model,
          car.trim ?? "",
          String(car.year),
          car.originLabel,
          car.condition,
          car.body,
          car.stockNo,
          car.exterior,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q),
      );
    }

    if (priceBand === "under-15") {
      list = list.filter((car) => car.price < 15_000_000);
    } else if (priceBand === "15-35") {
      list = list.filter(
        (car) => car.price >= 15_000_000 && car.price < 35_000_000,
      );
    } else if (priceBand === "over-35") {
      list = list.filter((car) => car.price >= 35_000_000);
    }

    if (body !== "any") list = list.filter((car) => car.body === body);

    return [...list].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      return (
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    });
  }, [collection, query, priceBand, body, sort]);

  const copy = collectionCopy[collection];
  const inStock = cars.filter((car) => car.fulfillment === "in_stock").length;
  const sourced = cars.length - inStock;
  const hasActiveFilters =
    query !== "" ||
    priceBand !== "any" ||
    body !== "any" ||
    collection !== "all";

  const reset = () => {
    setQuery("");
    setPriceBand("any");
    setBody("any");
    setCollection("all");
    setSort("newest");
  };

  return (
    <div className="bg-chalk-soft pt-[4.5rem] text-midnight lg:pt-20">
      <section className="shell pt-10 lg:pt-14">
        <Reveal>
          <SectionRail
            index="01"
            label="The Collection"
            trail="Ibadan · Nigeria"
            className="border-t border-midnight/15 pt-6"
          />
        </Reveal>
        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <TextReveal
              as="h1"
              className="font-display text-[clamp(3.5rem,7.6vw,7rem)] font-bold leading-[0.82] tracking-[-0.01em]"
              segments={[
                { text: "The" },
                { text: "collection.", underline: true },
              ]}
            />
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-slate">
                {copy.intro}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9 lg:pb-1">
            <dl className="grid grid-cols-3 gap-2.5">
              {[
                { value: cars.length, label: "Vehicles" },
                { value: inStock, label: "In stock" },
                { value: sourced, label: "From China" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-midnight/10 bg-white px-4 py-4 sm:px-5"
                >
                  <dt className="font-mono text-[0.54rem] font-medium uppercase tracking-[0.15em] text-slate">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-display text-[2.1rem] font-bold leading-none">
                    {String(stat.value).padStart(2, "0")}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="shell pb-24 pt-10 lg:pb-28 lg:pt-12">
        <div id="search" className="scroll-mt-28">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-slate"
              aria-hidden="true"
            />
            <label htmlFor="inventory-search" className="sr-only">
              Search inventory
            </label>
            <input
              id="inventory-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search make, model, year or stock number"
              className="h-14 w-full rounded-full border border-midnight/15 bg-white pl-13 pr-12 text-base text-midnight shadow-[0_1px_2px_rgba(13,14,16,0.05)] transition-colors duration-300 placeholder:text-slate focus:border-midnight focus:outline-none focus-visible:ring-2 focus-visible:ring-midnight focus-visible:ring-offset-2 focus-visible:ring-offset-chalk-soft"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-slate transition-colors hover:bg-midnight hover:text-chalk"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <label className="relative inline-flex items-center">
              <span className="sr-only">Filter by price</span>
              <select
                value={priceBand}
                onChange={(event) =>
                  setPriceBand(event.target.value as PriceBand)
                }
                className={selectClass}
              >
                <option value="any">Any price</option>
                <option value="under-15">Under ₦15m</option>
                <option value="15-35">₦15m – ₦35m</option>
                <option value="over-35">₦35m and above</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 text-midnight"
                aria-hidden="true"
              />
            </label>

            <label className="relative inline-flex items-center">
              <span className="sr-only">Filter by body type</span>
              <select
                value={body}
                onChange={(event) => setBody(event.target.value as BodyFilter)}
                className={selectClass}
              >
                <option value="any">All body types</option>
                <option value="SUV">SUV</option>
                <option value="Pickup">Pickup</option>
                <option value="Sedan">Sedan</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 text-midnight"
                aria-hidden="true"
              />
            </label>

            <label className="relative inline-flex items-center">
              <span className="sr-only">Sort vehicles</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className={selectClass}
              >
                <option value="newest">Newest first</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 text-midnight"
                aria-hidden="true"
              />
            </label>
          </div>
        </div>

        <h2 className="sr-only">Vehicles in the collection</h2>

        <div
          role="group"
          aria-label="Filter by collection"
          className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1"
        >
          {collectionOptions.map((option) => {
            const optionKey = option.key;
            const count =
              optionKey === "all"
                ? cars.length
                : cars.filter((car) =>
                    (car.collections as string[]).includes(optionKey),
                  ).length;
            const active = collection === option.key;

            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={active}
                onClick={() => setCollection(option.key)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.13em] transition-colors duration-300",
                  active
                    ? "border-midnight bg-midnight text-chalk"
                    : "border-midnight/15 bg-white text-midnight hover:border-midnight",
                )}
              >
                {option.label}
                <span
                  className={cn(
                    "font-mono text-[0.58rem] tracking-[0.04em]",
                    active ? "text-chalk/80" : "text-slate",
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <p
            aria-live="polite"
            className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-midnight"
          >
            {filtered.length} {filtered.length === 1 ? "vehicle" : "vehicles"}{" "}
            {hasActiveFilters
              ? filtered.length === 1
                ? "matches your view"
                : "match your view"
              : "in the collection"}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={reset}
              className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-midnight underline decoration-midnight decoration-2 underline-offset-4"
            >
              Clear all filters
            </button>
          ) : null}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filtered.map((car) => (
              <Reveal key={car.slug} className="h-full">
                <CarCard car={car} aspect="aspect-[16/11]" />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-midnight/10 bg-white px-6 py-14 text-center sm:px-12 sm:py-20">
            <p className="eyebrow text-slate">Nothing here yet</p>
            <TextReveal
              as="p"
              className="mx-auto mt-4 max-w-xl font-display text-[2.9rem] font-bold leading-[0.86] sm:text-[3.8rem]"
              segments={[
                { text: "Nothing matches" },
                { text: "that view.", underline: true },
              ]}
            />
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate">
              Clear a filter — or ask Akintunde to source it from China.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center justify-center rounded-full border border-midnight px-6 py-3.5 text-[0.68rem] font-semibold uppercase leading-none tracking-[0.17em] text-midnight transition-colors duration-300 hover:bg-midnight hover:text-chalk"
              >
                Clear filters
              </button>
              <ButtonLink
                href={sourcingWhatsApp}
                external
                icon="whatsapp"
                variant="solid"
              >
                Ask Akintunde to source it
              </ButtonLink>
            </div>
          </div>
        )}
      </section>

      <section className="bg-midnight text-chalk">
        <div className="shell flex flex-col gap-8 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div>
            <Reveal>
              <p className="eyebrow text-mist">Can&rsquo;t see it here?</p>
            </Reveal>
            <TextReveal
              as="h2"
              className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,5vw,4.6rem)] font-bold leading-[0.85] tracking-[-0.01em]"
              segments={[
                { text: "Tell us what you want.", block: true },
                {
                  text: "We\u2019ll source it from China.",
                  block: true,
                  underline: true,
                },
              ]}
            />
          </div>
          <Reveal delay={0.1} className="self-start lg:self-auto">
            <ButtonLink
              href={sourcingWhatsApp}
              external
              icon="whatsapp"
              variant="light"
            >
              Start a sourcing request
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
