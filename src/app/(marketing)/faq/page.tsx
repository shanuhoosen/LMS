// OWNER: marketing workstream. FAQ with categories + FAQPage structured data.
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { ButtonLink, Container } from "@/components/ui";
import { AccordionItem, JsonLd, PageHero } from "@/components/marketing/primitives";
import { getFaqCategories } from "@/components/marketing/faq-data";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: `Answers about ${site.name} courses, certificates, payments (PayFast, card and EFT), refunds, team plans and technical requirements.`,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const cats = getFaqCategories();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: cats.flatMap((c) => c.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero eyebrow="Help centre" title="Frequently asked questions">
        <p>Everything you need to know about courses, certificates, payments and team plans. Still stuck? <Link href="/contact" className="font-semibold text-brand-700 hover:text-brand-800">Contact us</Link>.</p>
      </PageHero>

      <Container className="grid gap-10 py-14 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="FAQ categories" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0">
            {cats.map((c) => (
              <li key={c.id} className="shrink-0">
                <a href={`#${c.id}`} className="block whitespace-nowrap rounded-full border border-ink-200 px-3.5 py-1.5 text-sm font-medium text-ink-700 hover:bg-ink-50 lg:rounded-lg lg:border-0 lg:px-3 lg:py-2">
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 space-y-12">
          {cats.map((c) => (
            <section key={c.id} id={c.id} className="scroll-mt-24" aria-labelledby={`${c.id}-h`}>
              <h2 id={`${c.id}-h`} className="text-2xl font-semibold text-ink-950">{c.title}</h2>
              <div className="mt-4 rounded-3xl border border-ink-100 bg-white px-6 shadow-sm">
                {c.items.map((f) => (
                  <AccordionItem key={f.q} summary={f.q}><p className="leading-relaxed">{f.a}</p></AccordionItem>
                ))}
              </div>
            </section>
          ))}
          <div className="rounded-3xl bg-ink-950 p-8 text-white">
            <h2 className="text-2xl font-semibold">Didn&apos;t find your answer?</h2>
            <p className="mt-2 text-ink-300">Email <a href={`mailto:${site.supportEmail}`} className="font-semibold text-brand-300 hover:text-brand-200">{site.supportEmail}</a> or send us a message.</p>
            <ButtonLink href="/contact" className="mt-6">Contact us</ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}
