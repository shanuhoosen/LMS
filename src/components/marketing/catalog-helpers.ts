// OWNER: marketing workstream. Derived, honest numbers about the catalogue (no invented metrics).
import { listCourses, tracks, type Course } from "@/lib/catalog";
import { pricing } from "@/config/site";
import type { Level } from "@/content/catalog";

export const levels: Level[] = ["Foundation", "Intermediate", "Advanced"];

export function catalogStats() {
  const all = listCourses();
  const hours = all.reduce((n, c) => n + c.hours, 0);
  const lessons = all.reduce((n, c) => n + c.lessonCount, 0);
  const modules = all.reduce((n, c) => n + c.modules.length, 0);
  return { courses: all.length, tracks: tracks.length, hours, lessons, modules, certificates: all.length };
}

/** What someone would pay buying every course individually vs. the All-Access Pass. */
export function allAccessSaving() {
  const count = listCourses().length;
  const individualTotal = count * pricing.course.priceCents;
  const saving = Math.max(0, individualTotal - pricing.allAccess.priceCents);
  const breakEven = Math.ceil(pricing.allAccess.priceCents / pricing.course.priceCents);
  return { count, individualTotal, saving, breakEven };
}

export function coursesByTrack(list: Course[]) {
  return tracks
    .map((t) => ({ track: t, courses: list.filter((c) => c.track === t.id) }))
    .filter((g) => g.courses.length > 0);
}

/** VAT wording. Reads `pricing.vatNote` from config if the lead adds it; otherwise a safe default. */
export const vatNote: string =
  (pricing as unknown as { vatNote?: string }).vatNote ??
  "All prices are in South African rand (ZAR) and include VAT where applicable.";

export function plural(n: number, word: string, pluralWord = `${word}s`) {
  return `${n} ${n === 1 ? word : pluralWord}`;
}
