// OWNER: marketing workstream. Site footer with track links, company links, newsletter signup.
import Link from "next/link";
import { site } from "@/config/site";
import { tracks } from "@/lib/catalog";
import { Container } from "@/components/ui";
import { NewsletterForm } from "@/components/marketing/LeadForms";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/teams", label: "For teams" },
      { href: "/pricing", label: "Pricing" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Get help" },
      { href: "/login", label: "Log in" },
      { href: "/dashboard", label: "My learning" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/terms", label: "Terms of use" },
      { href: "/legal/privacy", label: "Privacy policy" },
      { href: "/legal/refunds", label: "Refund policy" },
    ],
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-ink-950 text-ink-300">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-300">{site.tagline}</p>
            <div className="mt-6 max-w-sm">
              <p className="text-sm font-semibold text-white">Practical ideas, in your inbox</p>
              <p className="mb-3 mt-1 text-xs text-ink-400">Short, useful business-acumen insights. Unsubscribe any time.</p>
              <NewsletterForm dark />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <nav aria-labelledby="footer-courses">
              <h2 id="footer-courses" className="font-sans text-sm font-semibold text-white">Courses</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {tracks.map((t) => (
                  <li key={t.id}><Link href={`/courses?track=${t.id}`} className="hover:text-white">{t.title}</Link></li>
                ))}
                <li><Link href="/courses" className="font-medium text-brand-300 hover:text-brand-200">All courses</Link></li>
              </ul>
            </nav>
            {columns.map((col) => (
              <nav key={col.title} aria-labelledby={`footer-${col.title}`}>
                <h2 id={`footer-${col.title}`} className="font-sans text-sm font-semibold text-white">{col.title}</h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-ink-800 pt-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.company.legalName}. All rights reserved. {site.company.address}.</p>
          <p>
            <a href={`mailto:${site.supportEmail}`} className="hover:text-white">{site.supportEmail}</a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
