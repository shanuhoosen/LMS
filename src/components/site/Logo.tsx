// OWNER: marketing workstream.
import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** Mark: an ascending bar chart inside a rounded square. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("h-8 w-8", className)}>
      <defs>
        <linearGradient id="aa-logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbab35" />
          <stop offset="1" stopColor="#d96206" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="#141a2b" />
      <rect x="7" y="17" width="4" height="8" rx="1.5" fill="#6f80a5" />
      <rect x="14" y="12" width="4" height="13" rx="1.5" fill="#c9d1e1" />
      <rect x="21" y="7" width="4" height="18" rx="1.5" fill="url(#aa-logo-g)" />
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 rounded-lg", className)} aria-label={`${site.name} home`}>
      <LogoMark />
      <span className={cn("whitespace-nowrap font-display text-lg font-semibold tracking-tight sm:text-xl", dark ? "text-white" : "text-ink-950")}>
        <span className="sm:hidden">{site.shortName}</span>
        <span className="hidden sm:inline">{site.name}</span>
      </span>
    </Link>
  );
}
