// OWNER: marketing workstream. B2B landing page + enquiry form.
import type { Metadata } from "next";
import { ArrowRight, BarChart3, Briefcase, Check, FileCheck2, Languages, Receipt, ShieldCheck, Smartphone, UserCog } from "lucide-react";
import { site, pricing, formatZar } from "@/config/site";
import { tracks } from "@/lib/catalog";
import { ButtonLink, Container } from "@/components/ui";
import { TeamEnquiryForm } from "@/components/marketing/LeadForms";
import { TrackBadgeIcon } from "@/components/marketing/TrackIcon";
import { Eyebrow, SectionHeading } from "@/components/marketing/primitives";
import { catalogStats, vatNote } from "@/components/marketing/catalog-helpers";

export const metadata: Metadata = {
  title: "Business acumen training for teams",
  description: `Give your team a shared language of business. All-Access seats from ${formatZar(pricing.team.pricePerSeatCents)} per person, with a manager progress dashboard, certificates and invoicing on request.`,
  alternates: { canonical: "/teams" },
};

export default function TeamsPage() {
  const s = catalogStats();
  const benefits = [
    { icon: Languages, title: "A shared language of business", body: "When everyone understands margin, cash flow, trade-offs and ROI, meetings get shorter and decisions get better. Teams stop talking past each other." },
    { icon: BarChart3, title: "Manager progress dashboard", body: "See who has started, how far each person has progressed and who has earned a certificate, so you can nudge, recognise and report." },
    { icon: FileCheck2, title: "Verifiable certificates", body: "Each course ends with an assessment. Certificates have a public verification link, useful evidence for development plans and skills-development reporting." },
    { icon: UserCog, title: "Simple seat management", body: "Invite people by email, remove leavers and reassign their seat to a colleague, all from one team console." },
    { icon: Receipt, title: "Invoicing on request", body: "Pay online by card or EFT, or ask us for a quote and tax invoice for your procurement process." },
    { icon: Smartphone, title: "Fits around real work", body: "Short, mobile-friendly lessons that use little data. People learn in ten-minute blocks without leaving their desk for a day." },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-brand-500/20 blur-[120px]" />
          <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-[100px]" />
        </div>
        <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Eyebrow dark>For teams, managers and L&amp;D</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-6xl">Build a team that thinks commercially.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200">
              Give every person on your team access to all {s.courses} business-acumen courses, so they understand how the organisation makes money and make decisions that move the numbers.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#enquire" size="lg">Talk to us <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
              <ButtonLink href="/pricing#team-calculator" size="lg" variant="secondary" className="border-white/20 bg-white/5 text-white hover:bg-white/10">Calculate your cost</ButtonLink>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
            <p className="text-sm font-semibold text-brand-300">Team plan</p>
            <p className="mt-2 font-display text-5xl font-semibold">{formatZar(pricing.team.pricePerSeatCents)}</p>
            <p className="mt-1 text-ink-300">per seat · {pricing.team.accessMonths} months of All-Access</p>
            <ul className="mt-6 space-y-3 text-sm text-ink-100">
              {[`Every course in all ${s.tracks} tracks`, "Manager progress dashboard", "Certificates for every learner", `Minimum ${pricing.team.minSeats} seats`, "Quote and invoice on request"].map((f) => (
                <li key={f} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />{f}</li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-ink-400">{vatNote}</p>
          </div>
        </Container>
      </section>

      {/* PROBLEM */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Why it matters" title="Expertise gets people hired. Commercial judgement gets them trusted.">
            <p>
              Your specialists are excellent at what they do. But when they can&apos;t connect their work to revenue, cost and risk, good ideas stall, priorities clash and every decision has to escalate.
            </p>
            <p className="mt-4">Business acumen spreads decision-making capability through the team, so managers spend less time translating and more time leading.</p>
          </SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { who: "For L&D leaders", points: ["A ready-made, structured curriculum", "Assessment-backed completion data", "One provider for a whole skill area"] },
              { who: "For managers", points: ["See progress at a glance", "Agree a common starting path", "Coach using shared frameworks"] },
              { who: "For learners", points: ["Practical, not theoretical", "Learn in short, flexible blocks", "Certificates they can share"] },
              { who: "For finance and procurement", points: ["Transparent per-seat pricing", "Quote and invoice on request", "No automatic renewals"] },
            ].map((c) => (
              <div key={c.who} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
                <p className="font-semibold text-ink-950">{c.who}</p>
                <ul className="mt-3 space-y-2 text-sm text-ink-600">
                  {c.points.map((p) => <li key={p} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden />{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* BENEFITS */}
      <section className="bg-ink-50/70 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="What you get" title="Everything you need to run a programme" align="center" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-3xl border border-ink-100 bg-white p-7 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-950 text-brand-300"><b.icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-5 text-lg font-semibold text-ink-950">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{b.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CURRICULUM */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="The curriculum" title={`${s.courses} courses, ${s.tracks} tracks, one coherent programme`}>
            <p>Start everyone on the foundations, then let people go deeper in the areas that matter for their role.</p>
          </SectionHeading>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((t) => (
              <li key={t.id} className="flex items-start gap-4 rounded-2xl border border-ink-100 p-5">
                <TrackBadgeIcon trackId={t.id} icon={t.icon} size="sm" />
                <div>
                  <p className="font-semibold text-ink-950">{t.title}</p>
                  <p className="mt-1 text-sm text-ink-600">{t.blurb}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="rounded-[2rem] bg-ink-950 px-6 py-12 text-white sm:px-12">
            <h2 className="text-3xl font-semibold">Getting started is simple</h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-4">
              {[
                { t: "Choose seats", d: `Pick a number of seats (from ${pricing.team.minSeats}) and pay online, or request an invoice.` },
                { t: "Invite your team", d: "Add people by email from your team console. They get a link to join." },
                { t: "Learn", d: "Everyone gets All-Access to every course on any device." },
                { t: "Track progress", d: "Follow completions and certificates from your dashboard." },
              ].map((s, i) => (
                <li key={s.t}>
                  <span className="font-display text-4xl text-brand-300">{i + 1}</span>
                  <p className="mt-2 font-semibold">{s.t}</p>
                  <p className="mt-1 text-sm text-ink-300">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ENQUIRY */}
      <section id="enquire" className="scroll-mt-20" aria-labelledby="enquire-heading">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>Talk to us</Eyebrow>
            <h2 id="enquire-heading" className="mt-3 text-3xl font-semibold text-ink-950 sm:text-4xl">Tell us about your team</h2>
            <p className="mt-4 text-lg text-ink-600">Whether you need a quote, an invoice, help choosing a learning path or more than {pricing.team.maxSeats} seats, we&apos;ll get back to you with a clear proposal.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex gap-3 text-ink-700"><Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden /> Quotes and tax invoices for procurement</li>
              <li className="flex gap-3 text-ink-700"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden /> Your details are used only to respond to you</li>
            </ul>
            <p className="mt-8 text-sm text-ink-500">Prefer email? <a href={`mailto:${site.salesEmail}`} className="font-semibold text-brand-700 hover:text-brand-800">{site.salesEmail}</a></p>
          </div>
          <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-xl shadow-ink-900/5 sm:p-8">
            <TeamEnquiryForm />
          </div>
        </Container>
      </section>
    </>
  );
}
