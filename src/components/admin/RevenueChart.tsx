import { formatZar } from "@/config/site";

/** Pure CSS bar chart: one bar per day. `data` is ordered oldest → newest. */
export function RevenueChart({ data }: { data: { day: string; label: string; cents: number; orders: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.cents));
  const total = data.reduce((s, d) => s + d.cents, 0);
  return (
    <figure>
      <figcaption className="sr-only">Revenue per day for the last {data.length} days, total {formatZar(total)}.</figcaption>
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between" aria-hidden>
          {[0, 1, 2, 3].map((i) => <div key={i} className="border-t border-dashed border-ink-100" />)}
        </div>
        <ol className="relative flex h-48 items-end gap-[3px]">
          {data.map((d) => (
            <li key={d.day} className="group relative flex h-full flex-1 items-end" title={`${d.label}: ${formatZar(d.cents)} (${d.orders} order${d.orders === 1 ? "" : "s"})`}>
              <span className="sr-only">{d.label}: {formatZar(d.cents)}</span>
              <div
                className={d.cents > 0 ? "w-full rounded-t bg-brand-500 transition group-hover:bg-brand-600" : "w-full rounded-t bg-ink-100"}
                style={{ height: d.cents > 0 ? `${Math.max(3, (d.cents / max) * 100)}%` : "2px" }}
              />
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-ink-500" aria-hidden>
        <span>{data[0]?.label}</span>
        <span>{data[Math.floor(data.length / 2)]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
      <p className="mt-1 text-right text-xs text-ink-500">Peak day {formatZar(max === 1 ? 0 : max)}</p>
    </figure>
  );
}
