import { db } from "@/lib/db";
import { getAdminOrNull } from "@/lib/commerce/admin";
import { leadWhere } from "@/lib/commerce/admin-queries";
import { csvResponse, toCsv } from "@/lib/commerce/csv";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await getAdminOrNull())) return new Response("Forbidden", { status: 403 });
  const sp = new URL(req.url).searchParams;
  const leads = await db.lead.findMany({ where: leadWhere({ kind: sp.get("kind") ?? undefined, q: sp.get("q") ?? undefined }), orderBy: { createdAt: "desc" }, take: 50_000 });
  const csv = toCsv(
    ["Received", "Kind", "Name", "Email", "Company", "Team size", "Message"],
    leads.map((l) => [l.createdAt, l.kind, l.name, l.email, l.company, l.teamSize, l.message]),
  );
  return csvResponse(`leads-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
