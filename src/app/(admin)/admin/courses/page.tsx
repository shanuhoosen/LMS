import type { Metadata } from "next";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { listCourses } from "@/lib/catalog";
import { formatZar } from "@/config/site";
import { ProgressBar } from "@/components/ui";
import { AdminTitle } from "@/components/admin/Kpi";
import { TableWrap, Th, Td, EmptyRow } from "@/components/admin/Table";

export const metadata: Metadata = { title: "Courses" };

export default async function AdminCourses() {
  await requireAdmin();
  const [enrolPairs, certs, finals, sales] = await Promise.all([
    db.lessonProgress.groupBy({ by: ["courseSlug", "userId"] }),
    db.certificate.groupBy({ by: ["courseSlug"], _count: { _all: true } }),
    db.quizAttempt.findMany({ where: { quizId: "final", passed: true }, select: { courseSlug: true, score: true, total: true } }),
    db.order.groupBy({ by: ["courseSlug"], where: { status: "PAID", product: "COURSE" }, _count: { _all: true }, _sum: { amountCents: true } }),
  ]);
  const enrolled = new Map<string, number>();
  for (const p of enrolPairs) enrolled.set(p.courseSlug, (enrolled.get(p.courseSlug) ?? 0) + 1);
  const completions = new Map(certs.map((c) => [c.courseSlug, c._count._all]));
  const scores = new Map<string, { sum: number; n: number }>();
  for (const f of finals) {
    if (!f.total) continue;
    const s = scores.get(f.courseSlug) ?? { sum: 0, n: 0 };
    s.sum += (f.score / f.total) * 100;
    s.n += 1;
    scores.set(f.courseSlug, s);
  }
  const salesBy = new Map(sales.map((s) => [s.courseSlug ?? "", s]));

  const rows = listCourses().map((c) => {
    const e = enrolled.get(c.slug) ?? 0;
    const done = completions.get(c.slug) ?? 0;
    const sc = scores.get(c.slug);
    return {
      slug: c.slug, title: c.title, track: c.trackTitle, lessons: c.lessonCount, enrolled: e, completions: done,
      rate: e ? (done / e) * 100 : 0, avgScore: sc ? sc.sum / sc.n : null,
      sales: salesBy.get(c.slug)?._count._all ?? 0, revenue: salesBy.get(c.slug)?._sum.amountCents ?? 0,
    };
  }).sort((a, b) => b.enrolled - a.enrolled || a.title.localeCompare(b.title));

  return (
    <div>
      <AdminTitle title="Courses" description="Enrolled = learners with at least one completed lesson. Completion = certificate issued. Average score = passed final assessments." />
      <TableWrap>
        <thead><tr><Th>Course</Th><Th className="text-right">Lessons</Th><Th className="text-right">Enrolled</Th><Th className="text-right">Completions</Th><Th>Completion rate</Th><Th className="text-right">Avg final score</Th><Th className="text-right">Direct sales</Th></tr></thead>
        <tbody className="divide-y divide-ink-100">
          {rows.length === 0 && <EmptyRow colSpan={7}>No courses in the catalogue.</EmptyRow>}
          {rows.map((r) => (
            <tr key={r.slug}>
              <Td><div className="font-medium">{r.title}</div><div className="text-xs text-ink-500">{r.track}</div></Td>
              <Td className="text-right tabular-nums">{r.lessons}</Td>
              <Td className="text-right tabular-nums">{r.enrolled}</Td>
              <Td className="text-right tabular-nums">{r.completions}</Td>
              <Td><div className="flex min-w-[8rem] items-center gap-2"><ProgressBar value={r.rate} className="w-20" /><span className="tabular-nums text-xs text-ink-600">{r.enrolled ? `${Math.round(r.rate)}%` : "—"}</span></div></Td>
              <Td className="text-right tabular-nums">{r.avgScore === null ? "—" : `${Math.round(r.avgScore)}%`}</Td>
              <Td className="text-right tabular-nums">{r.sales}{r.sales > 0 && <div className="text-xs text-ink-500">{formatZar(r.revenue)}</div>}</Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </div>
  );
}
