import { Briefcase, CircleCheck, Lightbulb, Sparkles, TriangleAlert, ListChecks } from "lucide-react";
import type { Block } from "@/content/schema";
import { cn } from "@/lib/utils";
import { Markdown } from "./Markdown";
import { ScenarioBlock } from "./ScenarioBlock";
import { ReflectionBlock } from "./ReflectionBlock";

const calloutStyles = {
  tip: { icon: Lightbulb, label: "Tip", box: "border-teal-200 bg-teal-50/70", iconBox: "bg-teal-100 text-teal-700", eyebrow: "text-teal-700" },
  example: { icon: Briefcase, label: "Example", box: "border-sky-200 bg-sky-50/70", iconBox: "bg-sky-100 text-sky-700", eyebrow: "text-sky-700" },
  warning: { icon: TriangleAlert, label: "Watch out", box: "border-red-200 bg-red-50/70", iconBox: "bg-red-100 text-red-700", eyebrow: "text-red-700" },
  insight: { icon: Sparkles, label: "Insight", box: "border-brand-200 bg-brand-50/70", iconBox: "bg-brand-100 text-brand-700", eyebrow: "text-brand-700" },
} as const;

export type BlockContext = { slug: string; lessonId: string; signedIn: boolean; notes: Record<string, string>; loginHref: string };

export function LessonBlocks({ blocks, ctx }: { blocks: Block[]; ctx: BlockContext }) {
  return (
    <div className="space-y-8">
      {blocks.map((b, i) => <LessonBlock key={i} block={b} ctx={ctx} />)}
    </div>
  );
}

function LessonBlock({ block: b, ctx }: { block: Block; ctx: BlockContext }) {
  switch (b.type) {
    case "text":
      return <Markdown size="lg">{b.md}</Markdown>;

    case "callout": {
      const s = calloutStyles[b.variant];
      return (
        <aside className={cn("flex gap-4 rounded-2xl border p-5", s.box)} aria-label={`${s.label}: ${b.title}`}>
          <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", s.iconBox)}><s.icon className="h-5 w-5" aria-hidden /></span>
          <div className="min-w-0">
            <p className={cn("text-xs font-semibold uppercase tracking-wider", s.eyebrow)}>{s.label}</p>
            <p className="mt-0.5 font-semibold text-ink-950">{b.title}</p>
            <Markdown className="mt-2">{b.md}</Markdown>
          </div>
        </aside>
      );
    }

    case "framework":
      return (
        <section className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Framework</p>
          <h3 className="mt-1 text-xl font-semibold text-ink-950">{b.title}</h3>
          {b.intro && <p className="mt-2 text-ink-600">{b.intro}</p>}
          <ol className="mt-5 space-y-0">
            {b.steps.map((s, i) => (
              <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
                {i < b.steps.length - 1 && <span aria-hidden className="absolute left-[17px] top-10 h-[calc(100%-2.5rem)] w-px bg-ink-200" />}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-900 font-display text-sm font-bold text-white">{i + 1}</span>
                <div className="min-w-0 pt-1.5">
                  <p className="font-semibold text-ink-950">{s.name}</p>
                  <Markdown className="mt-1" size="sm">{s.description}</Markdown>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );

    case "table":
      return (
        <figure>
          <div className="overflow-x-auto rounded-2xl border border-ink-100 shadow-sm">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead className="bg-ink-900 text-white">
                <tr>{b.headers.map((h, i) => <th key={i} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-ink-100 bg-white">
                {b.rows.map((r, i) => (
                  <tr key={i} className="even:bg-ink-50/60">
                    {r.map((c, j) => j === 0
                      ? <th key={j} scope="row" className="px-4 py-3 font-medium text-ink-950">{c}</th>
                      : <td key={j} className="px-4 py-3 text-ink-700">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.caption && <figcaption className="mt-2 text-center text-sm text-ink-500">{b.caption}</figcaption>}
        </figure>
      );

    case "scenario":
      return (
        <ScenarioBlock
          title={b.title}
          situation={<Markdown>{b.situation}</Markdown>}
          question={b.question}
          options={b.options.map((o) => ({ text: o.text, quality: o.quality, feedback: <Markdown size="sm">{o.feedback}</Markdown> }))}
        />
      );

    case "reflection":
      return (
        <ReflectionBlock
          prompt={b.prompt} slug={ctx.slug} lessonId={ctx.lessonId} blockKey={b.key}
          initial={ctx.notes[b.key] ?? ""} signedIn={ctx.signedIn} loginHref={ctx.loginHref}
        />
      );

    case "takeaways":
      return (
        <section className="rounded-2xl bg-ink-900 p-5 text-white sm:p-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-300"><ListChecks className="h-4 w-4" aria-hidden /> Key takeaways</p>
          <ul className="mt-4 space-y-3">
            {b.items.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-ink-100">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" aria-hidden />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>
      );
  }
}
