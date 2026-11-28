// OWNER: marketing workstream. Course detail / sales page.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight, Award, BookOpen, ChevronRight, CircleCheck, CirclePlay, Clock, FileCheck2, Infinity as InfinityIcon, Layers, ListChecks, Lock, Puzzle, ShieldCheck, Smartphone, Target,
} from "lucide-react";
import { site, pricing, formatZar } from "@/config/site";
import { getCourse, getTrack, listCourses } from "@/lib/catalog";
import { getCurrentUser } from "@/lib/auth";
import { hasCourseAccess, isFreePreviewLesson } from "@/lib/access";
import { ButtonLink, Container } from "@/components/ui";
import { CourseCard, LevelPill } from "@/components/marketing/CourseCard";
import { TrackBadgeIcon, themeFor } from "@/components/marketing/TrackIcon";
import { AccordionItem, JsonLd, Markdown, SectionHeading } from "@/components/marketing/primitives";
import { allAccessSaving } from "@/components/marketing/catalog-helpers";
import { cn } from "@/lib/utils";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course not found" };
  const description = `${course.subtitle}. A ${course.hours}-hour ${course.level.toLowerCase()} course in ${course.trackTitle}, with workplace scenarios, knowledge checks and a certificate.`;
  return {
    title: course.title,
    description,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: { title: `${course.title} | ${site.name}`, description, type: "website", url: `/courses/${course.slug}` },
  };
}

