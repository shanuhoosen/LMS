import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getTeamProgress, MANAGER_ROLES } from "@/lib/commerce/team";
import { csvResponse, toCsv } from "@/lib/commerce/csv";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return new Response("Unauthorised", { status: 401 });
  const orgId = new URL(req.url).searchParams.get("org");
  const me = await db.membership.findFirst({
    where: { userId: user.id, status: "ACTIVE", role: { in: [...MANAGER_ROLES] }, ...(orgId ? { orgId } : {}) },
    include: { org: true },
    orderBy: { createdAt: "asc" },
  });
  if (!me) return new Response("Forbidden", { status: 403 });

  const rows = await getTeamProgress(me.orgId);
  const csv = toCsv(
    ["Name", "Email", "Role", "Joined", "Courses started", "Courses completed", "Lessons completed", "Certificates", "Last active", "Courses"],
    rows.map((r) => [
      r.name ?? "",
      r.email,
      r.role,
      r.joinedAt,
      r.coursesStarted,
      r.coursesCompleted,
      r.lessonsCompleted,
      r.certificates,
      r.lastActive,
      r.courses.map((c) => `${c.title} (${c.completed ? "completed" : `${c.lessonsDone}${c.lessonCount ? `/${c.lessonCount}` : ""} lessons`})`).join("; "),
    ]),
  );
  const slug = me.org.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "team";
  return csvResponse(`${slug}-progress-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
