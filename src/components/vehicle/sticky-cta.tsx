"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { priceLabel, waCarLink, waSourcingLink, type Car } from "@/data/cars";
import { cn } from "@/lib/utils";

export function StickyMobileCta({ car }: { car: Car }) {
  const [visible, setVisible] = useState(true);
  const inStock = car.fulfillment === "in_stock";

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setVisible(!entry.isIntersecting);
      },
      { rootMargin: "0px 0px -30px 0px", threshold: 0.02 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-midnight/10 bg-chalk/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 lg:hidden",
        visible ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-xl items-center gap-2.5">
        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-[0.52rem] uppercase tracking-[0.14em] text-slate">
            {car.stockNo} · {inStock ? "In stock" : "China sourcing"}
          </p>
          <p className="truncate text-sm font-semibold tracking-[-0.01em]">
            {priceLabel(car)}
          </p>
        </div>
        <a
          href={inStock ? waCarLink(car) : waSourcingLink(car)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-midnight px-4 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-midnight-soft sm:px-5"
        >
          <WhatsAppIcon className="size-3.5" aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href="#enquire"
          className="inline-flex h-11 shrink-0 items-center rounded-full border border-midnight/25 px-4 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-midnight transition-colors hover:bg-midnight hover:text-chalk sm:px-5"
        >
          {inStock ? "Reserve" : "Get quote"}
        </a>
      </div>
    </div>
  );
}
