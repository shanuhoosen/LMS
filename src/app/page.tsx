// OWNER: marketing workstream. Home page.
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BarChart3, BookOpen, Briefcase, Check, Compass, FileCheck2, LineChart, MessagesSquare, Puzzle, Users, Wallet } from "lucide-react";
import { site, pricing, formatZar } from "@/config/site";
import { getCourse, listCourses, tracks } from "@/lib/catalog";
import { founderPath, starterPath } from "@/content/catalog";
import { ButtonLink, Container } from "@/components/ui";
import { CourseCard, LevelPill } from "@/components/marketing/CourseCard";
import { HeroVisual } from "@/components/marketing/HeroVisual";
import { PlanCards } from "@/components/marketing/Plans";
import { SampleScenario } from "@/components/marketing/SampleScenario";
import { TrackBadgeIcon } from "@/components/marketing/TrackIcon";
import { AccordionItem, Eyebrow, JsonLd, SectionHeading } from "@/components/marketing/primitives";
import { catalogStats, vatNote } from "@/components/marketing/catalog-helpers";
import { getFaqCategories } from "@/components/marketing/faq-data";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: Practical business skills for professionals and owners` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const stats = catalogStats();
  const all = listCourses();
  const featured = all.filter((c) => c.featured);
  const toCourses = (slugs: string[]) => slugs.map((s) => getCourse(s)).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const path = toCourses(starterPath);
  const pathHours = path.reduce((n, c) => n + c.hours, 0);
  const fPath = toCourses(founderPath);
  const fPathHours = fPath.reduce((n, c) => n + c.hours, 0);
  const faqs = getFaqCategories().flatMap((c) => c.items);
  const faqTeaser = [faqs.find((f) => f.q.startsWith("What exactly")), faqs.find((f) => f.q.startsWith("Do I need")), faqs.find((f) => f.q.startsWith("Do I get a certificate")), faqs.find((f) => f.q.startsWith("How can I pay"))].filter((f): f is NonNullable<typeof f> => Boolean(f));

  const strip = [
    { value: String(stats.courses), label: "scenario-based courses" },
    { value: String(stats.tracks), label: "skill tracks" },
    { value: `${stats.hours}+`, label: "hours of learning" },
    ...(stats.lessons > 0 ? [{ value: String(stats.lessons), label: "bite-sized lessons" }] : []),
    { value: String(stats.certificates), label: "certificates to earn" },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          legalName: site.company.legalName,
          url: site.url,
          email: site.supportEmail,
          description: site.description,
          address: { "@type": "PostalAddress", addressLocality: "Johannesburg", addressCountry: "ZA" },
        }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-brand-500/20 blur-[120px]" />
          <div className="absolute -right-20 bottom-0 h-[28rem] w-[28rem] rounded-full bg-indigo-500/20 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        </div>
        <Container className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-ink-200">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden /> Business skills for professionals and owners
            </p>
            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl">
              Understand the business.{" "}
              <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-brand-500 bg-clip-text text-transparent">Multiply your impact.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200">
              Practical, scenario-based courses that show you how a business really makes money, whether you work in one or run your own, and how to make the decisions, proposals and trade-offs that move it forward.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/courses" size="lg">Browse courses <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
              <ButtonLink href="/teams" size="lg" variant="secondary" className="border-white/20 bg-white/5 text-white hover:bg-white/10">For teams</ButtonLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-300">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-400" aria-hidden /> Free preview lesson in every course</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-400" aria-hidden /> From {formatZar(pricing.course.priceCents)}</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-400" aria-hidden /> {pricing.refundDays}-day money-back guarantee</li>
            </ul>
          </div>
          <HeroVisual />
        </Container>
      </section>

      {/* CREDIBILITY STRIP */}
      <section aria-label="The catalogue at a glance" className="border-b border-ink-100 bg-white">
        <Container>
          <dl className="grid grid-cols-2 divide-ink-100 py-8 sm:grid-cols-3 lg:flex lg:justify-between lg:divide-x [&>*:last-child:nth-child(odd)]:col-span-2 sm:[&>*:last-child:nth-child(odd)]:col-span-1">
            {strip.map((s) => (
              <div key={s.label} className="px-2 py-3 text-center lg:flex-1">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold text-ink-950 sm:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-sm text-ink-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* WHY BUSINESS ACUMEN */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Why business acumen" title={<>Great at your job, but your ideas still stall?</>}>
            <p>
              Most professionals are hired for their expertise, then judged on business outcomes nobody taught them to read. Proposals get parked, budgets get cut and good ideas lose to louder ones, not because the thinking is weak, but because it isn&apos;t framed in the language of revenue, cost, risk and return.
            </p>
            <p className="mt-4">Business acumen closes that gap. It&apos;s the most transferable skill you can build, and it compounds over a whole career.</p>
          </SectionHeading>
          <div className="grid gap-4">
            {[
              { icon: LineChart, problem: "“I don't really follow the finance updates.”", outcome: "Read an income statement, spot what drives margin and ask the questions that matter." },
              { icon: MessagesSquare, problem: "“My proposals don't get approved.”", outcome: "Build a business case in terms of outcomes, cost and value that decision-makers can say yes to." },
              { icon: Compass, problem: "“Everything feels like a priority.”", outcome: "Weigh trade-offs and opportunity cost like an owner, and explain why you chose what you chose." },
              { icon: Users, problem: "“I can't get other teams on board.”", outcome: "Map stakeholders, negotiate on interests and influence without formal authority." },
              { icon: Wallet, problem: "“I run my own business, and the numbers keep me up at night.”", outcome: "Forecast cash, price for profit, keep clean books and stay on top of SARS." },
            ].map((r) => (
              <div key={r.problem} className="flex gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><r.icon className="h-5 w-5" aria-hidden /></span>
                <div>
                  <p className="font-semibold text-ink-900">{r.problem}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600">{r.outcome}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-ink-50/70 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="How it works" title="Learn it. Practise it. Prove it." align="center">
            <p>Every course follows the same simple rhythm, so you build understanding and the confidence to use it on Monday morning.</p>
          </SectionHeading>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: BookOpen, step: "01", title: "Learn", body: "Short, focused lessons explain one idea at a time with plain-language frameworks, worked examples and everyday workplace situations." },
              { icon: Puzzle, step: "02", title: "Practise with real scenarios", body: "Step into realistic workplace dilemmas. Choose what you'd do, then see the commercial consequences and why the best answer works." },
              { icon: Award, step: "03", title: "Prove it with a certificate", body: "Knowledge checks lock in each module. Pass the final assessment to earn a certificate with a public verification link." },
            ].map((s) => (
              <li key={s.step} className="relative rounded-3xl border border-ink-100 bg-white p-7 shadow-sm">
                <span className="font-display text-5xl font-semibold text-ink-100">{s.step}</span>
                <span className="absolute right-7 top-7 flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-brand-300"><s.icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-4 text-xl font-semibold text-ink-950">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* SAMPLE SCENARIO */}
      <section className="relative overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
        <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-brand-500/15 blur-[120px]" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="See it in action" title="Not another slide deck. A decision to make." dark>
              <p>Our courses are built around moments you&apos;ll recognise from work. You commit to a choice, then see what it does to revenue, profit and relationships. That is how judgement is built: by practising it, safely.</p>
            </SectionHeading>
            <ul className="mt-8 space-y-3 text-ink-200">
              {["Realistic dilemmas drawn from everyday business situations", "Feedback on every option, not just the right one", "The numbers behind the decision, explained simply"].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-brand-400" aria-hidden />{t}</li>
              ))}
            </ul>
          </div>
          <SampleScenario />
        </Container>
      </section>

      {/* TRACKS */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow={`${stats.tracks} tracks · ${stats.courses} courses`} title="Everything a commercially sharp professional or owner needs" />
            <Link href="/courses" className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
              View all courses <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((t) => {
              const tc = all.filter((c) => c.track === t.id);
              const hrs = tc.reduce((n, c) => n + c.hours, 0);
              return (
                <Link key={t.id} href={`/courses?track=${t.id}`} className="group flex flex-col rounded-3xl border border-ink-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                  <TrackBadgeIcon trackId={t.id} icon={t.icon} />
                  <h3 className="mt-5 text-xl font-semibold text-ink-950">{t.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{t.blurb}</p>
                  <p className="mt-5 flex items-center justify-between text-sm text-ink-500">
                    <span>{tc.length} courses · {hrs} hours</span>
                    <ArrowRight className="h-4 w-4 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600" aria-hidden />
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <section className="bg-ink-50/70 py-20 sm:py-28">
          <Container>
            <SectionHeading eyebrow="Recommended starting points" title="Featured courses" />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((c) => <CourseCard key={c.slug} course={c} />)}
            </div>
          </Container>
        </section>
      )}

      {/* STARTER PATH */}
      {path.length > 0 && (
        <PathSection
          courses={path}
          eyebrow="Not sure where to begin?"
          title="The starter path"
          intro={<>Six courses, in order, that take you from &ldquo;how does this company make money?&rdquo; to negotiating and pitching with commercial confidence. About {pathHours} hours in total.</>}
        />
      )}

      {/* FOUNDER PATHWAY */}
      {fPath.length > 0 && (
        <PathSection
          courses={fPath}
          eyebrow="Running your own business?"
          title="The Founder Pathway"
          intro={<>Ten courses, in order, that take you from a tested idea to a properly registered business with clean books, healthy cash flow, profitable prices, sorted tax and a plan for funding. About {fPathHours} hours in total.</>}
          tinted
        />
      )}

      {/* TEAMS */}
      <section className="py-4">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink-900 via-ink-950 to-ink-900 px-6 py-14 text-white sm:px-12 lg:py-16">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <Eyebrow dark>For teams and L&amp;D</Eyebrow>
                <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Give your whole team a shared language of business.</h2>
                <p className="mt-4 text-lg text-ink-300">When engineers, marketers and operations leads all understand margin, cash and trade-offs, decisions get faster and proposals get sharper.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/teams" size="lg">Explore team plans</ButtonLink>
                  <ButtonLink href="/pricing#team-calculator" size="lg" variant="secondary" className="border-white/20 bg-white/5 text-white hover:bg-white/10">Price your team</ButtonLink>
                </div>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: BarChart3, title: "Progress dashboard", body: "See who's started, completed and certified." },
                  { icon: Users, title: "Seat management", body: "Invite by email; reassign seats when people move." },
                  { icon: FileCheck2, title: "Verified certificates", body: "Evidence of learning for development reviews." },
                  { icon: Briefcase, title: "Invoicing on request", body: `From ${formatZar(pricing.team.pricePerSeatCents)} per seat, ${pricing.team.minSeats}+ seats.` },
                ].map((f) => (
                  <li key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <f.icon className="h-5 w-5 text-brand-300" aria-hidden />
                    <p className="mt-3 font-semibold">{f.title}</p>
                    <p className="mt-1 text-sm text-ink-300">{f.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* PRICING TEASER */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Simple pricing" title="Pay once. No subscriptions." align="center">
            <p>Buy a single course, unlock everything with All-Access, or equip your whole team.</p>
          </SectionHeading>
          <div className="mt-14"><PlanCards compact /></div>
          <p className="mt-8 text-center text-sm text-ink-500">
            {vatNote} {pricing.refundDays}-day money-back guarantee. <Link href="/pricing" className="font-semibold text-brand-700 hover:text-brand-800">Compare plans in detail</Link>
          </p>
        </Container>
      </section>

      {/* FAQ TEASER */}
      <section className="bg-ink-50/70 py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading eyebrow="Questions" title="Good questions, straight answers">
            <p>Can&apos;t find what you need? <Link href="/contact" className="font-semibold text-brand-700 hover:text-brand-800">Get in touch</Link> or read the <Link href="/faq" className="font-semibold text-brand-700 hover:text-brand-800">full FAQ</Link>.</p>
          </SectionHeading>
          <div className="rounded-3xl border border-ink-100 bg-white px-6 shadow-sm">
            {faqTeaser.map((f) => (
              <AccordionItem key={f.q} summary={f.q}><p className="leading-relaxed">{f.a}</p></AccordionItem>
            ))}
          </div>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_40%)]" />
            <h2 className="relative mx-auto max-w-2xl text-3xl font-semibold leading-tight text-ink-950 sm:text-5xl">Your next promotion is a business conversation. Be ready for it.</h2>
            <p className="relative mx-auto mt-5 max-w-xl text-lg text-ink-900/80">Start with a free preview lesson. No card needed to look around.</p>
            <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/courses" size="lg" className="bg-ink-950 hover:bg-ink-800">Browse courses <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
              <ButtonLink href="/signup" size="lg" variant="secondary" className="border-transparent">Create a free account</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

type PathCourse = NonNullable<ReturnType<typeof getCourse>>;

function PathSection({ courses, eyebrow, title, intro, tinted = false }: { courses: PathCourse[]; eyebrow: string; title: string; intro: React.ReactNode; tinted?: boolean }) {
  return (
    <section className={tinted ? "bg-ink-50/70 py-20 sm:py-28" : "py-20 sm:py-28"}>
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={eyebrow} title={title}>
            <p>{intro}</p>
          </SectionHeading>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/checkout?product=all-access" size="lg">Get All-Access</ButtonLink>
            <ButtonLink href={`/courses/${courses[0]!.slug}`} size="lg" variant="secondary">Start with course 1</ButtonLink>
          </div>
        </div>
        <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[22px] before:top-6 before:w-px before:bg-ink-200">
          {courses.map((c, i) => (
            <li key={c.slug} className="relative">
              <Link href={`/courses/${c.slug}`} className={`group flex items-start gap-5 rounded-2xl p-2 transition ${tinted ? "hover:bg-white" : "hover:bg-ink-50"}`}>
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white bg-ink-950 font-display text-lg font-semibold text-brand-300 shadow ring-1 ring-ink-200">{i + 1}</span>
                <span className="min-w-0 flex-1 pt-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-ink-950 group-hover:text-brand-700">{c.title}</span>
                    <LevelPill level={c.level} />
                  </span>
                  <span className="mt-1 block text-sm text-ink-600">{c.subtitle} · {c.hours} hours</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
