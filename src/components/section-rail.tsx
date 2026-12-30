import { cn } from "@/lib/utils";

export function SectionRail({
  index,
  label,
  trail,
  tone = "light",
  className,
}: {
  index: string;
  label: string;
  trail?: string;
  tone?: "light" | "dark" | "sodium";
  className?: string;
}) {
  const main = tone === "dark" ? "text-chalk" : "text-midnight";
  const muted =
    tone === "dark" ? "text-mist" : "text-slate";
  const line = tone === "dark" ? "bg-chalk/25" : "bg-midnight/20";

  return (
    <p className={cn("flex items-center gap-3", className)}>
      <span className={cn("font-mono text-[0.62rem] font-medium tracking-[0.14em]", muted)}>
        {index}
      </span>
      <span aria-hidden="true" className={cn("h-px w-6 shrink-0", line)} />
      <span className={cn("eyebrow shrink-0", main)}>{label}</span>
      {trail ? (
        <>
          <span aria-hidden="true" className={cn("hidden h-px flex-1 sm:block", line)} />
          <span
            className={cn(
              "hidden shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.16em] sm:inline",
              muted,
            )}
          >
            {trail}
          </span>
        </>
      ) : null}
    </p>
  );
}
