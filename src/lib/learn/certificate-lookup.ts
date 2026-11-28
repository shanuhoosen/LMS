import "server-only";
import { db } from "@/lib/db";
import { getCourse } from "@/lib/catalog";
import { CERT_CODE_RE } from "./certificates";

export function normaliseCode(raw: string) {
  let v = raw;
  try { v = decodeURIComponent(raw); } catch { /* already decoded or malformed */ }
  return v.trim().toUpperCase();
}

export async function findCertificate(raw: string) {
  const id = normaliseCode(raw);
  if (!CERT_CODE_RE.test(id)) return null;
  const cert = await db.certificate.findUnique({ where: { id } });
  if (!cert) return null;
  const course = getCourse(cert.courseSlug);
  return { ...cert, courseTitle: course?.title ?? cert.courseSlug, courseHours: course?.hours ?? null };
}
