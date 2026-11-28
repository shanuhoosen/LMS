import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, CircleCheck, Compass, PlayCircle, ShieldCheck, Sparkles, Users } from "lucide-react";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { getAccess } from "@/lib/access";
import { flattenLessons, listCourses, type Course } from "@/lib/catalog";
import { starterPath } from "@/content/catalog";
import { nextStep, pctOf } from "@/lib/learn/progress";
import { Badge, ButtonLink, Card, Container, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "My learning", robots: { index: false } };

const fmtDate = (d: Date) => d.toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });

type Status = "Completed" | "Final pending" | "In progress" | "Not started";
type Row = { course: Course; done: number; total: number; pct: number; status: Status; next: { href: string; label: string } | null; hasAccess: boolean; certId: string | null };

function greeting() {
  const h = Number(new Intl.DateTimeFormat("en-ZA", { hour: "numeric", hourCycle: "h23", timeZone: "Africa/Johannesburg" }).format(new Date()));
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  const user = await requireUser("/dashboard");
  const { reset } = await searchParams;
  const [access, progress, attempts, certs] = await Promise.all([
    getAccess(user.id),
    db.lessonProgress.findMany({ where: { userId: user.id }, orderBy: { completedAt: "desc" }, select: { courseSlug: true, lessonId: true, completedAt: true } }),
    db.quizAttempt.findMany({ where: { userId: user.id }, select: { courseSlug: true }, distinct: ["courseSlug"] }),
    db.certificate.findMany({ where: { userId: user.id }, orderBy: { issuedAt: "desc" } }),
  ]);
  const all = listCourses();
  const bySlug = new Map(all.map((c) => [c.slug, c]));
  const certBySlug = new Map(certs.map((c) => [c.courseSlug, c]));
  const doneBySlug = new Map<string, Set<string>>();
  for (const p of progress) (doneBySlug.get(p.courseSlug) ?? doneBySlug.set(p.courseSlug, new Set()).get(p.courseSlug)!).add(p.lessonId);

  const mySlugs = new Set<string>([...access.courseSlugs, ...progress.map((p) => p.courseSlug), ...attempts.map((a) => a.courseSlug), ...certs.map((c) => c.courseSlug)]);
  const rows: Row[] = [...mySlugs].map((s) => bySlug.get(s)).filter((c): c is Course => !!c).map((course) => {
    const lessons = flattenLessons(course);
    const doneSet = doneBySlug.get(course.slug) ?? new Set<string>();
    const done = lessons.filter((l) => doneSet.has(l.lesson.id)).length;
    const cert = certBySlug.get(course.slug) ?? null;
    const status: Status = cert ? "Completed" : lessons.length > 0 && done === lessons.length ? "Final pending" : done > 0 ? "In progress" : "Not started";
    return {
      course, done, total: lessons.length, pct: pctOf(done, lessons.length), status, certId: cert?.id ?? null,
      hasAccess: access.allAccess || access.courseSlugs.has(course.slug),
      next: nextStep(course, { lessons, completed: doneSet, certificate: cert }),
    };
  });
  const order: Record<Status, number> = { "In progress": 0, "Final pending": 1, "Not started": 2, Completed: 3 };
  const recency = new Map<string, number>();
  progress.forEach((p, i) => { if (!recency.has(p.courseSlug)) recency.set(p.courseSlug, i); });
  rows.sort((a, b) => order[a.status] - order[b.status] || (recency.get(a.course.slug) ?? 1e9) - (recency.get(b.course.slug) ?? 1e9));

  // Continue where you left off: the most recently touched course that still has a next step.
  const continueRow = [...recency.keys()].map((s) => rows.find((r) => r.course.slug === s)).find((r) => r && r.next && r.status !== "Completed")
    ?? rows.find((r) => r.next && r.hasAccess && r.status !== "Completed") ?? null;
  const lastActivity = continueRow ? progress.find((p) => p.courseSlug === continueRow.course.slug)?.completedAt : undefined;

  const finished = new Set(rows.filter((r) => r.status === "Completed").map((r) => r.course.slug));
  const mine = new Set(rows.map((r) => r.course.slug));
  let recommended = starterPath.filter((s) => !finished.has(s) && !mine.has(s)).map((s) => bySlug.get(s)).filter((c): c is Course => !!c);
  if (recommended.length === 0) recommended = all.filter((c) => c.featured && !finished.has(c.slug) && !mine.has(c.slug));
  recommended = recommended.slice(0, 3);

  const firstName = user.name.split(" ")[0] || user.name;
  const isNew = rows.length === 0 && certs.length === 0;

  return (
    <>
      <div className="border-b border-ink-100 bg-ink-50/60">
        <Container className="py-8 sm:py-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{greeting()}</p>
          <h1 className="mt-1 text-3xl font-bold text-ink-950 sm:text-4xl">Welcome{isNew ? "" : " back"}, {firstName}</h1>
          <p className="mt-2 max-w-2xl text-ink-600">
            {isNew ? "Your learning space is ready. Pick a course to begin, or start with a free preview lesson." : "Here's where you are. A little progress every day adds up."}
          </p>
        </Container>
      </div>

      <Container className="space-y-10 py-8 sm:py-10">
        {reset && <p role="status" className="rounded-xl bg-teal-50 px-4 py-3 text-sm text-teal-800">Your password has been updated and you&apos;re signed in.</p>}

        <AccessBanner access={access} />

        {continueRow?.next && (
          <section aria-labelledby="continue-h">
            <Card className="overflow-hidden">
              <div className="grid gap-0 sm:grid-cols-[1fr_auto]">
                <div className="p-6 sm:p-8">
                  <h2 id="continue-h" className="text-xs font-semibold uppercase tracking-wider text-ink-500">Continue where you left off</h2>
                  <p className="mt-2 font-display text-2xl font-semibold text-ink-950">{continueRow.course.title}</p>
                  <p className="mt-1 text-ink-600">Up next: <span className="font-medium text-ink-900">{continueRow.next.label}</span></p>
                  <div className="mt-5 max-w-md">
                    <div className="mb-1.5 flex justify-between text-xs text-ink-500"><span>{continueRow.done} of {continueRow.total} lessons</span><span>{continueRow.pct}%</span></div>
                    <ProgressBar value={continueRow.pct} />
                  </div>
                  {lastActivity && <p className="mt-3 text-xs text-ink-400">Last activity {fmtDate(lastActivity)}</p>}
                </div>
                <div className="flex items-center border-t border-ink-100 bg-ink-50/60 p-6 sm:border-l sm:border-t-0 sm:p-8">
                  <ButtonLink href={continueRow.hasAccess || continueRow.status === "Not started" ? continueRow.next.href : `/learn/${continueRow.course.slug}`} size="lg" className="w-full sm:w-auto">
                    <PlayCircle className="h-5 w-5" aria-hidden /> Continue
                  </ButtonLink>
                </div>
              </div>
            </Card>
          </section>
        )}

        <section aria-labelledby="courses-h">
          <div className="flex items-end justify-between gap-4">
            <h2 id="courses-h" className="text-2xl font-bold text-ink-950">My courses</h2>
            {rows.length > 0 && <Link href="/courses" className="text-sm font-semibold text-brand-700 hover:underline">Browse all courses</Link>}
          </div>
          {isNew ? (
            <Card className="mt-4 p-8 text-center sm:p-12">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50"><Compass className="h-7 w-7 text-brand-600" aria-hidden /></span>
              <h3 className="mt-4 text-xl font-semibold text-ink-950">You haven&apos;t started a course yet</h3>
              <p className="mx-auto mt-2 max-w-md text-ink-600">Explore the catalogue to find the right place to start. Every course has a free preview lesson.</p>
              <ButtonLink href="/courses" size="lg" className="mt-6">Explore courses <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink>
            </Card>
          ) : (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rows.map((r) => (
                <li key={r.course.slug}>
                  <Card className="flex h-full flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-xs font-medium text-ink-500">{r.course.trackTitle}</p>
                      <StatusBadge status={r.status} locked={!r.hasAccess} />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink-950">
                      <Link href={`/learn/${r.course.slug}`} className="hover:text-brand-700">{r.course.title}</Link>
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-ink-600">{r.course.subtitle}</p>
                    <div className="mt-auto pt-5">
                      <div className="mb-1.5 flex justify-between text-xs text-ink-500"><span>{r.total > 0 ? `${r.done}/${r.total} lessons` : "Coming soon"}</span><span>{r.pct}%</span></div>
                      <ProgressBar value={r.pct} />
                      <div className="mt-4 flex flex-wrap gap-2">
                        {r.certId ? (
                          <ButtonLink href={`/certificates/${r.certId}`} size="sm" variant="secondary"><Award className="h-4 w-4" aria-hidden /> Certificate</ButtonLink>
                        ) : (
                          <ButtonLink href={r.hasAccess && r.next ? r.next.href : `/learn/${r.course.slug}`} size="sm">
                            {r.status === "Not started" ? "Start" : r.status === "Final pending" ? "Take final" : !r.hasAccess ? "Unlock" : "Continue"}
                          </ButtonLink>
                        )}
                        <ButtonLink href={`/learn/${r.course.slug}`} size="sm" variant="ghost">Course home</ButtonLink>
                      </div>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}
          {access.allAccess && !isNew && <p className="mt-3 text-sm text-ink-500">Your pass includes every course. <Link href="/courses" className="font-medium text-brand-700 hover:underline">Start another</Link> any time.</p>}
        </section>

        {certs.length > 0 && (
          <section aria-labelledby="certs-h">
            <h2 id="certs-h" className="text-2xl font-bold text-ink-950">Certificates earned</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certs.map((c) => (
                <li key={c.id}>
                  <Link href={`/certificates/${c.id}`} className="group flex items-start gap-4 rounded-2xl border border-ink-100 bg-gradient-to-br from-brand-50 to-white p-5 shadow-sm transition hover:border-brand-200">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white"><Award className="h-6 w-6" aria-hidden /></span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-ink-950 group-hover:text-brand-700">{bySlug.get(c.courseSlug)?.title ?? c.courseSlug}</span>
                      <span className="mt-0.5 block text-sm text-ink-600">{fmtDate(c.issuedAt)} · {c.scorePct}%</span>
                      <span className="mt-1 block font-mono text-xs text-ink-400">{c.id}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {recommended.length > 0 && (
          <section aria-labelledby="rec-h">
            <h2 id="rec-h" className="text-2xl font-bold text-ink-950">Recommended next</h2>
            <p className="mt-1 text-sm text-ink-600">Our suggested path for building business acumen, step by step.</p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {recommended.map((c) => (
                <li key={c.slug}>
                  <Link href={`/learn/${c.slug}`} className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-5 shadow-sm transition hover:border-ink-300">
                    <span className="flex items-center gap-2"><Badge>{c.level}</Badge><span className="text-xs text-ink-500">~{c.hours} h</span></span>
                    <span className="mt-3 font-display text-lg font-semibold leading-snug text-ink-950 group-hover:text-brand-700">{c.title}</span>
                    <span className="mt-1 text-sm text-ink-600">{c.subtitle}</span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700">View course <ArrowRight className="h-4 w-4" aria-hidden /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </>
  );
}

function StatusBadge({ status, locked }: { status: Status; locked: boolean }) {
  if (status === "Completed") return <Badge tone="accent"><CircleCheck className="mr-1 h-3 w-3" aria-hidden />Completed</Badge>;
  if (locked) return <Badge>Preview</Badge>;
  return <Badge tone={status === "Not started" ? "ink" : "brand"}>{status}</Badge>;
}

function AccessBanner({ access }: { access: Awaited<ReturnType<typeof getAccess>> }) {
  if (access.allAccess) {
    const team = access.via === "TEAM";
    const Icon = team ? Users : ShieldCheck;
    return (
      <div className="flex flex-col gap-3 rounded-2xl bg-ink-900 p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10"><Icon className="h-5 w-5 text-brand-300" aria-hidden /></span>
          <div>
            <p className="font-semibold">{team ? "Team access" : "All-Access Pass"}</p>
            <p className="text-sm text-ink-300">
              Every course is unlocked{access.allAccessExpiresAt ? ` until ${fmtDate(access.allAccessExpiresAt)}` : ""}.{team ? " Provided by your organisation." : ""}
            </p>
          </div>
        </div>
        <ButtonLink href="/courses" variant="secondary" size="sm">Browse courses</ButtonLink>
      </div>
    );
  }
  const owned = access.courseSlugs.size;
  return (
    <div className={cn("flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6", owned ? "border-ink-100 bg-white" : "border-brand-200 bg-brand-50")}>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100"><Sparkles className="h-5 w-5 text-brand-600" aria-hidden /></span>
        <div>
          <p className="font-semibold text-ink-950">{owned ? `You own ${owned} course${owned === 1 ? "" : "s"}` : "Unlock the full library"}</p>
          <p className="text-sm text-ink-600">{owned ? "Get every course, plus new ones as they launch, with the All-Access Pass." : "You're on free previews. Get one course, or every course with All-Access."}</p>
        </div>
      </div>
      <ButtonLink href="/pricing" size="sm"><BookOpen className="h-4 w-4" aria-hidden /> See plans</ButtonLink>
    </div>
  );
}
