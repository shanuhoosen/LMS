import { site } from "@/config/site";

const TZ = "Africa/Johannesburg";

export function formatDate(d: Date | null | undefined): string {
  if (!d) return "—";
  return new Intl.DateTimeFormat(site.locale, { day: "numeric", month: "short", year: "numeric", timeZone: TZ }).format(d);
}

export function formatDateTime(d: Date | null | undefined): string {
  if (!d) return "—";
  return new Intl.DateTimeFormat(site.locale, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: TZ }).format(d);
}

/** YYYY-MM-DD in South African time, for grouping by day. */
export function dayKey(d: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: TZ }).format(d);
  return parts; // en-CA formats as YYYY-MM-DD
}

/** Rand with cents, for receipts and payment provider amounts shown to users. */
export function formatZarExact(cents: number): string {
  return new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cents / 100);
}

export function daysAgo(n: number): Date {
  return new Date(Date.now() - n * 86400_000);
}
