import { courses, tracks, type CourseMeta } from "@/content/catalog";
import { courseContent } from "@/content/courses";
import type { CourseContent, Lesson, CourseModule } from "@/content/schema";

export type Course = CourseMeta & CourseContent & { trackTitle: string; lessonCount: number };

export function listCourses(): Course[] {
  return courses.map((m) => getCourse(m.slug)!).filter(Boolean);
}

/** Deterministic PRNG (mulberry32) seeded from a string, so option order is stable across renders. */
function seeded(seedText: string) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) h = Math.imul(h ^ seedText.charCodeAt(i), 16777619);
  return () => {
    h |= 0; h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Authors tend to put the best scenario option in the same slot. Shuffle scenario
 * options deterministically per scenario so position never gives the answer away.
 * (Quiz answer positions are already balanced and validated at authoring time.)
 */
function shuffleScenarios(slug: string, content: CourseContent): CourseContent {
  return {
    ...content,
    modules: content.modules.map((m) => ({
      ...m,
      lessons: m.lessons.map((l) => ({
        ...l,
        blocks: l.blocks.map((b) => {
          if (b.type !== "scenario") return b;
          const rand = seeded(`${slug}:${l.id}:${b.title}`);
          const opts = [...b.options];
          for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
          return { ...b, options: opts };
        }),
      })),
    })),
  };
}

const shuffledCache = new Map<string, CourseContent>();

export function getCourse(slug: string): Course | null {
  const meta = courses.find((c) => c.slug === slug);
  const raw = courseContent[slug];
  if (raw && !shuffledCache.has(slug)) shuffledCache.set(slug, shuffleScenarios(slug, raw));
  const content = raw ? shuffledCache.get(slug)! : undefined;
  if (!meta || !content) return null;
  const trackTitle = tracks.find((t) => t.id === meta.track)?.title ?? meta.track;
  const lessonCount = content.modules.reduce((n, m) => n + m.lessons.length, 0);
  // Honest duration: lesson minutes + ~10 min per module knowledge check + ~20 min final assessment.
  const lessonMinutes = content.modules.reduce((n, m) => n + m.lessons.reduce((k, l) => k + l.minutes, 0), 0);
  const hours = lessonCount > 0 ? Math.max(1, Math.round((lessonMinutes + content.modules.length * 10 + 20) / 60)) : meta.hours;
  return { ...meta, ...content, slug, trackTitle, lessonCount, hours };
}

export function getTrack(id: string) {
  return tracks.find((t) => t.id === id) ?? null;
}

export type LessonRef = { module: CourseModule; moduleIndex: number; lesson: Lesson; lessonIndex: number; globalIndex: number };

/** Flat ordered list of all lessons in a course. */
export function flattenLessons(course: CourseContent): LessonRef[] {
  const out: LessonRef[] = [];
  course.modules.forEach((module, moduleIndex) =>
    module.lessons.forEach((lesson, lessonIndex) => out.push({ module, moduleIndex, lesson, lessonIndex, globalIndex: out.length })),
  );
  return out;
}

export function findLesson(course: CourseContent, lessonId: string): LessonRef | null {
  return flattenLessons(course).find((l) => l.lesson.id === lessonId) ?? null;
}

export { tracks };