function formatMinutes(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

export default async function CoursePage({ params }: { params: Params }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const user = await getCurrentUser();
  const owned = user ? await hasCourseAccess(user.id, course.slug) : false;
  const track = getTrack(course.track);
  const theme = themeFor(course.track);
  const saving = allAccessSaving();

  const lessons = course.modules.flatMap((m) => m.lessons);
  const totalMinutes = lessons.reduce((n, l) => n + l.minutes, 0);
  const scenarioCount = lessons.reduce((n, l) => n + l.blocks.filter((b) => b.type === "scenario").length, 0);
  const quizQuestions = course.modules.reduce((n, m) => n + m.quiz.length, 0);
  const finalQuestions = course.finalAssessment.questions.length;
  const firstModule = course.modules[0];
  const previewLesson = firstModule?.lessons.find((_, li) => isFreePreviewLesson(0, li));
  const related = listCourses().filter((c) => c.track === course.track && c.slug !== course.slug).slice(0, 3);
  const buyHref = `/checkout?product=course&course=${course.slug}`;
  const accessCopy = pricing.course.accessMonths ? `${pricing.course.accessMonths} months of access` : "Lifetime access";

  const included = [
    { icon: Clock, text: `About ${course.hours} hours of learning${totalMinutes > 0 ? ` (${formatMinutes(totalMinutes)} of lessons)` : ""}` },
    ...(course.lessonCount > 0 ? [{ icon: Layers, text: `${course.lessonCount} bite-sized lessons in ${course.modules.length} modules` }] : []),
    { icon: Puzzle, text: scenarioCount > 0 ? `${scenarioCount} interactive workplace scenarios` : "Interactive workplace scenarios with feedback" },
    { icon: ListChecks, text: course.modules.length > 0 ? `${course.modules.length} module knowledge checks${quizQuestions ? ` (${quizQuestions} questions)` : ""}` : "Knowledge checks after every module" },
    { icon: FileCheck2, text: finalQuestions > 0 ? `Final assessment (${finalQuestions} questions, pass mark ${course.finalAssessment.passMarkPct}%)` : `Final assessment (pass mark ${course.finalAssessment.passMarkPct}%)` },
    { icon: Award, text: "Verifiable certificate of completion" },
    { icon: InfinityIcon, text: accessCopy },
    { icon: Smartphone, text: "Learn on phone, tablet or laptop" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.subtitle,
    url: `${site.url}/courses/${course.slug}`,
    educationalLevel: course.level,
    inLanguage: "en-ZA",
    about: course.trackTitle,
    ...(course.outcomes.length ? { teaches: course.outcomes } : {}),
    provider: { "@type": "Organization", name: site.name, url: site.url },
    offers: {
      "@type": "Offer",
      category: "Paid",
      price: (pricing.course.priceCents / 100).toFixed(2),
      priceCurrency: site.currency,
      url: `${site.url}/courses/${course.slug}`,
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `PT${course.hours}H` },
  };

  return (
    <div>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <div aria-hidden className={cn("pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-gradient-to-br opacity-30 blur-[100px]", theme.gradient)} />
        <Container className="py-12 sm:py-16 lg:pb-20">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-ink-300">
            <Link href="/courses" className="hover:text-white">Courses</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <Link href={`/courses?track=${course.track}`} className="hover:text-white">{course.trackTitle}</Link>
          </nav>
          <div className="mt-6 max-w-3xl lg:max-w-[calc(100%-26rem)]">
            <div className="flex flex-wrap items-center gap-3">
              <TrackBadgeIcon trackId={course.track} icon={track?.icon ?? ""} size="sm" />
              <span className="text-sm font-semibold text-ink-200">{course.trackTitle}</span>
              <LevelPill level={course.level} className="ring-white/20" />
            </div>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] sm:text-5xl">{course.title}</h1>
            <p className="mt-4 text-xl leading-relaxed text-ink-200">{course.subtitle}</p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-200">
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-300" aria-hidden /> {course.hours} hours</li>
              {course.lessonCount > 0 && <li className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-brand-300" aria-hidden /> {course.lessonCount} lessons</li>}
              {course.modules.length > 0 && <li className="flex items-center gap-2"><Layers className="h-4 w-4 text-brand-300" aria-hidden /> {course.modules.length} modules</li>}
              <li className="flex items-center gap-2"><Award className="h-4 w-4 text-brand-300" aria-hidden /> Certificate</li>
            </ul>
          </div>
        </Container>
      </section>

      <Container className="grid gap-10 py-10 lg:grid-cols-[1fr_24rem] lg:gap-12 lg:py-0">
        {/* PURCHASE CARD (sidebar on desktop, inline on mobile) */}
        <aside className="lg:col-start-2 lg:row-start-1" aria-label="Purchase options">
          <div className="lg:sticky lg:top-24 lg:-mt-48">
            <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-xl shadow-ink-900/10">
              <div className={cn("h-1.5 bg-gradient-to-r", theme.gradient)} aria-hidden />
              <div className="p-6">
                {owned ? (
                  <>
                    <p className="flex items-center gap-2 font-semibold text-teal-700"><CircleCheck className="h-5 w-5" aria-hidden /> You have access to this course</p>
                    <p className="mt-2 text-sm text-ink-600">Pick up where you left off. Your progress is saved automatically.</p>
                    <ButtonLink href={`/learn/${course.slug}`} size="lg" className="mt-5 w-full">Continue learning <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
                  </>
                ) : (
                  <>
                    <p className="text-sm font-medium text-ink-500">{pricing.course.label}</p>
                    <p className="mt-1 font-display text-4xl font-semibold text-ink-950">{formatZar(pricing.course.priceCents)}</p>
                    <p className="mt-1 text-sm text-ink-500">Once-off payment · {accessCopy.toLowerCase()}</p>
                    <ButtonLink href={buyHref} size="lg" className="mt-5 w-full">Buy this course</ButtonLink>
                    {previewLesson && (
                      <ButtonLink href={`/learn/${course.slug}/${previewLesson.id}`} size="lg" variant="secondary" className="mt-3 w-full">
                        <CirclePlay className="h-4 w-4" aria-hidden /> Try the free lesson
                      </ButtonLink>
                    )}
                    <div className="mt-6 rounded-2xl bg-ink-950 p-5 text-white">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-300">Best value</p>
                      <p className="mt-1.5 font-semibold">Get all {saving.count} courses with {pricing.allAccess.label}</p>
                      <p className="mt-1 text-sm text-ink-300">
                        {formatZar(pricing.allAccess.priceCents)} for {pricing.allAccess.accessMonths} months{saving.saving > 0 && <>, saving {formatZar(saving.saving)} vs buying every course</>}.
                      </p>
                      <Link href="/checkout?product=all-access" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-brand-200">
                        Get All-Access <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </>
                )}
                <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-500">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-accent-600" aria-hidden />
                  <span>{pricing.refundDays}-day money-back guarantee if you&apos;ve completed less than 25% of the course. <Link href="/legal/refunds" className="underline hover:text-ink-800">Refund policy</Link></span>
                </p>
              </div>
            </div>
            {!owned && (
              <p className="mt-4 text-center text-sm text-ink-500">
                Buying for a team? <Link href="/teams" className="font-semibold text-brand-700 hover:text-brand-800">See team plans</Link>
              </p>
            )}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="min-w-0 space-y-14 lg:col-start-1 lg:row-start-1 lg:py-14">
          <section aria-labelledby="about-course">
            <h2 id="about-course" className="text-2xl font-semibold text-ink-950 sm:text-3xl">About this course</h2>
            <Markdown className="mt-4 prose-lg">{course.description}</Markdown>
          </section>

          {course.outcomes.length > 0 && (
            <section aria-labelledby="outcomes" className="rounded-3xl border border-ink-100 bg-ink-50/60 p-6 sm:p-8">
              <h2 id="outcomes" className="text-2xl font-semibold text-ink-950">What you&apos;ll learn</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-ink-700">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {course.audience.length > 0 && (
            <section aria-labelledby="audience">
              <h2 id="audience" className="text-2xl font-semibold text-ink-950">Who it&apos;s for</h2>
              <ul className="mt-5 grid gap-3">
                {course.audience.map((a) => (
                  <li key={a} className="flex gap-3 rounded-2xl border border-ink-100 bg-white p-4 text-ink-700 shadow-sm">
                    <Target className={cn("mt-0.5 h-5 w-5 shrink-0", theme.text)} aria-hidden />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {course.modules.length > 0 && (
            <section aria-labelledby="curriculum">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 id="curriculum" className="text-2xl font-semibold text-ink-950">Curriculum</h2>
                <p className="text-sm text-ink-500">
                  {course.modules.length} modules · {course.lessonCount} lessons{totalMinutes > 0 && ` · ${formatMinutes(totalMinutes)}`}
                </p>
              </div>
              <div className="mt-5 rounded-3xl border border-ink-100 bg-white px-5 shadow-sm sm:px-6">
                {course.modules.map((m, mi) => {
                  const mins = m.lessons.reduce((n, l) => n + l.minutes, 0);
                  return (
                    <AccordionItem
                      key={m.id}
                      defaultOpen={mi === 0}
                      summary={
                        <span className="flex items-start gap-4">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-950 font-display text-sm text-brand-300">{mi + 1}</span>
                          <span className="min-w-0">
                            <span className="block text-ink-950">{m.title}</span>
                            <span className="mt-0.5 block text-xs font-normal text-ink-500">{m.lessons.length} lessons · {formatMinutes(mins)}</span>
                          </span>
                        </span>
                      }
                    >
                      <p className="mb-3 pl-12 text-sm">{m.summary}</p>
                      <ul className="space-y-1 sm:pl-12">
                        {m.lessons.map((l, li) => {
                          const free = isFreePreviewLesson(mi, li);
                          return (
                            <li key={l.id}>
                              {free ? (
                                <Link href={`/learn/${course.slug}/${l.id}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-800 transition hover:bg-brand-50">
                                  <CirclePlay className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                                  <span className="min-w-0 flex-1">{l.title}</span>
                                  <span className="shrink-0 rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-800">Free preview</span>
                                  <span className="shrink-0 text-xs text-ink-500">{l.minutes} min</span>
                                </Link>
                              ) : (
                                <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-700">
                                  {owned ? <BookOpen className="h-4 w-4 shrink-0 text-ink-400" aria-hidden /> : <Lock className="h-4 w-4 shrink-0 text-ink-300" aria-label="Locked" />}
                                  <span className="min-w-0 flex-1">{l.title}</span>
                                  <span className="shrink-0 text-xs text-ink-500">{l.minutes} min</span>
                                </div>
                              )}
                            </li>
                          );
                        })}
                        {m.quiz.length > 0 && (
                          <li className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-700">
                            <ListChecks className="h-4 w-4 shrink-0 text-accent-600" aria-hidden />
                            <span className="min-w-0 flex-1">Knowledge check</span>
                            <span className="shrink-0 text-xs text-ink-500">{m.quiz.length} questions</span>
                          </li>
                        )}
                      </ul>
                    </AccordionItem>
                  );
                })}
                <div className="flex items-center gap-4 border-t border-ink-100 py-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-500 text-white"><Award className="h-4 w-4" aria-hidden /></span>
                  <span>
                    <span className="block font-semibold text-ink-950">Final assessment and certificate</span>
                    <span className="block text-xs text-ink-500">{finalQuestions > 0 ? `${finalQuestions} questions · ` : ""}pass mark {course.finalAssessment.passMarkPct}%</span>
                  </span>
                </div>
              </div>
            </section>
          )}

          <section aria-labelledby="included">
            <h2 id="included" className="text-2xl font-semibold text-ink-950">What&apos;s included</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {included.map((i) => (
                <li key={i.text} className="flex items-center gap-3 text-ink-700">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><i.icon className="h-4 w-4" aria-hidden /></span>
                  <span className="text-sm">{i.text}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="method" className="rounded-3xl bg-ink-950 p-6 text-white sm:p-8">
            <h2 id="method" className="text-2xl font-semibold">How you&apos;ll learn</h2>
            <ol className="mt-5 grid gap-5 sm:grid-cols-3">
              {[
                { t: "Learn", d: "Short lessons explain one idea at a time, with frameworks and examples." },
                { t: "Practise", d: "Make the call in realistic scenarios and see the consequences." },
                { t: "Prove it", d: "Pass the final assessment to earn your certificate." },
              ].map((s, i) => (
                <li key={s.t}>
                  <span className="font-display text-3xl text-brand-300">0{i + 1}</span>
                  <p className="mt-1 font-semibold">{s.t}</p>
                  <p className="mt-1 text-sm text-ink-300">{s.d}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-ink-100 bg-ink-50/60 py-16 sm:py-20">
          <Container>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading eyebrow={course.trackTitle} title="More in this track" />
              <Link href={`/courses?track=${course.track}`} className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
                View the track <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => <CourseCard key={c.slug} course={c} showTrack={false} />)}
            </div>
          </Container>
        </section>
      )}

      {/* Mobile sticky purchase bar */}
      <div className="sticky bottom-0 z-30 border-t border-ink-100 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        {owned ? (
          <ButtonLink href={`/learn/${course.slug}`} className="w-full">Continue learning</ButtonLink>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-xl font-semibold leading-none text-ink-950">{formatZar(pricing.course.priceCents)}</p>
              <p className="mt-1 text-xs text-ink-500">or all courses for {formatZar(pricing.allAccess.priceCents)}</p>
            </div>
            <ButtonLink href={buyHref}>Buy course</ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}
