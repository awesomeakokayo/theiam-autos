"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { CarImage } from "@/data/cars";
import { cn } from "@/lib/utils";

export function VehicleGallery({
  images,
  title,
}: {
  images: CarImage[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const count = images.length;
  const current = images[index];

  const next = useCallback(() => {
    setIndex((value) => (value + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setIndex((value) => (value - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, next, prev]);

  return (
    <div>
      <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-midnight">
        <AnimatePresence>
          <motion.div
            key={`${current.src}-${index}`}
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={
              reduce
                ? undefined
                : {
                    opacity: 0,
                    transition: { duration: 0.25, ease: "easeOut" },
                  }
            }
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
            }
            className="absolute inset-0"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              loading="eager"
              fetchPriority={index === 0 ? "high" : "auto"}
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={90}
              className="object-cover"
              style={{ objectPosition: current.position ?? "center" }}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open full-screen gallery"
          className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-midnight/55 px-4 py-2.5 font-mono text-[0.58rem] uppercase leading-none tracking-[0.15em] text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-midnight"
        >
          <Maximize2 className="size-3.5" aria-hidden="true" />
          Expand
        </button>

        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-midnight/55 px-3 py-1.5 font-mono text-[0.58rem] uppercase leading-none tracking-[0.15em] text-white backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>

        {count > 1 ? (
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-midnight/55 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-midnight"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 bg-midnight/55 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-midnight"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      {count > 1 ? (
        <div
          role="tablist"
          aria-label={`${title} photos`}
          className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1"
        >
          {images.map((image, imageIndex) => (
            <button
              key={`${image.src}-${imageIndex}`}
              type="button"
              role="tab"
              aria-selected={imageIndex === index}
              aria-label={`Show photo ${imageIndex + 1}: ${image.alt}`}
              onClick={() => setIndex(imageIndex)}
              className={cn(
                "relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg bg-midnight transition-opacity duration-200 sm:w-28",
                imageIndex === index
                  ? "opacity-100 ring-2 ring-midnight ring-offset-2 ring-offset-chalk"
                  : "opacity-55 hover:opacity-90",
              )}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="112px"
                className="object-cover"
                style={{ objectPosition: image.position ?? "center" }}
              />
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.15em] text-slate">
          More photos and a walkaround video are available on request
        </p>
      )}

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} full-screen gallery`}
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[90] flex flex-col bg-midnight/97 text-chalk backdrop-blur-sm"
          >
            <div
              className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="eyebrow text-mist">Gallery</p>
                <p className="mt-1 truncate font-display text-xl leading-none sm:text-2xl">
                  {title}
                </p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                aria-label="Close gallery"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-chalk/25 transition-colors hover:bg-white hover:text-midnight"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative mx-4 min-h-0 flex-1 sm:mx-8"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={`${current.src}-${index}`}
                  initial={reduce ? false : { opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    reduce
                      ? undefined
                      : {
                          opacity: 0,
                          transition: { duration: 0.2, ease: "easeOut" },
                        }
                  }
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="absolute inset-0"
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="100vw"
                    quality={92}
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="max-w-xl text-xs leading-relaxed text-mist sm:text-sm">
                {current.alt}
              </p>
              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-mist">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
                {count > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous photo"
                      className="inline-flex size-11 items-center justify-center rounded-full border border-chalk/25 transition-colors hover:bg-white hover:text-midnight"
                    >
                      <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next photo"
                      className="inline-flex size-11 items-center justify-center rounded-full border border-chalk/25 transition-colors hover:bg-white hover:text-midnight"
                    >
                      <ChevronRight className="size-5" aria-hidden="true" />
                    </button>
                  </>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
