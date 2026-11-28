"use client";
// OWNER: marketing workstream. Interactive bits of the site header: account dropdown + mobile menu.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LayoutDashboard, LogOut, Menu, ShieldCheck, UserCog, Users, X } from "lucide-react";
import { buttonClass } from "@/components/ui";
import { cn } from "@/lib/utils";

export type HeaderUser = { name: string; email: string; isAdmin: boolean } | null;
export type NavItem = { href: string; label: string };

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("") || "?";
}

function accountLinks(user: NonNullable<HeaderUser>) {
  return [
    { href: "/dashboard", label: "My learning", icon: LayoutDashboard },
    { href: "/account", label: "Account", icon: UserCog },
    { href: "/team", label: "Team", icon: Users },
    ...(user.isAdmin ? [{ href: "/admin", label: "Admin", icon: ShieldCheck }] : []),
  ];
}

export function AccountMenu({ user }: { user: NonNullable<HeaderUser> }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="account-menu"
        className="flex items-center gap-1.5 rounded-full border border-ink-200 bg-white py-1 pl-1 pr-2 text-sm font-medium text-ink-800 transition hover:bg-ink-50"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-900 text-xs font-semibold text-white">{initials(user.name)}</span>
        <span className="sr-only">Account menu for {user.name}</span>
        <ChevronDown className={cn("h-4 w-4 text-ink-500 transition", open && "rotate-180")} aria-hidden />
      </button>
      {open && (
        <div id="account-menu" role="menu" className="absolute right-0 mt-2 w-60 origin-top-right rounded-xl border border-ink-100 bg-white p-1.5 shadow-xl">
          <div className="border-b border-ink-100 px-3 pb-2.5 pt-2">
            <p className="truncate text-sm font-semibold text-ink-900">{user.name}</p>
            <p className="truncate text-xs text-ink-500">{user.email}</p>
          </div>
          <div className="py-1">
            {accountLinks(user).map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} role="menuitem" className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-50 hover:text-ink-950">
                <Icon className="h-4 w-4 text-ink-400" aria-hidden /> {label}
              </Link>
            ))}
          </div>
          <div className="border-t border-ink-100 pt-1">
            {/* /logout is a plain navigation so it works without JS; it is served by the auth workstream. */}
            <a href="/logout" role="menuitem" className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-50 hover:text-ink-950">
              <LogOut className="h-4 w-4 text-ink-400" aria-hidden /> Log out
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function MobileMenu({ nav, user }: { nav: NavItem[]; user: HeaderUser }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-800 hover:bg-ink-50"
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 z-40 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-100 bg-white">
          <nav aria-label="Mobile" className="px-4 py-4">
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-ink-900 hover:bg-ink-50 aria-[current=page]:bg-ink-50 aria-[current=page]:text-brand-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-ink-100 pt-4">
              {user ? (
                <>
                  <p className="px-3 text-xs font-semibold uppercase tracking-wider text-ink-400">Signed in as {user.name}</p>
                  <ul className="mt-2 space-y-1">
                    {accountLinks(user).map(({ href, label, icon: Icon }) => (
                      <li key={href}>
                        <Link href={href} className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-ink-800 hover:bg-ink-50">
                          <Icon className="h-5 w-5 text-ink-400" aria-hidden /> {label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <a href="/logout" className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-ink-800 hover:bg-ink-50">
                        <LogOut className="h-5 w-5 text-ink-400" aria-hidden /> Log out
                      </a>
                    </li>
                  </ul>
                </>
              ) : (
                <div className="grid gap-3">
                  <Link href="/signup" className={buttonClass("primary", "lg", "w-full")}>Start learning</Link>
                  <Link href="/login" className={buttonClass("secondary", "lg", "w-full")}>Log in</Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
