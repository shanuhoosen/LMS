import { CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/** Banner for ?notice= / ?error= messages set by server actions after a redirect. */
export function Flash({ notice, error, className }: { notice?: string | null; error?: string | null; className?: string }) {
  if (!notice && !error) return null;
  const isError = !!error;
  const Icon = isError ? AlertCircle : CheckCircle2;
  return (
    <div
      role={isError ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2 rounded-lg px-4 py-3 text-sm",
        isError ? "bg-red-50 text-red-800 ring-1 ring-red-200" : "bg-teal-50 text-teal-800 ring-1 ring-teal-200",
        className,
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>{error ?? notice}</span>
    </div>
  );
}
