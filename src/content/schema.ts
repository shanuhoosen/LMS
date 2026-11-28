/**
 * Course content schema. Every course file in src/content/courses/<slug>.ts
 * default-exports a `CourseContent` object. Validated by `npm run validate:content`.
 * Markdown fields support GitHub-flavoured markdown (bold, lists, tables).
 */
import { z } from "zod";

const md = z.string().min(1);

export const questionSchema = z.object({
  id: z.string().min(1),
  prompt: md,
  options: z.array(z.string().min(1)).min(3).max(5),
  correctIndex: z.number().int().min(0),
  explanation: md, // shown after answering, explains why the right answer is right
}).refine((q) => q.correctIndex < q.options.length, { message: "correctIndex out of range" });

export const blockSchema = z.discriminatedUnion("type", [
  // Body copy
  z.object({ type: z.literal("text"), md }),
  // Highlighted aside
  z.object({ type: z.literal("callout"), variant: z.enum(["tip", "example", "warning", "insight"]), title: z.string().min(1), md }),
  // Named framework / model with ordered steps or components
  z.object({ type: z.literal("framework"), title: z.string().min(1), intro: z.string().optional(), steps: z.array(z.object({ name: z.string().min(1), description: md })).min(2) }),
  // Simple data table
  z.object({ type: z.literal("table"), caption: z.string().optional(), headers: z.array(z.string()).min(2), rows: z.array(z.array(z.string())).min(1) }),
  // Interactive branching scenario: learner picks an option, sees feedback
  z.object({
    type: z.literal("scenario"),
    title: z.string().min(1),
    situation: md,
    question: z.string().min(1),
    options: z.array(z.object({ text: z.string().min(1), feedback: md, quality: z.enum(["best", "ok", "poor"]) })).min(3).max(4),
  }),
  // Private journaling prompt (saved per learner)
  z.object({ type: z.literal("reflection"), key: z.string().min(1), prompt: z.string().min(1) }),
  // Bulleted summary at end of lesson
  z.object({ type: z.literal("takeaways"), items: z.array(z.string().min(1)).min(2) }),
]);

export const lessonSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  minutes: z.number().int().min(3).max(30),
  blocks: z.array(blockSchema).min(3),
});

export const moduleSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  lessons: z.array(lessonSchema).min(2),
  quiz: z.array(questionSchema).min(3), // module knowledge check
});

export const courseContentSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  description: md, // long description for course detail page (2–3 paragraphs)
  outcomes: z.array(z.string().min(1)).min(4).max(8), // "By the end you will be able to…"
  audience: z.array(z.string().min(1)).min(2).max(5), // "Who this is for"
  modules: z.array(moduleSchema).min(4),
  finalAssessment: z.object({
    passMarkPct: z.number().int().min(50).max(100),
    questions: z.array(questionSchema).min(10),
  }),
});

export type Question = z.infer<typeof questionSchema>;
export type Block = z.infer<typeof blockSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type CourseModule = z.infer<typeof moduleSchema>;
export type CourseContent = z.infer<typeof courseContentSchema>;
