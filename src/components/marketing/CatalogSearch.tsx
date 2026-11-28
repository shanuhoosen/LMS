"use client";
// OWNER: marketing workstream. Search box for the catalogue; writes ?q= to the URL so results are shareable.
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, Search, X } from "lucide-react";

export function CatalogSearch({ q, track, level }: { q: string; track?: string; level?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [value, setValue] = useState(q);
  const [pending, startTransition] = useTransition();
  const first = useRef(true);

  useEffect(() => setValue(q), [q]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      if (track) p.set("track", track);
      if (level) p.set("level", level);
      if (value.trim()) p.set("q", value.trim());
      const qs = p.toString();
      startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
    }, 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <form role="search" action={pathname} method="get" onSubmit={(e) => e.preventDefault()} className="relative">
      {track && <input type="hidden" name="track" value={track} />}
      {level && <input type="hidden" name="level" value={level} />}
      <label htmlFor="course-search" className="sr-only">Search courses</label>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
      <input
        id="course-search"
        name="q"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search courses, e.g. negotiation or margin"
        className="w-full rounded-xl border border-ink-200 bg-white py-3 pl-10 pr-10 text-sm shadow-sm placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 [&::-webkit-search-cancel-button]:hidden"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2">
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin text-ink-400" aria-hidden />
        ) : value ? (
          <button type="button" onClick={() => setValue("")} className="rounded p-0.5 text-ink-400 hover:text-ink-700">
            <X className="h-4 w-4" aria-hidden /><span className="sr-only">Clear search</span>
          </button>
        ) : null}
      </span>
    </form>
  );
}
