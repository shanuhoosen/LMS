// OWNER: marketing workstream. Sticky, user-aware site header.
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { Container, ButtonLink } from "@/components/ui";
import { Logo } from "./Logo";
import { AccountMenu, MobileMenu, type HeaderUser, type NavItem } from "./HeaderMenus";

const nav: NavItem[] = [
  { href: "/courses", label: "Courses" },
  { href: "/teams", label: "For Teams" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export async function SiteHeader() {
  const current = await getCurrentUser();
  const user: HeaderUser = current ? { name: current.name, email: current.email, isAdmin: current.role === "ADMIN" } : null;
  return (
    <header className="sticky top-0 z-50 border-b border-ink-100/80 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:shadow">
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm font-medium text-ink-700">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded-lg px-3 py-2 transition hover:bg-ink-50 hover:text-ink-950">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <ButtonLink href="/dashboard" size="sm" className="hidden sm:inline-flex">My learning</ButtonLink>
              <div className="hidden lg:block"><AccountMenu user={user} /></div>
            </>
          ) : (
            <>
              <ButtonLink href="/login" size="sm" variant="ghost" className="hidden sm:inline-flex">Log in</ButtonLink>
              <ButtonLink href="/signup" size="sm" className="whitespace-nowrap">Start learning</ButtonLink>
            </>
          )}
          <MobileMenu nav={nav} user={user} />
        </div>
      </Container>
    </header>
  );
}
