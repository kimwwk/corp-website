import { cn } from "@/lib/utils";

/*
 * Stat row — the one stat grid on the site: each cell a big display numeral
 * (the card-h3 scale, black weight) in `text-primary` over a mono uppercase
 * label, then an optional `note` (one short sentence: whose result, over
 * what time) in body text, hairlines between cells. Stacked on mobile; from `md` one column per
 * stat (1–4; the row throws at build time past 4). Used by ProofSections (a
 * proof item's stats), the service pages' and Home's "Results" sections.
 *
 * `topRule` (default on) opens the row with its own hairline and top margin;
 * ProofSection turns it off when the before → after delta row sits right
 * above (the delta's `border-y` is the line). The optional `foot` is the mono
 * footnote under the row (an empty `stats` renders the foot alone).
 */
const MAX_STATS = 4;

const columnClasses = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
} as const;

export function StatRow({
  stats,
  foot,
  topRule = true,
  className,
}: {
  stats: { n: string; label: string; note?: string }[];
  foot?: React.ReactNode;
  topRule?: boolean;
  className?: string;
}) {
  if (stats.length > MAX_STATS) {
    throw new Error(`StatRow: at most ${MAX_STATS} stats per row`);
  }
  return (
    <div className={cn(topRule && "mt-7", className)}>
      {stats.length ? (
        <div
          className={cn(
            "grid border-b border-border",
            columnClasses[stats.length as keyof typeof columnClasses],
            topRule && "border-t",
          )}
        >
          {stats.map((s, j) => (
            <div
              key={s.label + j}
              className={cn(
                "py-5 md:pr-6",
                j > 0 && "border-t border-border md:border-t-0 md:border-l md:pl-6",
              )}
            >
              <p className="font-display text-[clamp(1.55rem,3.4vw,2.5rem)] leading-[1.06] font-black tracking-tight text-primary tabular-nums">
                {s.n}
              </p>
              <p className="mt-2 font-mono text-xs font-medium tracking-[0.14em] text-caption uppercase">
                {s.label}
              </p>
              {s.note ? (
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{s.note}</p>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
      {foot ? (
        <p className="mt-4 font-mono text-xs font-medium text-caption">{foot}</p>
      ) : null}
    </div>
  );
}
