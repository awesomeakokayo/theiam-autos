import { Check } from "lucide-react";
import type { TrackingStep } from "@/data/process";
import { cn } from "@/lib/utils";

export function TrackingTimeline({ steps }: { steps: TrackingStep[] }) {
  return (
    <ol className="relative">
      {steps.map((step, index) => {
        const done = step.state === "done";
        const current = step.state === "current";
        const upcoming = step.state === "upcoming";

        return (
          <li
            key={step.label}
            aria-current={current ? "step" : undefined}
            className="relative grid grid-cols-[1.5rem_1fr] gap-4 pb-7 last:pb-0 sm:gap-5"
          >
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute left-[0.6875rem] top-6 h-[calc(100%-1.1rem)] w-px bg-chalk/15"
              />
            ) : null}

            <span
              className={cn(
                "relative z-10 mt-0.5 flex size-6 items-center justify-center rounded-full border",
                done && "border-sodium bg-sodium text-midnight",
                current && "border-sodium text-sodium",
                upcoming && "border-chalk/35",
              )}
            >
              {done ? (
                <Check className="size-3.5" strokeWidth={2.75} aria-hidden="true" />
              ) : current ? (
                <span className="size-2 rounded-full bg-sodium" aria-hidden="true" />
              ) : null}
            </span>

            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-5">
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-[0.95rem] font-medium leading-snug",
                    upcoming ? "text-chalk/80" : "text-chalk",
                  )}
                >
                  {step.label}
                </p>
                <p
                  className={cn(
                    "mt-1 text-xs leading-relaxed",
                    upcoming ? "text-chalk/65" : "text-chalk/70",
                  )}
                >
                  {step.note}
                </p>
              </div>
              <span
                className={cn(
                  "shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.15em]",
                  current ? "text-sodium" : "text-chalk/70",
                )}
              >
                {step.date}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
