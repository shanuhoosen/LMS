import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Award, BookOpen, CircleCheck, Circle, Clock, ListChecks, Lock, Eye, Sparkles } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getCourse } from "@/lib/catalog";
import { isFreePreviewLesson } from "@/lib/access";
import { getCourseState, nextStep } from "@/lib/learn/progress";
import { pricing, formatZar } from "@/config/site";
import { Badge, ButtonLink, Card, Container, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }>; searchParams: Promise<{ locked?: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const course = getCourse((await params).slug);
  return course ? { title: course.title, robots: { index: false } } : {};
}

export default async function CourseHomePage({ params, searchParams }: Params) {
  const { slug } = await params;
  const { locked } = await searchParams;
  const course = getCourse(slug);
  if (!course) notFound();
  const user = await getCurrentUser();
  const state = await getCourseState(user?.id ?? null, course);
  const step = state.hasAccess ? nextStep(course, state) : null;
  const preview = state.lessons.find((l) => isFreePreviewLesson(l.moduleIndex, l.lessonIndex));
  const totalMinutes = state.lessons.reduce((n, l) => n + l.lesson.minutes, 0);
  const modulesPassed = course.modules.filter((m) => state.quiz[m.id]?.passed).length;
  const final = state.quiz.final;
  const here = `/learn/${course.slug}`;

  return (
    <>
      <div className="border-b border-ink-100 bg-ink-900 text-white">
        <Container className="py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-300">
            <Link href={user ? "/dashboard" : "/courses"} className="hover:text-white">{user ? "Dashboard" : "Courses"}</Link>
            <span aria-hidden className="mx-2">/</span>
            <span className="text-ink-200">{course.trackTitle}</span>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge className="bg-white/10 text-ink-100">{course.level}</Badge>
            {state.lessons.length > 0 && <Badge className="bg-white/10 text-ink-100"><Clock className="mr-1 h-3 w-3" aria-hidden />{totalMinutes < 60 ? `${totalMinutes} min` : `${Math.round(totalMinutes / 6) / 10} h`} · {state.totalLessons} lessons</Badge>}
            {state.certificate && <Badge className="bg-brand-500 text-white"><Award className="mr-1 h-3 w-3" aria-hidden />Certified</Badge>}
          </div>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{course.title}</h1>
          <p className="mt-2 max-w-2xl text-lg text-ink-200">{course.subtitle}</p>
          {state.signedIn && state.hasAccess && state.lessons.length > 0 && (
            <div className="mt-8 max-w-xl">
              <div className="mb-2 flex justify-between text-sm text-ink-200"><span>{state.completedCount} of {state.totalLessons} lessons complete</span><span className="font-semibold text-white">{state.pct}%</span></div>
              <ProgressBar value={state.pct} className="bg-white/10" />
              <div className="mt-6 flex flex-wrap gap-3">
                {step && <ButtonLink href={step.href} size="lg">{state.completedCount === 0 ? "Start course" : "Continue"}: {step.label} <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>}
                {state.certificate && <ButtonLink href={`/certificates/${state.certificate.id}`} size="lg" variant="secondary"><Award className="h-4 w-4" aria-hidden /> View certificate</ButtonLink>}
              </div>
            </div>
          )}
        </Container>
      </div>

      <Container className="grid gap-8 py-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-6">
          {locked && !state.hasAccess && (
            <div role="status" className="flex items-start gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm text-ink-800">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
              <p>That part of the course is for enrolled learners. Unlock the full course below to keep going.</p>
            </div>
          )}

          {course.modules.length === 0 ? (
            <Card className="p-8 text-center sm:p-12">
              <BookOpen className="mx-auto h-10 w-10 text-ink-300" aria-hidden />
              <h2 className="mt-4 text-xl font-semibold text-ink-950">Lessons are on their way</h2>
              <p className="mx-auto mt-2 max-w-md text-ink-600">Our writers are putting the finishing touches on this course. Check back soon, or explore another course in the meantime.</p>
              <ButtonLink href="/courses" variant="secondary" className="mt-6">Browse courses</ButtonLink>
            </Card>
          ) : (
            course.modules.map((m, mi) => {
              const q = state.quiz[m.id];
              const doneInModule = m.lessons.filter((l) => state.completed.has(l.id)).length;
              return (
                <Card key={m.id} className="overflow-hidden">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink-100 p-5 sm:p-6">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Module {mi + 1}</p>
                      <h2 className="mt-1 text-xl font-semibold text-ink-950">{m.title}</h2>
                      <p className="mt-1 text-sm text-ink-600">{m.summary}</p>
                    </div>
                    {state.signedIn && <span className="shrink-0 text-sm font-medium text-ink-500">{doneInModule}/{m.lessons.length} lessons</span>}
                  </div>
                  <ol className="divide-y divide-ink-100">
                    {m.lessons.map((l, li) => {
                      const done = state.completed.has(l.id);
                      const free = isFreePreviewLesson(mi, li);
                      const open = state.hasAccess || free;
                      const body = (
                        <>
                          {done ? <CircleCheck className="h-5 w-5 shrink-0 text-accent-600" aria-label="Completed" />
                            : open ? <Circle className="h-5 w-5 shrink-0 text-ink-300" aria-hidden />
                            : <Lock className="h-5 w-5 shrink-0 text-ink-300" aria-label="Locked" />}
                          <span className={cn("min-w-0 flex-1", open ? "text-ink-900" : "text-ink-400")}>{l.title}</span>
                          {free && !state.hasAccess && <Badge tone="accent"><Eye className="mr-1 h-3 w-3" aria-hidden />Free preview</Badge>}
                          <span className="shrink-0 text-sm text-ink-400">{l.minutes} min</span>
                        </>
                      );
                      return (
                        <li key={l.id}>
                          {open ? <Link href={`/learn/${course.slug}/${l.id}`} className="flex items-center gap-3 px-5 py-3.5 transition hover:bg-ink-50 sm:px-6">{body}</Link>
                            : <div className="flex items-center gap-3 px-5 py-3.5 sm:px-6">{body}</div>}
                        </li>
                      );
                    })}
                    <li>
                      {state.hasAccess ? (
                        <Link href={`/learn/${course.slug}/quiz/${m.id}`} className="flex items-center gap-3 bg-ink-50/50 px-5 py-3.5 transition hover:bg-ink-50 sm:px-6">
                          <ListChecks className={cn("h-5 w-5 shrink-0", q?.passed ? "text-accent-600" : "text-ink-400")} aria-hidden />
                          <span className="flex-1 font-medium text-ink-900">Knowledge check <span className="font-normal text-ink-500">· {m.quiz.length} questions</span></span>
                          {q ? <Badge tone={q.passed ? "accent" : "brand"}>{q.passed ? "Passed" : "Not passed"} · best {q.bestPct}%</Badge> : <span className="text-sm text-ink-400">Not attempted</span>}
                        </Link>
                      ) : (
                        <div className="flex items-center gap-3 bg-ink-50/50 px-5 py-3.5 text-ink-400 sm:px-6"><Lock className="h-5 w-5" aria-label="Locked" /> Knowledge check</div>
                      )}
                    </li>
                  </ol>
                </Card>
              );
            })
          )}
        </div>

        <aside className="space-y-6">
          {!state.hasAccess && (
            <Card className="overflow-hidden border-brand-200 lg:sticky lg:top-6">
              <div className="bg-brand-50 p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-brand-700"><Sparkles className="h-4 w-4" aria-hidden /> Unlock the full course</p>
                <p className="mt-2 text-sm text-ink-700">All lessons, knowledge checks, the final assessment and a verifiable certificate.</p>
              </div>
              <div className="space-y-3 p-5">
                <ButtonLink href={`/checkout?product=course&course=${course.slug}`} className="w-full" size="lg">Buy this course · {formatZar(pricing.course.priceCents)}</ButtonLink>
                <ButtonLink href="/checkout?product=all-access" variant="secondary" className="w-full">All-Access Pass · {formatZar(pricing.allAccess.priceCents)}/yr</ButtonLink>
                <p className="text-center text-xs text-ink-500">Every course, for {pricing.allAccess.accessMonths} months. {pricing.refundDays}-day refund policy.</p>
                {preview && <Link href={`/learn/${course.slug}/${preview.lesson.id}`} className="block pt-1 text-center text-sm font-semibold text-brand-700 hover:underline">Try a free lesson first</Link>}
                {!state.signedIn && <p className="border-t border-ink-100 pt-3 text-center text-sm text-ink-600">Already enrolled? <Link href={`/login?next=${encodeURIComponent(here)}`} className="font-semibold text-brand-700 hover:underline">Log in</Link></p>}
              </div>
            </Card>
          )}

          {course.modules.length > 0 && (
            <Card className="p-5">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-ink-950"><Award className="h-5 w-5 text-brand-500" aria-hidden /> Certificate</h2>
              {state.certificate ? (
                <div className="mt-3 space-y-3">
                  <p className="text-sm text-ink-700">Earned on {state.certificate.issuedAt.toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })} with {state.certificate.scorePct}%.</p>
                  <ButtonLink href={`/certificates/${state.certificate.id}`} variant="secondary" className="w-full">View certificate</ButtonLink>
                </div>
              ) : (
                <>
                  <p className="mt-2 text-sm text-ink-600">To earn your certificate:</p>
                  <ul className="mt-3 space-y-2 text-sm">
                    <Req done={state.allLessonsDone}>Complete all {state.totalLessons} lessons {state.signedIn && <span className="text-ink-400">({state.completedCount}/{state.totalLessons})</span>}</Req>
                    <Req done={!!final?.passed}>Score {course.finalAssessment.passMarkPct}%+ on the final assessment</Req>
                  </ul>
                  <p className="mt-3 text-xs text-ink-500">Knowledge checks are recommended practice ({modulesPassed}/{course.modules.length} passed).</p>
                  {final && <p className="mt-2 text-xs text-ink-500">Final: {final.attempts} attempt{final.attempts === 1 ? "" : "s"}, best {final.bestPct}%.</p>}
                  {state.hasAccess && (
                    state.allLessonsDone
                      ? <ButtonLink href={`/learn/${course.slug}/quiz/final`} className="mt-4 w-full">Take the final assessment</ButtonLink>
                      : <p className="mt-4 rounded-lg bg-ink-50 px-3 py-2 text-xs text-ink-600">The final assessment unlocks when every lesson is complete.</p>
                  )}
                </>
              )}
            </Card>
          )}
        </aside>
      </Container>
    </>
  );
}

function Req({ done, children }: { done: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      {done ? <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-label="Done" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-ink-300" aria-label="Not yet" />}
      <span className={done ? "text-ink-500 line-through decoration-ink-300" : "text-ink-800"}>{children}</span>
    </li>
  );
}
