"use client";

import Link from "next/link";
import { useRef, useState, useTransition, type ReactNode } from "react";
import { ArrowRight, Award, CircleCheck, CircleX, LoaderCircle, PartyPopper, RotateCcw } from "lucide-react";
import { Button, ButtonLink, FormError, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/utils";
import { submitQuiz, type QuizResult } from "@/lib/learn/quiz-actions";

export type ClientQuestion = { id: string; prompt: ReactNode; options: string[] };

/** Tiny inline markdown (bold, italic, code) for explanations returned after grading. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") ? <strong key={i} className="font-semibold text-ink-950">{p.slice(2, -2)}</strong>
        : p.startsWith("`") ? <code key={i} className="rounded bg-ink-100 px-1 text-[0.9em]">{p.slice(1, -1)}</code>
        : p.startsWith("*") && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em>
        : <span key={i}>{p}</span>,
      )}
    </>
  );
}

export function QuizForm({ slug, quizId, questions, passPct, isFinal, next, courseHref }: {
  slug: string; quizId: string; questions: ClientQuestion[]; passPct: number; isFinal: boolean;
  next: { href: string; label: string } | null; courseHref: string;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [result, setResult] = useState<Extract<QuizResult, { ok: true }> | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const topRef = useRef<HTMLDivElement>(null);
  const answered = answers.filter((a) => a !== null).length;
  const complete = answered === questions.length;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!complete) { setError(`Please answer all ${questions.length} questions (${questions.length - answered} left).`); return; }
    setError("");
    start(async () => {
      const res = await submitQuiz({ slug, quizId, answers: answers as number[] });
      if (!res.ok) { setError(res.error); return; }
      setResult(res);
      requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    });
  }

  function retake() {
    setResult(null);
    setAnswers(questions.map(() => null));
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  const byId = new Map(result?.results.map((r) => [r.id, r]));

  return (
    <div ref={topRef} className="scroll-mt-6">
      {result && (
        <div className={cn("mb-8 overflow-hidden rounded-2xl border shadow-sm", result.passed ? "border-teal-200" : "border-brand-200")} role="status" aria-live="polite">
          {result.passed && isFinal && result.certificateId ? (
            <div className="relative overflow-hidden bg-ink-900 p-6 text-white sm:p-8">
              <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-500/30 blur-3xl" />
              <PartyPopper className="h-10 w-10 text-brand-300" aria-hidden />
              <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Congratulations, you&apos;ve passed!</h2>
              <p className="mt-2 text-ink-200">You scored {result.pct}% and completed the course. Your certificate is ready to view, print and share.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={`/certificates/${result.certificateId}`} size="lg"><Award className="h-5 w-5" aria-hidden /> View your certificate</ButtonLink>
                <ButtonLink href="/dashboard" size="lg" variant="secondary">Back to dashboard</ButtonLink>
              </div>
            </div>
          ) : (
            <div className={cn("p-6 sm:p-8", result.passed ? "bg-teal-50" : "bg-brand-50")}>
              <p className="text-sm font-semibold uppercase tracking-wider text-ink-600">{result.passed ? "Passed" : "Not quite yet"}</p>
              <p className="mt-1 font-display text-4xl font-bold text-ink-950">{result.pct}%</p>
              <p className="mt-1 text-ink-700">
                {result.score} of {result.total} correct. {result.passed ? "Nicely done." : `You need ${result.passPct}% to pass. Review the explanations below and try again.`}
              </p>
              <ProgressBar value={result.pct} className="mt-4 bg-white" />
              <div className="mt-6 flex flex-wrap gap-3">
                {result.passed && next ? (
                  <ButtonLink href={next.href}>{next.label} <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
                ) : null}
                <Button type="button" variant={result.passed ? "secondary" : "primary"} onClick={retake}><RotateCcw className="h-4 w-4" aria-hidden /> Retake</Button>
                <ButtonLink href={courseHref} variant="ghost">Course home</ButtonLink>
              </div>
            </div>
          )}
        </div>
      )}

      <form onSubmit={submit} className="space-y-6" noValidate>
        {questions.map((q, qi) => {
          const r = byId.get(q.id);
          return (
            <fieldset key={q.id} className={cn("rounded-2xl border bg-white p-5 shadow-sm sm:p-6", r ? (r.correct ? "border-teal-200" : "border-red-200") : "border-ink-100")}>
              <legend className="sr-only">Question {qi + 1}</legend>
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-100 text-sm font-bold text-ink-700" aria-hidden>{qi + 1}</span>
                <div className="min-w-0 flex-1 pt-1">{q.prompt}</div>
                {r && (r.correct
                  ? <CircleCheck className="h-6 w-6 shrink-0 text-teal-600" aria-label="Correct" />
                  : <CircleX className="h-6 w-6 shrink-0 text-red-600" aria-label="Incorrect" />)}
              </div>
              <div className="mt-4 space-y-2 sm:pl-11">
                {q.options.map((o, oi) => {
                  const checked = answers[qi] === oi;
                  const isCorrect = r && oi === r.correctIndex;
                  const isWrongPick = r && checked && !r.correct;
                  return (
                    <label
                      key={oi}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-xl border-2 px-4 py-3 text-sm transition sm:text-base",
                        r ? "cursor-default" : checked ? "border-brand-500 bg-brand-50" : "border-ink-100 hover:border-ink-300 hover:bg-ink-50",
                        isCorrect && "border-teal-500 bg-teal-50",
                        isWrongPick && "border-red-400 bg-red-50",
                        r && !isCorrect && !isWrongPick && "border-ink-100 opacity-70",
                      )}
                    >
                      <input
                        type="radio" name={q.id} value={oi} checked={checked} disabled={!!r || pending}
                        onChange={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                        className="mt-1 h-4 w-4 shrink-0 border-ink-300 text-brand-600 focus:ring-brand-500"
                      />
                      <span className="flex-1 text-ink-800">{o}</span>
                      {isCorrect && <span className="shrink-0 text-xs font-semibold text-teal-700">Correct answer</span>}
                      {isWrongPick && <span className="shrink-0 text-xs font-semibold text-red-700">Your answer</span>}
                    </label>
                  );
                })}
              </div>
              {r && (
                <div className="mt-4 rounded-xl bg-ink-50 p-4 text-sm leading-relaxed text-ink-700 sm:ml-11">
                  <span className="font-semibold text-ink-900">Why: </span><Inline text={r.explanation} />
                </div>
              )}
            </fieldset>
          );
        })}

        {!result && (
          <div className="sticky bottom-0 -mx-4 border-t border-ink-100 bg-white/95 px-4 py-4 backdrop-blur sm:static sm:mx-0 sm:rounded-2xl sm:border sm:px-6 sm:shadow-sm">
            <div className="space-y-3">
              <FormError>{error}</FormError>
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-ink-600">{answered} of {questions.length} answered · pass mark {passPct}%</p>
                <Button type="submit" size="lg" disabled={pending} aria-busy={pending}>
                  {pending ? <><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> Marking…</> : "Submit answers"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
