"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { destroySession, getCurrentUser } from "@/lib/auth";
import { hasCourseAccess } from "@/lib/access";
import { findLesson, flattenLessons, getCourse } from "@/lib/catalog";
import { canViewLesson } from "./progress";

/** Sign out (POST via a form). */
export async function logout() {
  await destroySession();
  redirect("/");
}

/** Mark a lesson complete, then go to the next lesson (or the module quiz after a module's last lesson). */
export async function completeLesson(slug: string, lessonId: string) {
  const path = `/learn/${slug}/${lessonId}`;
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(path)}`);
  const course = getCourse(String(slug));
  const ref = course ? findLesson(course, String(lessonId)) : null;
  if (!course || !ref) redirect("/dashboard");

  const hasAccess = await hasCourseAccess(user.id, course.slug);
  if (!canViewLesson(hasAccess, ref)) redirect(`/learn/${course.slug}`);

  await db.lessonProgress.upsert({
    where: { userId_courseSlug_lessonId: { userId: user.id, courseSlug: course.slug, lessonId: ref.lesson.id } },
    create: { userId: user.id, courseSlug: course.slug, lessonId: ref.lesson.id },
    update: {},
  });

  const isLastInModule = ref.lessonIndex === ref.module.lessons.length - 1;
  if (isLastInModule) {
    redirect(hasAccess ? `/learn/${course.slug}/quiz/${ref.module.id}` : `/learn/${course.slug}?locked=1`);
  }
  const next = flattenLessons(course)[ref.globalIndex + 1];
  if (!next || !canViewLesson(hasAccess, next)) redirect(`/learn/${course.slug}?locked=1`);
  redirect(`/learn/${course.slug}/${next.lesson.id}`);
}

const noteSchema = z.object({
  slug: z.string().min(1).max(100),
  lessonId: z.string().min(1).max(100),
  key: z.string().min(1).max(100),
  body: z.string().max(10_000, "That's a long reflection. Please keep it under 10,000 characters."),
});

export type SaveNoteResult = { ok: true; savedAt: string } | { ok: false; error: string };

/** Save (or clear) a private reflection note. */
export async function saveNote(input: { slug: string; lessonId: string; key: string; body: string }): Promise<SaveNoteResult> {
  const parsed = noteSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid note." };
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: "Please sign in to save your reflections." };

  const { slug, lessonId, key, body } = parsed.data;
  const course = getCourse(slug);
  const ref = course ? findLesson(course, lessonId) : null;
  if (!course || !ref || !ref.lesson.blocks.some((b) => b.type === "reflection" && b.key === key)) {
    return { ok: false, error: "This reflection prompt no longer exists." };
  }
  if (!canViewLesson(await hasCourseAccess(user.id, slug), ref)) return { ok: false, error: "You don't have access to this lesson." };

  const where = { userId_courseSlug_lessonId_blockKey: { userId: user.id, courseSlug: slug, lessonId, blockKey: key } };
  if (body.trim() === "") {
    await db.note.deleteMany({ where: { userId: user.id, courseSlug: slug, lessonId, blockKey: key } });
    return { ok: true, savedAt: new Date().toISOString() };
  }
  const note = await db.note.upsert({
    where,
    create: { userId: user.id, courseSlug: slug, lessonId, blockKey: key, body },
    update: { body },
  });
  return { ok: true, savedAt: note.updatedAt.toISOString() };
}
