// OWNER: marketing workstream. Minimal placeholder; replace with full responsive header.
import Link from "next/link";
import { site } from "@/config/site";
import { getCurrentUser } from "@/lib/auth";
import { Container, ButtonLink } from "@/components/ui";

export async function SiteHeader() {
  const user = await getCurrentUser();
  return (
    <header className="border-b border-ink-100 bg-white">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl font-bold">{site.name}</Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/courses">Courses</Link>
          <Link href="/pricing">Pricing</Link>
          {user ? <ButtonLink href="/dashboard" size="sm">My learning</ButtonLink> : <ButtonLink href="/login" size="sm" variant="secondary">Log in</ButtonLink>}
        </nav>
      </Container>
    </header>
  );
}
