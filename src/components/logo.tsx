import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="TheIAM Autos, home"
      className={cn("group inline-flex flex-col leading-none", className)}
    >
      <span className="font-display text-[1.9rem] font-bold leading-[0.82] tracking-[0.015em] sm:text-[2.05rem]">
        The IAM<span className="inline-block -translate-y-[0.06em] opacity-45">.</span>
      </span>
      <span className="mt-1.5 flex items-center gap-2 text-[0.54rem] font-semibold uppercase tracking-[0.34em] opacity-70 transition-opacity group-hover:opacity-100">
        Autos
        <span aria-hidden="true" className="h-px w-4 bg-current opacity-50" />
        Ibadan
      </span>
    </Link>
  );
}
