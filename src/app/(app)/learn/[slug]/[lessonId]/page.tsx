import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, CircleCheck, Clock, Eye, ListChecks } from "lucide-react";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { findLesson, getCourse } from "@/lib/catalog";
import { isFreePreviewLesson } from "@/lib/access";
import { canViewLesson, getCourseState } from "@/lib/learn/progress";
import { completeLesson } from "@/lib/learn/actions";
import { ButtonLink, Container } from "@/components/ui";
import { SubmitButton } from "@/components/auth/forms";
import { CourseOutline } from "@/components/learn/CourseOutline";
import { LessonBlocks } from "@/components/learn/LessonBlocks";

type Params = { params: Promise<{ slug: string; lessonId: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, lessonId } = await params;
  const course = getCourse(slug);
  const ref = course ? findLesson(course, lessonId) : null;
  return ref && course ? { title: `${ref.lesson.title} · ${course.title}`, robots: { index: false } } : {};
}

export default async function LessonPage({ params }: Params) {
  const { slug, lessonId } = await params;
  const course = getCourse(slug);
  const ref = course ? findLesson(course, lessonId) : null;
  if (!course || !ref) notFound();

  const path = `/learn/${course.slug}/${ref.lesson.id}`;
  const user = await getCurrentUser();
  const state = await getCourseState(user?.id ?? null, course);
  const isPreview = isFreePreviewLesson(ref.moduleIndex, ref.lessonIndex);
  if (!canViewLesson(state.hasAccess, ref)) {
    redirect(user ? `/learn/${course.slug}?locked=1` : `/login?next=${encodeURIComponent(path)}`);
  }

  const notes = user
    ? Object.fromEntries(
        (await db.note.findMany({ where: { userId: user.id, courseSlug: course.slug, lessonId: ref.lesson.id }, select: { blockKey: true, body: true } }))
          .map((n) => [n.blockKey, n.body]),
      )
    : {};

  const prev = state.lessons[ref.globalIndex - 1];
  const next = state.lessons[ref.globalIndex + 1];
  const nextOpen = next && canViewLesson(state.hasAccess, next);
  const isLastInModule = ref.lessonIndex === ref.module.lessons.length - 1;
  const done = state.completed.has(ref.lesson.id);
  const continueLabel = isLastInModule ? (state.hasAccess ? "Mark complete & take the knowledge check" : "Mark complete") : "Mark complete & continue";
  const signupHref = `/signup?next=${encodeURIComponent(path)}`;

  return (
    <Container className="py-6 sm:py-10">
      <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
        <div className="lg:order-none">
          <CourseOutline course={course} state={state} currentLessonId={ref.lesson.id} />
        </div>

        <article className="min-w-0">
          {isPreview && !state.hasAccess && (
            <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2 text-sm text-ink-800"><Eye className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden />
                <span><strong className="font-semibold">Free preview.</strong> {user ? "Enjoy this lesson on us. Unlock the course to continue." : "Create a free account to save your progress and reflections."}</span>
              </p>
              <ButtonLink href={user ? `/learn/${course.slug}` : signupHref} size="sm" className="shrink-0">{user ? "Unlock the course" : "Sign up free"}</ButtonLink>
            </div>
          )}

          <header className="mx-auto max-w-prose">
            <p className="text-sm font-semibold text-brand-600">Module {ref.moduleIndex + 1} · Lesson {ref.lessonIndex + 1} of {ref.module.lessons.length}</p>
            <h1 className="mt-2 text-3xl font-bold text-ink-950 sm:text-4xl">{ref.lesson.title}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-500">
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden /> {ref.lesson.minutes} min read</span>
              <span>{ref.module.title}</span>
              {done && <span className="inline-flex items-center gap-1.5 font-medium text-teal-700"><CircleCheck className="h-4 w-4" aria-hidden /> Completed</span>}
            </p>
          </header>

          <div className="mx-auto mt-8 max-w-prose">
            <LessonBlocks
              blocks={ref.lesson.blocks}
              ctx={{ slug: course.slug, lessonId: ref.lesson.id, signedIn: !!user, notes, loginHref: `/login?next=${encodeURIComponent(path)}` }}
            />

            <div className="mt-12 rounded-2xl border border-ink-100 bg-ink-50/60 p-5 sm:p-6">
              {user ? (
                <form action={completeLesson.bind(null, course.slug, ref.lesson.id)} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-ink-600">
                    {done ? "You've completed this lesson." : "Finished reading? Mark it complete to track your progress."}
                  </p>
                  <SubmitButton pendingLabel="Saving…" className="sm:w-auto">
                    {done && !isLastInModule ? "Continue" : continueLabel} <ArrowRight className="h-4 w-4" aria-hidden />
                  </SubmitButton>
                </form>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-ink-700">Create a free account to track your progress and keep going.</p>
                  <ButtonLink href={signupHref} size="lg">Sign up free <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
                </div>
              )}
            </div>

            <nav aria-label="Lesson navigation" className="mt-6 grid gap-3 sm:grid-cols-2">
              {prev ? (
                <Link href={`/learn/${course.slug}/${prev.lesson.id}`} className="group rounded-2xl border border-ink-100 p-4 transition hover:border-ink-300">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-500"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Previous</span>
                  <span className="mt-1 block font-medium text-ink-900 group-hover:text-brand-700">{prev.lesson.title}</span>
                </Link>
              ) : <span className="hidden sm:block" />}
              {isLastInModule && state.hasAccess ? (
                <Link href={`/learn/${course.slug}/quiz/${ref.module.id}`} className="group rounded-2xl border border-ink-100 p-4 text-right transition hover:border-ink-300">
                  <span className="flex items-center justify-end gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-500">Next <ArrowRight className="h-3.5 w-3.5" aria-hidden /></span>
                  <span className="mt-1 flex items-center justify-end gap-1.5 font-medium text-ink-900 group-hover:text-brand-700"><ListChecks className="h-4 w-4" aria-hidden /> Module {ref.moduleIndex + 1} knowledge check</span>
                </Link>
              ) : next ? (
                nextOpen ? (
                  <Link href={`/learn/${course.slug}/${next.lesson.id}`} className="group rounded-2xl border border-ink-100 p-4 text-right transition hover:border-ink-300">
                    <span className="flex items-center justify-end gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-500">Next <ArrowRight className="h-3.5 w-3.5" aria-hidden /></span>
                    <span className="mt-1 block font-medium text-ink-900 group-hover:text-brand-700">{next.lesson.title}</span>
                  </Link>
                ) : (
                  <Link href={`/learn/${course.slug}`} className="group rounded-2xl border border-dashed border-ink-200 p-4 text-right transition hover:border-ink-300">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ink-500">Next lesson locked</span>
                    <span className="mt-1 block font-medium text-brand-700">Unlock the full course</span>
                  </Link>
                )
              ) : null}
            </nav>
          </div>
        </article>
      </div>
    </Container>
  );
}
