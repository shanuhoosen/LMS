"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/account", label: "Account", icon: UserRound },
];

export function AppNav() {
  const path = usePathname();
  return (
    <nav aria-label="Learner" className="flex gap-1">
      {items.map(({ href, label, icon: Icon }) => {
        const active = path === href || path.startsWith(`${href}/`);
        return (
          <Link
            key={href} href={href} aria-current={active ? "page" : undefined}
            className={cn("inline-flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition", active ? "border-brand-500 text-ink-950" : "border-transparent text-ink-500 hover:text-ink-900")}
          >
            <Icon className="h-4 w-4" aria-hidden /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
