import { courses, tracks, type CourseMeta } from "@/content/catalog";
import { courseContent } from "@/content/courses";
import type { CourseContent, Lesson, CourseModule } from "@/content/schema";

export type Course = CourseMeta & CourseContent & { trackTitle: string; lessonCount: number };

export function listCourses(): Course[] {
  return courses.map((m) => getCourse(m.slug)!).filter(Boolean);
}

export function getCourse(slug: string): Course | null {
  const meta = courses.find((c) => c.slug === slug);
  const content = courseContent[slug];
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
