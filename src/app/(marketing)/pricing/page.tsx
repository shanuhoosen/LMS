// OWNER: marketing workstream. Pricing page.
import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus, ShieldCheck } from "lucide-react";
import { site, pricing, formatZar } from "@/config/site";
import { ButtonLink, Container } from "@/components/ui";
import { PlanCards } from "@/components/marketing/Plans";
import { TeamCalculator } from "@/components/marketing/TeamCalculator";
import { AccordionItem, Eyebrow, JsonLd, SectionHeading } from "@/components/marketing/primitives";
import { allAccessSaving, catalogStats, vatNote } from "@/components/marketing/catalog-helpers";
import { getFaqCategories } from "@/components/marketing/faq-data";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Buy a single course for ${formatZar(pricing.course.priceCents)}, every course with the All-Access Pass for ${formatZar(pricing.allAccess.priceCents)}, or team seats from ${formatZar(pricing.team.pricePerSeatCents)}. No subscriptions.`,
  alternates: { canonical: "/pricing" },
};

type Cell = string | boolean;

export default function PricingPage() {
  const s = catalogStats();
  const saving = allAccessSaving();
  const lifetime = pricing.course.accessMonths ? `${pricing.course.accessMonths} months` : "Lifetime";
  const rows: { label: string; cells: [Cell, Cell, Cell] }[] = [
    { label: "Price", cells: [formatZar(pricing.course.priceCents), formatZar(pricing.allAccess.priceCents), `${formatZar(pricing.team.pricePerSeatCents)} / seat`] },
    { label: "Courses included", cells: ["1 of your choice", `All ${s.courses}`, `All ${s.courses}, per seat`] },
    { label: "Access period", cells: [lifetime, `${pricing.allAccess.accessMonths} months`, `${pricing.team.accessMonths} months`] },
    { label: "Lessons, scenarios and knowledge checks", cells: [true, true, true] },
    { label: "Final assessments and certificates", cells: ["For your course", "Every course", "Every course"] },
    { label: "Free preview lesson of every course", cells: [true, true, true] },
    { label: "Learn on any device", cells: [true, true, true] },
    { label: "Manager progress dashboard", cells: [false, false, true] },
    { label: "Invite, remove and reassign seats", cells: [false, false, true] },
    { label: "Quote and invoice (EFT)", cells: [false, false, "On request"] },
    { label: "Automatic renewal", cells: ["None", "None", "None"] },
  ];
  const faqs = getFaqCategories().filter((c) => c.id === "payments" || c.id === "refunds").flatMap((c) => c.items);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <section className="relative overflow-hidden bg-gradient-to-b from-ink-50 to-white">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl" />
        <Container className="relative py-14 text-center sm:py-20">
          <Eyebrow>Pricing</Eyebrow>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink-950 sm:text-6xl">Simple pricing for skills that last a career.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-600">
            No subscriptions and no surprises. Start with one course, unlock all {s.courses} with All-Access, or equip your whole team.
          </p>
        </Container>
      </section>

      <Container className="pt-4">
        <PlanCards />
        <p className="mt-10 text-center text-sm text-ink-500">
          {vatNote} Secure payment by card or EFT via PayFast.
          {saving.saving > 0 && <> All-Access costs the same as {saving.breakEven} single courses.</>}
        </p>
      </Container>

      {/* TEAM CALCULATOR */}
      <section id="team-calculator" className="scroll-mt-24 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Teams" title="Work out your team's cost" align="center">
            <p>{formatZar(pricing.team.pricePerSeatCents)} per seat for {pricing.team.accessMonths} months of All-Access, with a manager dashboard included.</p>
          </SectionHeading>
          <div className="mx-auto mt-12 max-w-4xl">
            <TeamCalculator
              pricePerSeatCents={pricing.team.pricePerSeatCents}
              minSeats={pricing.team.minSeats}
              maxSeats={pricing.team.maxSeats}
              accessMonths={pricing.team.accessMonths}
              individualAllAccessCents={pricing.allAccess.priceCents}
            />
          </div>
        </Container>
      </section>

      {/* COMPARISON */}
      <section className="bg-ink-50/70 py-20 sm:py-28" aria-labelledby="compare">
        <Container>
          <SectionHeading id="compare" eyebrow="Compare" title="What's in each plan" align="center" />
          <div className="relative mt-12 overflow-x-auto rounded-3xl border border-ink-100 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Feature comparison of plans</caption>
              <thead>
                <tr className="border-b border-ink-100">
                  <th scope="col" className="w-2/5 px-5 py-5 font-semibold text-ink-500">Feature</th>
                  <th scope="col" className="px-5 py-5 font-display text-base font-semibold text-ink-950">{pricing.course.label}</th>
                  <th scope="col" className="bg-brand-50/60 px-5 py-5 font-display text-base font-semibold text-ink-950">{pricing.allAccess.label}</th>
                  <th scope="col" className="px-5 py-5 font-display text-base font-semibold text-ink-950">{pricing.team.label}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-b border-ink-100 last:border-b-0">
                    <th scope="row" className="px-5 py-4 font-medium text-ink-800">{r.label}</th>
                    {r.cells.map((c, i) => (
                      <td key={i} className={i === 1 ? "bg-brand-50/60 px-5 py-4 text-ink-700" : "px-5 py-4 text-ink-700"}>
                        {c === true ? <><Check className="h-5 w-5 text-accent-600" aria-hidden /><span className="sr-only">Included</span></> : c === false ? <><Minus className="h-5 w-5 text-ink-300" aria-hidden /><span className="sr-only">Not included</span></> : c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* GUARANTEE */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-3xl border border-teal-200 bg-teal-50/60 p-8 text-center sm:flex-row sm:p-10 sm:text-left">
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-accent-600 shadow-sm ring-1 ring-teal-200">
              <ShieldCheck className="h-10 w-10" aria-hidden />
            </span>
            <div>
              <h2 className="text-2xl font-semibold text-ink-950">{pricing.refundDays}-day money-back guarantee</h2>
              <p className="mt-2 text-ink-700">
                If a course isn&apos;t right for you, email us within {pricing.refundDays} days of purchase. Provided you&apos;ve completed less than 25% of the course, we&apos;ll refund you in full, no awkward questions. <Link href="/legal/refunds" className="font-semibold text-brand-700 underline-offset-2 hover:underline">Read the refund policy</Link>.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="pb-4" aria-labelledby="pricing-faq">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="pricing-faq" eyebrow="Pricing FAQ" title="Payments and refunds">
            <p>Something else on your mind? See the <Link href="/faq" className="font-semibold text-brand-700 hover:text-brand-800">full FAQ</Link> or email <a href={`mailto:${site.supportEmail}`} className="font-semibold text-brand-700 hover:text-brand-800">{site.supportEmail}</a>.</p>
          </SectionHeading>
          <div className="rounded-3xl border border-ink-100 bg-white px-6 shadow-sm">
            {faqs.map((f) => (
              <AccordionItem key={f.q} summary={f.q}><p className="leading-relaxed">{f.a}</p></AccordionItem>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-20">
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-ink-950 p-8 text-center text-white sm:flex-row sm:p-10 sm:text-left">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">Not sure yet? Try a lesson first.</h2>
              <p className="mt-2 text-ink-300">Every course has a free preview lesson. No card required.</p>
            </div>
            <ButtonLink href="/courses" size="lg" className="shrink-0">Browse courses</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
