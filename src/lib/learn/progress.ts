import "server-only";
import { db } from "@/lib/db";
import { getAccess, isFreePreviewLesson, type AccessSummary } from "@/lib/access";
import { flattenLessons, type Course, type LessonRef } from "@/lib/catalog";

export const MODULE_PASS_PCT = 70;

export type QuizStat = { attempts: number; bestPct: number; passed: boolean };

export type CourseState = {
  signedIn: boolean;
  hasAccess: boolean;
  lessons: LessonRef[];
  completed: Set<string>;
  completedCount: number;
  totalLessons: number;
  pct: number;
  allLessonsDone: boolean;
  quiz: Record<string, QuizStat>;
  certificate: { id: string; issuedAt: Date; scorePct: number } | null;
};

export function pctOf(done: number, total: number) {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

export function canViewLesson(hasAccess: boolean, ref: Pick<LessonRef, "moduleIndex" | "lessonIndex">) {
  return hasAccess || isFreePreviewLesson(ref.moduleIndex, ref.lessonIndex);
}

/** Everything the learner UI needs to know about one user's standing in one course. */
export async function getCourseState(userId: string | null, course: Course, access?: AccessSummary): Promise<CourseState> {
  const lessons = flattenLessons(course);
  const validIds = new Set(lessons.map((l) => l.lesson.id));
  if (!userId) {
    return {
      signedIn: false, hasAccess: false, lessons, completed: new Set(), completedCount: 0,
      totalLessons: lessons.length, pct: 0, allLessonsDone: false, quiz: {}, certificate: null,
    };
  }
  const [acc, progress, attempts, cert] = await Promise.all([
    access ?? getAccess(userId),
    db.lessonProgress.findMany({ where: { userId, courseSlug: course.slug }, select: { lessonId: true } }),
    db.quizAttempt.findMany({ where: { userId, courseSlug: course.slug }, select: { quizId: true, score: true, total: true, passed: true } }),
    db.certificate.findUnique({ where: { userId_courseSlug: { userId, courseSlug: course.slug } }, select: { id: true, issuedAt: true, scorePct: true } }),
  ]);
  const completed = new Set(progress.map((p) => p.lessonId).filter((id) => validIds.has(id)));
  const quiz: Record<string, QuizStat> = {};
  for (const a of attempts) {
    const s = (quiz[a.quizId] ??= { attempts: 0, bestPct: 0, passed: false });
    s.attempts += 1;
    s.bestPct = Math.max(s.bestPct, pctOf(a.score, a.total));
    s.passed ||= a.passed;
  }
  const hasAccess = acc.allAccess || acc.courseSlugs.has(course.slug);
  return {
    signedIn: true,
    hasAccess,
    lessons,
    completed,
    completedCount: completed.size,
    totalLessons: lessons.length,
    pct: pctOf(completed.size, lessons.length),
    allLessonsDone: lessons.length > 0 && completed.size === lessons.length,
    quiz,
    certificate: cert,
  };
}

/** The next thing to do in a course: first incomplete lesson, else the final assessment. */
export function nextStep(course: Course, state: Pick<CourseState, "lessons" | "completed" | "certificate">): { href: string; label: string } | null {
  if (state.lessons.length === 0) return null;
  const next = state.lessons.find((l) => !state.completed.has(l.lesson.id));
  if (next) return { href: `/learn/${course.slug}/${next.lesson.id}`, label: next.lesson.title };
  if (!state.certificate) return { href: `/learn/${course.slug}/quiz/final`, label: "Final assessment" };
  return null;
}
