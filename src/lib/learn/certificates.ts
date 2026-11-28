import "server-only";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { randomCode } from "@/lib/utils";

export const certificateCode = () => `AA-${randomCode(4)}-${randomCode(4)}`;
export const CERT_CODE_RE = /^AA-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

/** Issue (or return the existing) certificate for a user + course. Idempotent. */
export async function issueCertificate(userId: string, courseSlug: string, scorePct: number) {
  const existing = await db.certificate.findUnique({ where: { userId_courseSlug: { userId, courseSlug } } });
  if (existing) {
    if (scorePct > existing.scorePct) return db.certificate.update({ where: { id: existing.id }, data: { scorePct } });
    return existing;
  }
  const user = await db.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true } });
  for (let i = 0; i < 5; i++) {
    try {
      return await db.certificate.create({ data: { id: certificateCode(), userId, courseSlug, learnerName: user.name, scorePct } });
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
        // Either the code collided (retry) or a concurrent request issued it first.
        const raced = await db.certificate.findUnique({ where: { userId_courseSlug: { userId, courseSlug } } });
        if (raced) return raced;
        continue;
      }
      throw e;
    }
  }
  throw new Error("Could not allocate a certificate code");
}
