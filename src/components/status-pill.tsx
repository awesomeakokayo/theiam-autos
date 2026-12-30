import { statusLabel, type Car } from "@/data/cars";
import { cn } from "@/lib/utils";

export function StatusPill({
  car,
  tone = "overlay",
  className,
}: {
  car: Car;
  tone?: "overlay" | "plain" | "dark";
  className?: string;
}) {
  const inStock = car.fulfillment === "in_stock";
  const label =
    tone === "overlay" && !inStock ? "Sourced from China" : statusLabel(car);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1.5 font-mono text-[0.58rem] font-medium uppercase leading-none tracking-[0.12em]",
        tone === "overlay" &&
          (inStock
            ? "bg-white text-midnight"
            : "border border-white/25 bg-midnight/65 text-white backdrop-blur-sm"),
        tone === "plain" &&
          "border border-midnight/20 bg-white text-midnight",
        tone === "dark" &&
          "border border-chalk/20 bg-transparent text-chalk",
        className,
      )}
    >
      {/* Filled dot = in stock. Ring dot = sourced to order. Never colour alone. */}
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          inStock
            ? tone === "dark"
              ? "bg-chalk"
              : "bg-midnight"
            : tone === "overlay"
              ? "border border-white/85"
              : tone === "dark"
                ? "border border-chalk/80"
                : "border border-midnight",
        )}
      />
      {label}
    </span>
  );
}
