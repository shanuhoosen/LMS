import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  PAID: "bg-teal-50 text-teal-700 ring-teal-200",
  ACTIVE: "bg-teal-50 text-teal-700 ring-teal-200",
  PENDING: "bg-brand-50 text-brand-700 ring-brand-200",
  INVITED: "bg-brand-50 text-brand-700 ring-brand-200",
  FAILED: "bg-red-50 text-red-700 ring-red-200",
  CANCELLED: "bg-ink-50 text-ink-600 ring-ink-200",
  REMOVED: "bg-ink-50 text-ink-600 ring-ink-200",
  EXPIRED: "bg-ink-50 text-ink-600 ring-ink-200",
  REFUNDED: "bg-purple-50 text-purple-700 ring-purple-200",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const label = status.charAt(0) + status.slice(1).toLowerCase();
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset", tones[status] ?? tones.CANCELLED, className)}>
      {label}
    </span>
  );
}
