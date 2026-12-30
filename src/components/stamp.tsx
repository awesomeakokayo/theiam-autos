import { cn } from "@/lib/utils";

export function Stamp({
  className,
  accent = true,
}: {
  className?: string;
  accent?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <circle cx="80" cy="80" r="77" stroke="currentColor" strokeOpacity="0.55" />
      <circle cx="80" cy="80" r="72" stroke="currentColor" strokeOpacity="0.28" />
      <circle cx="80" cy="80" r="49" stroke="currentColor" strokeOpacity="0.45" />
      <defs>
        <path
          id="stamp-arc"
          d="M 80,80 m -61,0 a 61,61 0 1,1 122,0 a 61,61 0 1,1 -122,0"
        />
      </defs>
      <text
        fill="currentColor"
        fontFamily="var(--font-plex-mono), monospace"
        fontSize="8.3"
        fontWeight="500"
        letterSpacing="1.4"
      >
        <textPath
          href="#stamp-arc"
          startOffset="0%"
          textLength="384"
          lengthAdjust="spacing"
        >
          THE IAM AUTOS · IBADAN · RC 9301384 · CURATED · SOURCED · DELIVERED ·
        </textPath>
      </text>
      <text
        x="80"
        y="93"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-barlow-condensed), sans-serif"
        fontSize="39"
        fontWeight="700"
        letterSpacing="0.5"
      >
        IAM
      </text>
      <path d="M61 100 H99" stroke="currentColor" strokeOpacity="0.35" />
      {accent ? <circle cx="80" cy="112" r="2.6" className="fill-sodium" /> : null}
    </svg>
  );
}

export function PassportMark({
  from,
  to = "NG",
  className,
}: {
  from: string;
  to?: string;
  className?: string;
}) {
  const local = from === to;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.62rem] font-medium uppercase leading-none tracking-[0.16em]",
        className,
      )}
    >
      {local ? (
        from
      ) : (
        <>
          {from}
          <span aria-hidden="true">→</span>
          {to}
        </>
      )}
    </span>
  );
}
