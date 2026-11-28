// OWNER: marketing workstream.
import Link from "next/link";
import { ArrowRight, Clock, Layers } from "lucide-react";
import type { Course } from "@/lib/catalog";
import { getTrack } from "@/lib/catalog";
import { TrackBadgeIcon, themeFor } from "./TrackIcon";
import { cn } from "@/lib/utils";

export const levelTone: Record<string, string> = {
  Foundation: "bg-teal-50 text-teal-700 ring-teal-200",
  Intermediate: "bg-brand-50 text-brand-700 ring-brand-200",
  Advanced: "bg-ink-900 text-white ring-ink-900",
};

export function LevelPill({ level, className }: { level: string; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset", levelTone[level] ?? levelTone.Foundation, className)}>{level}</span>;
}

export function CourseCard({ course, showTrack = true, headingLevel = "h3" }: { course: Course; showTrack?: boolean; headingLevel?: "h2" | "h3" }) {
  const track = getTrack(course.track);
  const theme = themeFor(course.track);
  const Heading = headingLevel;
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-ink-200 hover:shadow-lg focus-visible:ring-2"
    >
      <span aria-hidden className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80", theme.gradient)} />
      <div className="flex items-start justify-between gap-3">
        <TrackBadgeIcon trackId={course.track} icon={track?.icon ?? ""} size="sm" />
        <LevelPill level={course.level} />
      </div>
      {showTrack && <p className={cn("mt-4 text-xs font-semibold uppercase tracking-wider", theme.text)}>{course.trackTitle}</p>}
      <Heading className={cn("text-lg font-semibold leading-snug text-ink-950", showTrack ? "mt-1" : "mt-4")}>{course.title}</Heading>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-600">{course.subtitle}</p>
      <div className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4 text-xs text-ink-500">
        <span className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden />{course.hours} {course.hours === 1 ? "hour" : "hours"}</span>
          {course.lessonCount > 0 && (
            <span className="inline-flex items-center gap-1"><Layers className="h-3.5 w-3.5" aria-hidden />{course.lessonCount} lessons</span>
          )}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-ink-800 group-hover:text-brand-600">
          View <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
