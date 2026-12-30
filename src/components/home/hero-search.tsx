"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { collectionOptions } from "@/data/cars";

const collections = collectionOptions.filter((option) => option.key !== "all");

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState("all");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (collection !== "all") params.set("collection", collection);
    const suffix = params.toString();
    router.push(`/inventory${suffix ? `?${suffix}` : ""}#search`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Find a car in the collection"
      className="rounded-[1.5rem] bg-white p-2 text-midnight shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75)] sm:rounded-full sm:p-2.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center">
        <label className="group flex min-w-0 flex-1 cursor-text items-center gap-3 rounded-[1.1rem] px-4 py-3 transition-all duration-300 focus-within:bg-chalk focus-within:ring-2 focus-within:ring-midnight focus-within:ring-inset sm:rounded-full sm:px-5 sm:py-2.5">
          <Search
            className="size-4 shrink-0 text-slate transition-colors duration-300 group-focus-within:text-midnight"
            aria-hidden="true"
          />
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-[0.54rem] font-medium uppercase tracking-[0.18em] text-slate transition-colors duration-300 group-focus-within:text-midnight">
              Make, model or stock no.
            </span>
            <input
              type="search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. Prado, Corolla, IAM-0042"
              autoComplete="off"
              spellCheck={false}
              className="mt-1 h-6 w-full bg-transparent text-[0.98rem] font-medium leading-none text-midnight placeholder:font-normal placeholder:text-slate focus:outline-none focus-visible:shadow-none"
            />
          </span>
        </label>

        <span
          aria-hidden="true"
          className="mx-4 h-px bg-midnight/10 sm:mx-0 sm:h-10 sm:w-px"
        />

        <label className="group relative flex cursor-pointer items-center gap-3 rounded-[1.1rem] px-4 py-3 transition-all duration-300 focus-within:bg-chalk focus-within:ring-2 focus-within:ring-midnight focus-within:ring-inset sm:w-[13.5rem] sm:shrink-0 sm:rounded-full sm:px-5 sm:py-2.5">
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-[0.54rem] font-medium uppercase tracking-[0.18em] text-slate transition-colors duration-300 group-focus-within:text-midnight">
              Collection
            </span>
            <select
              name="collection"
              value={collection}
              onChange={(event) => setCollection(event.target.value)}
              className="mt-1 h-6 w-full cursor-pointer appearance-none bg-transparent pr-6 text-[0.98rem] font-medium leading-none text-midnight focus:outline-none focus-visible:shadow-none"
            >
              <option value="all">All vehicles</option>
              {collections.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.shortLabel}
                </option>
              ))}
            </select>
          </span>
          <ChevronDown
            className="pointer-events-none absolute right-5 top-1/2 size-4 -translate-y-1/2 text-slate transition-colors duration-300 group-focus-within:text-midnight"
            aria-hidden="true"
          />
        </label>

        <button
          type="submit"
          className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-midnight px-6 text-[0.66rem] font-semibold uppercase leading-none tracking-[0.17em] text-white transition-colors duration-300 hover:bg-midnight-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-midnight focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:ml-2 sm:h-[3.4rem] sm:shrink-0 sm:px-7"
        >
          Search cars
          <ArrowRight
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </form>
  );
}
