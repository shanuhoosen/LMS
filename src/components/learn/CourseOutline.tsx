import Link from "next/link";
import { ChevronDown, CircleCheck, Circle, Lock, ListChecks, Award, CirclePlay } from "lucide-react";
import type { Course } from "@/lib/catalog";
import type { CourseState } from "@/lib/learn/progress";
import { canViewLesson } from "@/lib/learn/progress";
import { ProgressBar } from "@/components/ui";
import { cn } from "@/lib/utils";

type Props = { course: Course; state: CourseState; currentLessonId?: string; currentQuizId?: string };

function OutlineList({ course, state, currentLessonId, currentQuizId }: Props) {
  return (
    <ol className="space-y-5">
      {course.modules.map((m, mi) => {
        const q = state.quiz[m.id];
        const quizCurrent = currentQuizId === m.id;
        return (
          <li key={m.id}>
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-ink-500">Module {mi + 1}</p>
            <p className="px-2 text-sm font-semibold text-ink-900">{m.title}</p>
            <ol className="mt-2 space-y-0.5">
              {m.lessons.map((l, li) => {
                const done = state.completed.has(l.id);
                const open = canViewLesson(state.hasAccess, { moduleIndex: mi, lessonIndex: li });
                const current = currentLessonId === l.id;
                const Icon = done ? CircleCheck : !open ? Lock : current ? CirclePlay : Circle;
                const inner = (
                  <>
                    <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", done ? "text-accent-600" : current ? "text-brand-600" : "text-ink-300")} aria-hidden />
                    <span className="min-w-0 flex-1">{l.title}</span>
                    <span className="shrink-0 text-xs text-ink-400">{l.minutes}m</span>
                    <span className="sr-only">{done ? "(completed)" : !open ? "(locked)" : ""}</span>
                  </>
                );
                const cls = cn("flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm", current ? "bg-brand-50 font-medium text-ink-950" : "text-ink-700", open && !current && "hover:bg-ink-50");
                return (
                  <li key={l.id}>
                    {open ? <Link href={`/learn/${course.slug}/${l.id}`} className={cls} aria-current={current ? "page" : undefined}>{inner}</Link> : <span className={cn(cls, "text-ink-400")}>{inner}</span>}
                  </li>
                );
              })}
              <li>
                {state.hasAccess ? (
                  <Link href={`/learn/${course.slug}/quiz/${m.id}`} aria-current={quizCurrent ? "page" : undefined} className={cn("flex items-start gap-2.5 rounded-lg px-2 py-2 text-sm", quizCurrent ? "bg-brand-50 font-medium text-ink-950" : "text-ink-700 hover:bg-ink-50")}>
                    <ListChecks className={cn("mt-0.5 h-4 w-4 shrink-0", q?.passed ? "text-accent-600" : "text-ink-300")} aria-hidden />
                    <span className="flex-1">Knowledge check</span>
                    {q && <span className={cn("shrink-0 text-xs", q.passed ? "text-teal-700" : "text-ink-400")}>{q.bestPct}%</span>}
                  </Link>
                ) : (
                  <span className="flex items-start gap-2.5 px-2 py-2 text-sm text-ink-400"><Lock className="mt-0.5 h-4 w-4" aria-hidden /> Knowledge check</span>
                )}
              </li>
            </ol>
          </li>
        );
      })}
      {course.modules.length > 0 && (
        <li className="border-t border-ink-100 pt-4">
          {state.hasAccess ? (
            <Link href={`/learn/${course.slug}/quiz/final`} aria-current={currentQuizId === "final" ? "page" : undefined} className={cn("flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-semibold", currentQuizId === "final" ? "bg-brand-50 text-ink-950" : "text-ink-800 hover:bg-ink-50")}>
              <Award className={cn("h-4 w-4", state.certificate ? "text-brand-500" : "text-ink-400")} aria-hidden />
              <span className="flex-1">Final assessment</span>
              {state.certificate && <span className="text-xs font-medium text-teal-700">Passed</span>}
            </Link>
          ) : (
            <span className="flex items-center gap-2.5 px-2 py-2 text-sm font-semibold text-ink-400"><Lock className="h-4 w-4" aria-hidden /> Final assessment</span>
          )}
        </li>
      )}
    </ol>
  );
}

function ProgressSummary({ state }: { state: CourseState }) {
  if (!state.signedIn) return null;
  return (
    <div className="mb-5 px-2">
      <div className="mb-1.5 flex justify-between text-xs font-medium text-ink-600">
        <span>{state.completedCount} of {state.totalLessons} lessons</span><span>{state.pct}%</span>
      </div>
      <ProgressBar value={state.pct} />
    </div>
  );
}

/** Course outline: a collapsible panel on mobile, a sticky sidebar on large screens. */
export function CourseOutline(props: Props) {
  return (
    <>
      <details className="group rounded-2xl border border-ink-100 bg-white shadow-sm lg:hidden print:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wider text-ink-500">Course outline</span>
            <span className="block truncate text-sm font-semibold text-ink-900">{props.course.title}</span>
          </span>
          <span className="flex items-center gap-2 text-xs text-ink-500">
            {props.state.signedIn && <span>{props.state.pct}%</span>}
            <ChevronDown className="h-5 w-5 transition group-open:rotate-180" aria-hidden />
          </span>
        </summary>
        <div className="border-t border-ink-100 px-2 py-4">
          <ProgressSummary state={props.state} />
          <OutlineList {...props} />
        </div>
      </details>
      <nav aria-label="Course outline" className="hidden lg:block">
        <div className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto rounded-2xl border border-ink-100 bg-white p-4 shadow-sm">
          <Link href={`/learn/${props.course.slug}`} className="mb-4 block px-2 font-display text-lg font-semibold leading-snug text-ink-950 hover:text-brand-700">{props.course.title}</Link>
          <ProgressSummary state={props.state} />
          <OutlineList {...props} />
        </div>
      </nav>
    </>
  );
}
