import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/icons";

type Variant =
  | "solid"
  | "outline"
  | "light"
  | "outline-light"
  | "midnight"
  | "outline-dark"
  | "sodium";
type IconName = "arrow" | "whatsapp" | "none";

const variants: Record<Variant, string> = {
  solid:
    "border border-midnight bg-midnight text-chalk hover:border-midnight-soft hover:bg-midnight-soft",
  outline:
    "border border-midnight/25 text-midnight hover:border-midnight hover:bg-midnight hover:text-chalk",
  light:
    "border border-white bg-white text-midnight hover:border-chalk hover:bg-chalk",
  "outline-light":
    "border border-chalk/35 text-chalk hover:border-chalk hover:bg-chalk hover:text-midnight",
  midnight:
    "border border-midnight bg-midnight text-chalk hover:border-midnight hover:bg-transparent hover:text-midnight",
  "outline-dark":
    "border border-midnight/35 text-midnight hover:border-midnight hover:bg-midnight hover:text-chalk",
  sodium:
    "border border-white bg-white text-midnight hover:border-chalk hover:bg-chalk",
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
  icon = "arrow",
  size = "md",
  className,
  external,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName;
  size?: "sm" | "md";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}) {
  const isExternal =
    external ??
    (href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:"));

  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border font-sans text-[0.68rem] font-semibold uppercase leading-none tracking-[0.17em] transition-all duration-300",
    size === "sm" ? "px-4 py-2.5" : "px-6 py-3.5",
    variants[variant],
    className,
  );

  const inner = (
    <>
      {icon === "whatsapp" ? <WhatsAppIcon className="size-3.5 shrink-0" /> : null}
      <span>{children}</span>
      {icon === "arrow" ? (
        <ArrowUpRight
          aria-hidden="true"
          className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
