import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Award, Circle, CircleCheck, Lock, ListChecks } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getCourse } from "@/lib/catalog";
import { getCourseState } from "@/lib/learn/progress";
import { getQuiz, toPublicQuestions } from "@/lib/learn/quiz";
import { Badge, ButtonLink, Card, Container } from "@/components/ui";
import { CourseOutline } from "@/components/learn/CourseOutline";
import { Markdown } from "@/components/learn/Markdown";
import { QuizForm } from "@/components/learn/QuizForm";

type Params = { params: Promise<{ slug: string; quizId: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, quizId } = await params;
  const course = getCourse(slug);
  const quiz = course ? getQuiz(course, quizId) : null;
  return quiz && course ? { title: `${quiz.title} · ${course.title}`, robots: { index: false } } : {};
}

export default async function QuizPage({ params }: Params) {
  const { slug, quizId } = await params;
  const course = getCourse(slug);
  const quiz = course ? getQuiz(course, quizId) : null;
  if (!course || !quiz) notFound();

  const user = await requireUser(`/learn/${course.slug}/quiz/${quiz.id}`);
  const state = await getCourseState(user.id, course);
  if (!state.hasAccess) redirect(`/learn/${course.slug}?locked=1`);

  const stat = state.quiz[quiz.id];
  const courseHref = `/learn/${course.slug}`;
  const missing = quiz.isFinal ? state.lessons.filter((l) => !state.completed.has(l.lesson.id)) : [];

  // Where to go after passing a module quiz.
  let next: { href: string; label: string } | null = null;
  if (!quiz.isFinal) {
    const nextModule = course.modules[quiz.moduleIndex + 1];
    if (nextModule) next = { href: `/learn/${course.slug}/${nextModule.lessons[0].id}`, label: `Start module ${quiz.moduleIndex + 2}` };
    else {
      const firstMissing = state.lessons.find((l) => !state.completed.has(l.lesson.id));
      next = firstMissing
        ? { href: `/learn/${course.slug}/${firstMissing.lesson.id}`, label: "Finish remaining lessons" }
        : { href: `/learn/${course.slug}/quiz/final`, label: "Take the final assessment" };
    }
  }

  return (
    <Container className="py-6 sm:py-10">
      <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
        <CourseOutline course={course} state={state} currentQuizId={quiz.id} />

        <div className="min-w-0">
          <div className="mx-auto max-w-3xl">
            <header>
              <p className="flex items-center gap-2 text-sm font-semibold text-brand-600">
                {quiz.isFinal ? <Award className="h-4 w-4" aria-hidden /> : <ListChecks className="h-4 w-4" aria-hidden />}
                {quiz.isFinal ? course.title : `Module ${quiz.moduleIndex + 1}: ${quiz.module?.title}`}
              </p>
              <h1 className="mt-2 text-3xl font-bold text-ink-950 sm:text-4xl">{quiz.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-600">
                <span>{quiz.questions.length} questions</span>
                <span aria-hidden>·</span>
                <span>Pass mark {quiz.passPct}%</span>
                <span aria-hidden>·</span>
                <span>Unlimited retakes</span>
                {stat && <Badge tone={stat.passed ? "accent" : "brand"} className="ml-1">{stat.passed ? "Passed" : "Not yet passed"} · best {stat.bestPct}% · {stat.attempts} attempt{stat.attempts === 1 ? "" : "s"}</Badge>}
              </div>
              {quiz.isFinal && state.certificate && (
                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-ink-800">You&apos;ve already earned your certificate ({state.certificate.scorePct}%). You can retake the assessment to practise.</p>
                  <ButtonLink href={`/certificates/${state.certificate.id}`} size="sm" variant="secondary">View certificate</ButtonLink>
                </div>
              )}
            </header>

            <div className="mt-8">
              {quiz.questions.length === 0 ? (
                <Card className="p-8 text-center">
                  <ListChecks className="mx-auto h-10 w-10 text-ink-300" aria-hidden />
                  <h2 className="mt-3 text-lg font-semibold text-ink-950">This assessment isn&apos;t available yet</h2>
                  <p className="mt-1 text-ink-600">Questions are still being written. Please check back soon.</p>
                  <ButtonLink href={courseHref} variant="secondary" className="mt-5">Back to course</ButtonLink>
                </Card>
              ) : missing.length > 0 ? (
                <Card className="p-6 sm:p-8">
                  <Lock className="h-8 w-8 text-ink-300" aria-hidden />
                  <h2 className="mt-3 text-xl font-semibold text-ink-950">Complete every lesson to unlock the final assessment</h2>
                  <p className="mt-1 text-ink-600">You&apos;ve completed {state.completedCount} of {state.totalLessons} lessons. Still to do:</p>
                  <ul className="mt-4 divide-y divide-ink-100 rounded-xl border border-ink-100">
                    {missing.map((l) => (
                      <li key={l.lesson.id}>
                        <Link href={`/learn/${course.slug}/${l.lesson.id}`} className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-ink-50">
                          <Circle className="h-4 w-4 shrink-0 text-ink-300" aria-hidden />
                          <span className="flex-1 text-ink-900">{l.lesson.title}</span>
                          <span className="text-ink-400">Module {l.moduleIndex + 1}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={`/learn/${course.slug}/${missing[0].lesson.id}`} className="mt-6">Continue learning</ButtonLink>
                </Card>
              ) : (
                <>
                  {quiz.isFinal && (
                    <p className="mb-6 flex items-start gap-2 rounded-xl bg-ink-50 p-4 text-sm text-ink-700">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden />
                      All lessons complete. Score {quiz.passPct}% or more to earn your certificate.
                    </p>
                  )}
                  <QuizForm
                    slug={course.slug}
                    quizId={quiz.id}
                    questions={toPublicQuestions(quiz.questions).map((q) => ({ ...q, prompt: <Markdown className="font-medium">{q.prompt}</Markdown> }))}
                    passPct={quiz.passPct}
                    isFinal={quiz.isFinal}
                    next={next}
                    courseHref={courseHref}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
