"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import {
  carTitle,
  waCarLink,
  waSourcingLink,
  type Car,
} from "@/data/cars";

const fieldClass =
  "w-full border-0 border-b border-chalk/30 bg-transparent px-0 py-3 text-[1rem] text-chalk placeholder:text-mist transition-colors duration-300 focus:border-sodium";
const labelClass =
  "block font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-chalk/70";

export function EnquiryForm({ car }: { car: Car }) {
  const inStock = car.fulfillment === "in_stock";
  const actions = inStock
    ? [
        "Reserve this car",
        "Book a physical inspection",
        "Request a walkaround video",
        "Ask a question",
      ]
    : ["Request a sourcing quote", "Ask a question", "Ask about delivery"];

  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{
    name: string;
    action: string;
    email: string;
  } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const action = String(data.get("action") ?? actions[0]);

    const nextErrors: Record<string, string> = {};
    if (name.length < 2) nextErrors.name = "Tell us your name.";
    if (phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Enter a phone or WhatsApp number we can reach.";
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "That email address doesn't look right.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted({ name, action, email });
    setStatus("success");
  }

  if (status === "success" && submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-chalk/20 bg-midnight/30 p-6 sm:p-8"
      >
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-sodium text-midnight">
          <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <p className="mt-5 font-display text-[2.3rem] font-semibold leading-[0.9]">
          Noted, {submitted.name.split(" ")[0]}.
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-chalk/80">
          {submitted.action} —{" "}
          <span className="text-chalk">{carTitle(car)}</span> ({car.stockNo}).
        </p>
        <p className="mt-5 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.13em] text-mist">
          Prototype only — nothing was sent or stored.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={inStock ? waCarLink(car) : waSourcingLink(car)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-chalk bg-chalk px-5 py-3 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-midnight transition-colors duration-300 hover:border-sodium hover:bg-sodium"
          >
            <WhatsAppIcon className="size-3.5" aria-hidden="true" />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setSubmitted(null);
            }}
            className="rounded-full border border-chalk/35 px-5 py-3 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-chalk transition-colors duration-300 hover:bg-chalk hover:text-midnight"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Full name
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p
              id="enquiry-name-error"
              role="alert"
              className="mt-2 text-xs text-danger-light"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+234 800 000 0000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            className={fieldClass}
          />
          {errors.phone ? (
            <p
              id="enquiry-phone-error"
              role="alert"
              className="mt-2 text-xs text-danger-light"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email{" "}
            <span className="normal-case tracking-normal text-mist">
              (optional)
            </span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p
              id="enquiry-email-error"
              role="alert"
              className="mt-2 text-xs text-danger-light"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="enquiry-action" className={labelClass}>
            I&rsquo;d like to
          </label>
          <select
            id="enquiry-action"
            name="action"
            defaultValue={actions[0]}
            className={`${fieldClass} cursor-pointer appearance-none pr-6 [&>option]:bg-midnight [&>option]:text-chalk`}
          >
            {actions.map((action) => (
              <option key={action} value={action}>
                {action}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className={labelClass}>
          Message{" "}
          <span className="normal-case tracking-normal text-mist">
            (optional)
          </span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={3}
          placeholder={
            inStock
              ? "Questions, or a time to inspect in Ibadan."
              : "Spec, colour, options, delivery city."
          }
          className={`${fieldClass} resize-none`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-chalk bg-chalk px-6 py-3.5 text-[0.68rem] font-semibold uppercase leading-none tracking-[0.17em] text-midnight transition-colors duration-300 hover:border-sodium hover:bg-sodium"
        >
          {inStock ? "Send request" : "Request my quote"}
          <ArrowUpRight
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
        <p className="max-w-sm text-xs leading-relaxed text-mist">
          Prototype form — nothing is sent yet.
        </p>
      </div>
    </form>
  );
}
