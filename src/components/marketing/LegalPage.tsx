// OWNER: marketing workstream. Layout for legal documents (terms, privacy, refunds).
import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { Container } from "@/components/ui";

export const LEGAL_LAST_UPDATED = "28 November 2026";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({ title, intro, sections, updated = LEGAL_LAST_UPDATED }: { title: string; intro: ReactNode; sections: LegalSection[]; updated?: string }) {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50/60">
        <Container className="py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Legal</p>
          <h1 className="mt-3 text-4xl font-semibold text-ink-950 sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-ink-500">Last updated: {updated}</p>
          <nav aria-label="Legal documents" className="mt-6 flex flex-wrap gap-2 text-sm">
            {[
              { href: "/legal/terms", label: "Terms of use" },
              { href: "/legal/privacy", label: "Privacy policy" },
              { href: "/legal/refunds", label: "Refund policy" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-full border border-ink-200 bg-white px-3.5 py-1.5 font-medium text-ink-700 hover:bg-ink-50">{l.label}</Link>
            ))}
          </nav>
        </Container>
      </section>
      <Container className="grid gap-10 py-12 lg:grid-cols-[15rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">On this page</p>
          <ol className="mt-3 space-y-1.5 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}><a href={`#${s.id}`} className="block text-ink-600 hover:text-ink-950">{i + 1}. {s.title}</a></li>
            ))}
          </ol>
        </nav>
        <article className="prose prose-slate max-w-prose prose-headings:font-display prose-headings:text-ink-950 prose-h2:scroll-mt-24 prose-a:text-brand-700 prose-li:my-1">
          <div className="lead">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id}>
              <h2 id={s.id}>{i + 1}. {s.title}</h2>
              {s.body}
            </section>
          ))}
          <hr />
          <p className="text-sm">
            {site.company.legalName} · {site.company.address} · <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
          </p>
        </article>
      </Container>
    </>
  );
}
