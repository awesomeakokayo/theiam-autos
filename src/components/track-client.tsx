"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, LockKeyhole, MessageSquareText, Route } from "lucide-react";
import { SectionRail } from "@/components/section-rail";
import { TrackingTimeline } from "@/components/tracking-timeline";
import { ImageReveal } from "@/components/ui/image-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextReveal } from "@/components/ui/text-reveal";
import { demoOrder } from "@/data/process";
import { generalWhatsApp } from "@/data/site";

const fieldClass =
  "w-full border-0 border-b border-chalk/25 bg-transparent px-0 py-3.5 text-base text-chalk placeholder:text-mist transition-colors duration-300 focus:border-sodium";
const labelClass =
  "block font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-mist";

const lookupNotes = [
  {
    number: "01",
    icon: LockKeyhole,
    title: "Your order, verified",
    copy: "Order number plus phone. No account.",
  },
  {
    number: "02",
    icon: Route,
    title: "The whole route",
    copy: "Reservation to handover, stage by stage.",
  },
  {
    number: "03",
    icon: MessageSquareText,
    title: "A real person behind it",
    copy: "Questions? Message Akintunde.",
  },
];

export function TrackClient() {
  const [order, setOrder] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [lookedUp, setLookedUp] = useState(false);

  function runLookup(orderValue: string, phoneValue: string) {
    if (orderValue.trim().length < 4) {
      setError("Enter your order number, e.g. IAM-00241.");
      return;
    }
    if (phoneValue.replace(/\D/g, "").length < 7) {
      setError("Enter the phone number you reserved with.");
      return;
    }
    setError("");
    setLookedUp(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runLookup(order, phone);
  }

  function loadDemo() {
    setOrder(demoOrder.id);
    setPhone("0803 000 0000");
    runLookup(demoOrder.id, "0803 000 0000");
  }

  return (
    <div className="bg-midnight text-chalk">
      <section className="shell pb-20 pt-28 lg:pb-28 lg:pt-36">
        <Reveal>
          <SectionRail
            index="01"
            label="Track order"
            trail="Order + phone"
            tone="dark"
            className="border-t border-chalk/15 pt-6"
          />
        </Reveal>
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <TextReveal
              as="h1"
              className="font-display text-[clamp(3.8rem,8.2vw,8rem)] font-bold leading-[0.8]"
              segments={[
                { text: "Follow your" },
                { text: "purchase.", block: true, underline: true },
              ]}
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:pb-1">
            <p className="max-w-xs text-base leading-relaxed text-chalk/75">
              Every stage, dated and noted.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <Reveal>
            <div className="rounded-2xl border border-chalk/15 bg-midnight-soft p-6 sm:p-8">
              <p className="eyebrow text-mist">Customer lookup</p>
              <h2 className="mt-4 font-display text-[2.5rem] font-semibold leading-[0.86]">
                Already reserved?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-chalk/70">
                Order number. Phone on file.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                <div>
                  <label htmlFor="track-order" className={labelClass}>
                    Order number
                  </label>
                  <input
                    id="track-order"
                    name="order"
                    type="text"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="IAM-00241"
                    value={order}
                    onChange={(event) => {
                      setOrder(event.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "track-error" : undefined}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="track-phone" className={labelClass}>
                    Phone number
                  </label>
                  <input
                    id="track-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+234 800 000 0000"
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "track-error" : undefined}
                    className={fieldClass}
                  />
                </div>

                {error ? (
                  <p
                    id="track-error"
                    role="alert"
                    className="text-sm leading-relaxed text-danger-light"
                  >
                    {error}
                  </p>
                ) : null}

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-chalk bg-chalk px-6 py-3.5 text-[0.68rem] font-semibold uppercase leading-none tracking-[0.17em] text-midnight transition-colors duration-300 hover:border-sodium hover:bg-sodium"
                  >
                    Track my order
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={loadDemo}
                    className="inline-flex items-center justify-center rounded-full border border-chalk/35 px-6 py-3.5 text-[0.68rem] font-semibold uppercase leading-none tracking-[0.17em] text-chalk transition-colors duration-300 hover:border-chalk hover:bg-chalk hover:text-midnight"
                  >
                    View demo order
                  </button>
                </div>
              </form>

              <p className="mt-6 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.13em] text-mist">
                Prototype lookup — sample order only.
              </p>
            </div>
            </Reveal>

            <ul className="mt-8 border-t border-chalk/15">
              {lookupNotes.map((note) => {
                const Icon = note.icon;
                return (
                  <li
                    key={note.number}
                    className="grid grid-cols-[2rem_1fr] gap-4 border-b border-chalk/15 py-5 sm:grid-cols-[2.5rem_1fr]"
                  >
                    <span className="flex items-start gap-2 pt-0.5">
                      <Icon className="size-4 text-sodium" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.5rem] font-semibold leading-none">
                        {note.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-mist">
                        {note.copy}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div
              aria-live="polite"
              className="overflow-hidden rounded-2xl border border-chalk/15 bg-midnight-soft"
            >
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[21/9]">
                <ImageReveal>
                  <Image
                    src={demoOrder.carImage}
                    alt="White Mercedes-Benz GLE 450 at night"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    quality={88}
                    className="object-cover"
                    style={{ objectPosition: "center 42%" }}
                  />
                </ImageReveal>
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-soft via-midnight-soft/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="eyebrow text-chalk/85">
                      Purchase #{demoOrder.id}
                    </p>
                    <span className="inline-flex items-center gap-2 rounded-full border border-sodium/60 bg-midnight/45 px-2.5 py-1.5 font-mono text-[0.58rem] uppercase leading-none tracking-[0.14em] text-sodium backdrop-blur-sm">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-sodium"
                      />
                      {demoOrder.status}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-[clamp(2.5rem,4.4vw,3.8rem)] font-bold leading-[0.84]">
                    Mercedes-Benz{" "}
                    <span className="text-sodium">GLE 450</span>
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-chalk/15 pb-5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist">
                  <span>Reserved {demoOrder.placed}</span>
                  <span>{demoOrder.route}</span>
                </div>

                <div className="mt-7">
                  <TrackingTimeline steps={demoOrder.steps} />
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-chalk/15 pt-5">
                  <span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-mist">
                    {lookedUp ? "Demo lookup" : "Illustrative preview"}
                  </span>
                  <a
                    href={generalWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-chalk transition-colors duration-300 hover:text-white"
                  >
                    Ask about this order
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
