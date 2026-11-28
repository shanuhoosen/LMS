import Link from "next/link";
import { buttonClass } from "@/components/ui";

/** Prev/next pagination that preserves the other query params. */
export function Pagination({ basePath, params, page, pageSize, total }: { basePath: string; params: Record<string, string | undefined>; page: number; pageSize: number; total: number }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const href = (p: number) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) q.set(k, v);
    if (p > 1) q.set("page", String(p)); else q.delete("page");
    const s = q.toString();
    return s ? `${basePath}?${s}` : basePath;
  };
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);
  return (
    <nav aria-label="Pagination" className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-600">
      <p>Showing {from}–{to} of {total}</p>
      <div className="flex gap-2">
        {page > 1 ? <Link className={buttonClass("secondary", "sm")} href={href(page - 1)}>Previous</Link> : <span className={buttonClass("secondary", "sm", "pointer-events-none opacity-50")}>Previous</span>}
        <span className="self-center px-1">Page {page} of {pages}</span>
        {page < pages ? <Link className={buttonClass("secondary", "sm")} href={href(page + 1)}>Next</Link> : <span className={buttonClass("secondary", "sm", "pointer-events-none opacity-50")}>Next</span>}
      </div>
    </nav>
  );
}

export function parsePage(v: string | undefined): number {
  const n = Number.parseInt(v ?? "1", 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}
