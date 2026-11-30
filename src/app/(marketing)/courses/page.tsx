// OWNER: marketing workstream. Course catalogue with shareable filters (?track=&level=&q=).
import type { Metadata } from "next";
import Link from "next/link";
import { Infinity as InfinityIcon, Sparkles } from "lucide-react";
import { pricing, formatZar } from "@/config/site";
import { listCourses, tracks, getTrack } from "@/lib/catalog";
import type { Level } from "@/content/catalog";
import { ButtonLink, Container } from "@/components/ui";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CatalogSearch } from "@/components/marketing/CatalogSearch";
import { TrackBadgeIcon } from "@/components/marketing/TrackIcon";
import { Eyebrow } from "@/components/marketing/primitives";
import { allAccessSaving, catalogStats, coursesByTrack, levels } from "@/components/marketing/catalog-helpers";
import { cn } from "@/lib/utils";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const track = getTrack(one(sp.track));
  const s = catalogStats();
  return {
    title: track ? `${track.title} courses` : "Business skills courses",
    description: track ? track.blurb : `Browse ${s.courses} practical, scenario-based courses in ${s.tracks} tracks: finance, strategy, communication, negotiation, leadership and running your own business.`,
    alternates: { canonical: track ? `/courses?track=${track.id}` : "/courses" },
  };
}

function href(params: { track?: string; level?: string; q?: string }) {
  const p = new URLSearchParams();
  if (params.track) p.set("track", params.track);
  if (params.level) p.set("level", params.level);
  if (params.q) p.set("q", params.q);
  const qs = p.toString();
  return qs ? `/courses?${qs}` : "/courses";
}

function Chip({ active, href, children }: { active: boolean; href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
        active ? "border-ink-950 bg-ink-950 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-ink-50",
      )}
    >
      {children}
    </Link>
  );
}

export default async function CoursesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const trackId = tracks.some((t) => t.id === one(sp.track)) ? one(sp.track) : "";
  const level = (levels as string[]).includes(one(sp.level)) ? (one(sp.level) as Level) : "";
  const q = one(sp.q).trim().slice(0, 100);
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);

  const all = listCourses();
  const results = all.filter((c) => {
    if (trackId && c.track !== trackId) return false;
    if (level && c.level !== level) return false;
    if (terms.length) {
      const hay = [c.title, c.subtitle, c.trackTitle, c.level, c.description, ...c.outcomes].join(" ").toLowerCase();
      return terms.every((t) => hay.includes(t));
    }
    return true;
  });
  const filtered = Boolean(trackId || level || q);
  const activeTrack = getTrack(trackId);
  const s = catalogStats();
  const saving = allAccessSaving();

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-100 bg-gradient-to-b from-ink-50 to-white">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
        <Container className="relative py-12 sm:py-16">
          <Eyebrow>Course catalogue</Eyebrow>
          <h1 className="mt-3 text-4xl font-semibold text-ink-950 sm:text-5xl">{activeTrack ? activeTrack.title : "Every course, one goal: commercial confidence"}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-600">
            {activeTrack ? activeTrack.blurb : `${s.courses} practical courses in ${s.tracks} tracks, about ${s.hours} hours in total. Every course ends with an assessment and a certificate.`}
          </p>
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-sm text-ink-800">
              <InfinityIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
              <span>
                <strong>Every course is included in All-Access</strong>: {formatZar(pricing.allAccess.priceCents)} for {pricing.allAccess.accessMonths} months, or {formatZar(pricing.course.priceCents)} per course.
                {saving.saving > 0 && <> Save {formatZar(saving.saving)} vs buying them all.</>}
              </span>
            </p>
            <ButtonLink href="/checkout?product=all-access" size="sm" className="shrink-0">Get All-Access</ButtonLink>
          </div>
        </Container>
      </section>

      <div className="z-30 border-b border-ink-100 bg-white/90 backdrop-blur-md lg:sticky lg:top-16">
        <Container className="space-y-3 py-4">
          <CatalogSearch q={q} track={trackId || undefined} level={level || undefined} />
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filter by track">
            <Chip active={!trackId} href={href({ level, q })}>All tracks</Chip>
            {tracks.map((t) => (
              <Chip key={t.id} active={trackId === t.id} href={href({ track: t.id, level, q })}>{t.title}</Chip>
            ))}
          </div>
          <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" aria-label="Filter by level">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-ink-400">Level</span>
            <Chip active={!level} href={href({ track: trackId, q })}>Any</Chip>
            {levels.map((l) => (
              <Chip key={l} active={level === l} href={href({ track: trackId, level: l, q })}>{l}</Chip>
            ))}
          </div>
        </Container>
      </div>

      <Container className="py-10 sm:py-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-600" aria-live="polite">
            {filtered ? <>Showing <strong className="text-ink-900">{results.length}</strong> of {all.length} courses{q && <> matching &ldquo;{q}&rdquo;</>}</> : <>{all.length} courses</>}
          </p>
          {filtered && <Link href="/courses" scroll={false} className="text-sm font-semibold text-brand-700 hover:text-brand-800">Clear filters</Link>}
        </div>

        {results.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-ink-200 bg-ink-50/50 px-6 py-16 text-center">
            <p className="font-display text-2xl font-semibold text-ink-900">No courses match those filters</p>
            <p className="mt-2 text-ink-600">Try a different search term or clear the filters to see the full catalogue.</p>
            <ButtonLink href="/courses" variant="secondary" className="mt-6">Show all courses</ButtonLink>
          </div>
        ) : filtered ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((c) => <CourseCard key={c.slug} course={c} headingLevel="h2" />)}
          </div>
        ) : (
          <div className="space-y-16">
            {coursesByTrack(results).map(({ track, courses }) => (
              <section key={track.id} aria-labelledby={`track-${track.id}`}>
                <div className="flex flex-col gap-4 border-b border-ink-100 pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-start gap-4">
                    <TrackBadgeIcon trackId={track.id} icon={track.icon} size="lg" />
                    <div>
                      <h2 id={`track-${track.id}`} className="text-2xl font-semibold text-ink-950">{track.title}</h2>
                      <p className="mt-1 max-w-xl text-ink-600">{track.blurb}</p>
                    </div>
                  </div>
                  <Link href={href({ track: track.id })} className="shrink-0 text-sm font-semibold text-brand-700 hover:text-brand-800">
                    {courses.length} courses · {courses.reduce((n, c) => n + c.hours, 0)} hours
                  </Link>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {courses.map((c) => <CourseCard key={c.slug} course={c} showTrack={false} />)}
                </div>
              </section>
            ))}
          </div>
        )}

        <div className="mt-16 flex flex-col items-start gap-4 rounded-3xl bg-ink-950 p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <Sparkles className="mt-1 h-6 w-6 shrink-0 text-brand-300" aria-hidden />
            <div>
              <p className="font-display text-xl font-semibold">Training a team?</p>
              <p className="mt-1 text-ink-300">All-Access seats from {formatZar(pricing.team.pricePerSeatCents)} each, with a manager dashboard and invoicing on request.</p>
            </div>
          </div>
          <ButtonLink href="/teams" className="shrink-0">See team plans</ButtonLink>
        </div>
      </Container>
    </>
  );
}
