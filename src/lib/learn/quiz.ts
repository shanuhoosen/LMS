import "server-only";
import type { Course } from "@/lib/catalog";
import type { CourseModule, Question } from "@/content/schema";
import { MODULE_PASS_PCT } from "./progress";

export type QuizDef = {
  id: string;
  title: string;
  isFinal: boolean;
  passPct: number;
  questions: Question[];
  module: CourseModule | null;
  moduleIndex: number;
};

/** Question shape that is safe to send to the browser before grading. */
export type PublicQuestion = { id: string; prompt: string; options: string[] };

export function getQuiz(course: Course, quizId: string): QuizDef | null {
  if (quizId === "final") {
    return {
      id: "final", title: "Final assessment", isFinal: true,
      passPct: course.finalAssessment.passMarkPct, questions: course.finalAssessment.questions,
      module: null, moduleIndex: -1,
    };
  }
  const moduleIndex = course.modules.findIndex((m) => m.id === quizId);
  if (moduleIndex < 0) return null;
  const module = course.modules[moduleIndex];
  return {
    id: module.id, title: `Module ${moduleIndex + 1} knowledge check`, isFinal: false,
    passPct: MODULE_PASS_PCT, questions: module.quiz, module, moduleIndex,
  };
}

/** Strip correct answers and explanations. */
export function toPublicQuestions(qs: Question[]): PublicQuestion[] {
  return qs.map((q) => ({ id: q.id, prompt: q.prompt, options: [...q.options] }));
}
