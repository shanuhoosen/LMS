"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getCourse } from "@/lib/catalog";
import { getCourseState, pctOf } from "./progress";
import { getQuiz } from "./quiz";
import { issueCertificate } from "./certificates";

export type QuestionResult = { id: string; selected: number; correctIndex: number; correct: boolean; explanation: string };
export type QuizResult =
  | { ok: true; score: number; total: number; pct: number; passed: boolean; passPct: number; results: QuestionResult[]; certificateId: string | null }
  | { ok: false; error: string };

const inputSchema = z.object({
  slug: z.string().min(1).max(100),
  quizId: z.string().min(1).max(100),
  answers: z.array(z.number().int().min(0).max(10)).max(200),
});

/** Grade a quiz attempt server-side. Answers are only revealed in the response. */
export async function submitQuiz(input: { slug: string; quizId: string; answers: number[] }): Promise<QuizResult> {
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Your answers couldn't be read. Please try again." };
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Your session has expired. Please sign in again." };

  const { slug, quizId, answers } = parsed.data;
  const course = getCourse(slug);
  const quiz = course ? getQuiz(course, quizId) : null;
  if (!course || !quiz || quiz.questions.length === 0) return { ok: false, error: "This quiz isn't available." };
  if (answers.length !== quiz.questions.length) return { ok: false, error: "Please answer every question before submitting." };

  const state = await getCourseState(user.id, course);
  if (!state.hasAccess) return { ok: false, error: "You need access to this course to take the quiz." };
  if (quiz.isFinal && !state.allLessonsDone) return { ok: false, error: "Complete every lesson before taking the final assessment." };

  const results: QuestionResult[] = quiz.questions.map((q, i) => ({
    id: q.id, selected: answers[i], correctIndex: q.correctIndex, correct: answers[i] === q.correctIndex, explanation: q.explanation,
  }));
  const score = results.filter((r) => r.correct).length;
  const total = results.length;
  const pct = pctOf(score, total);
  const passed = pct >= quiz.passPct;

  await db.quizAttempt.create({
    data: {
      userId: user.id, courseSlug: slug, quizId: quiz.id, score, total, passed,
      answersJson: JSON.stringify(results.map((r) => ({ id: r.id, selected: r.selected, correct: r.correct }))),
    },
  });

  let certificateId: string | null = null;
  if (quiz.isFinal && passed && state.allLessonsDone) {
    certificateId = (await issueCertificate(user.id, slug, pct)).id;
  }
  return { ok: true, score, total, pct, passed, passPct: quiz.passPct, results, certificateId };
}
