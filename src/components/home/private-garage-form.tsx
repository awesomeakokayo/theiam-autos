"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";

export function PrivateGarageForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-midnight/10 bg-white p-6 shadow-[0_1px_2px_rgba(13,14,16,0.04)] sm:p-7"
      >
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-midnight text-white">
          <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <p className="mt-4 font-display text-[2rem] font-semibold leading-none">
          You&rsquo;re on the list.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-midnight">
          Private arrivals will go to{" "}
          <span className="font-semibold">{email.trim()}</span>.
        </p>
        <p className="mt-4 font-mono text-[0.58rem] uppercase leading-relaxed tracking-[0.13em] text-slate">
          Prototype only — nothing sent or stored.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-midnight/10 bg-white p-5 shadow-[0_1px_2px_rgba(13,14,16,0.04)] sm:p-6"
    >
      <label
        htmlFor="private-garage-email"
        className="font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] text-slate"
      >
        Email address
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="private-garage-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={
            status === "error" ? "private-garage-error" : undefined
          }
          className="h-12 w-full min-w-0 rounded-full border border-midnight/15 bg-chalk px-5 text-[0.95rem] text-midnight placeholder:text-slate transition-colors duration-300 focus:border-midnight focus:outline-none focus-visible:ring-2 focus-visible:ring-midnight focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:flex-1"
        />
        <button
          type="submit"
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-midnight px-6 text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-white transition-colors duration-300 hover:bg-midnight-soft"
        >
          Request access
          <ArrowUpRight
            className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      {status === "error" ? (
        <p
          id="private-garage-error"
          role="alert"
          className="mt-3 text-xs text-danger"
        >
          Enter a valid email address, e.g. you@example.com.
        </p>
      ) : null}

      <p className="mt-4 text-xs leading-relaxed text-slate">
        Prototype form — nothing is stored yet.
      </p>
    </form>
  );
}
