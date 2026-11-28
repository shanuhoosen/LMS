import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "admin@example.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";
  const existing = await db.user.findUnique({ where: { email } });
  if (!existing) {
    await db.user.create({ data: { email, name: "Admin", role: "ADMIN", passwordHash: await bcrypt.hash(password, 11) } });
    console.log(`Created admin ${email}`);
  } else if (existing.role !== "ADMIN") {
    await db.user.update({ where: { email }, data: { role: "ADMIN" } });
    console.log(`Promoted ${email} to admin`);
  }
  await db.coupon.upsert({ where: { code: "LAUNCH20" }, update: {}, create: { code: "LAUNCH20", percentOff: 20, maxRedemptions: 500 } });
  console.log("Seed complete.");
}

main().finally(() => db.$disconnect());
