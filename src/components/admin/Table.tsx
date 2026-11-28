import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Horizontally scrollable table wrapper for narrow screens. */
export function TableWrap({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-x-auto rounded-xl border border-ink-100 bg-white", className)}>
      <table className="min-w-full divide-y divide-ink-100 text-sm">{children}</table>
    </div>
  );
}

export function Th({ className, ...props }: ComponentProps<"th">) {
  return <th scope="col" className={cn("whitespace-nowrap bg-ink-50/70 px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-ink-500", className)} {...props} />;
}

export function Td({ className, ...props }: ComponentProps<"td">) {
  return <td className={cn("whitespace-nowrap px-4 py-3 align-middle text-ink-800", className)} {...props} />;
}

export function EmptyRow({ colSpan, children }: { colSpan: number; children: ReactNode }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-10 text-center text-sm text-ink-500">{children}</td>
    </tr>
  );
}
