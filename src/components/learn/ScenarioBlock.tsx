"use client";

import { useId, useState, type ReactNode } from "react";
import { CircleCheck, CircleAlert, CircleX, RotateCcw, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

type Quality = "best" | "ok" | "poor";
export type ScenarioOption = { text: string; quality: Quality; feedback: ReactNode };

const qualityStyle: Record<Quality, { label: string; box: string; icon: typeof CircleCheck; iconClass: string; ring: string }> = {
  best: { label: "Strong choice", box: "border-teal-200 bg-teal-50", icon: CircleCheck, iconClass: "text-teal-600", ring: "border-teal-500 bg-teal-50" },
  ok: { label: "Reasonable, but there's a better option", box: "border-brand-200 bg-brand-50", icon: CircleAlert, iconClass: "text-brand-600", ring: "border-brand-500 bg-brand-50" },
  poor: { label: "Risky choice", box: "border-red-200 bg-red-50", icon: CircleX, iconClass: "text-red-600", ring: "border-red-500 bg-red-50" },
};

export function ScenarioBlock({ title, situation, question, options }: { title: string; situation: ReactNode; question: string; options: ScenarioOption[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [tried, setTried] = useState<Set<number>>(new Set());
  const groupId = useId();
  const choice = picked !== null ? options[picked] : null;
  const style = choice ? qualityStyle[choice.quality] : null;

  function pick(i: number) {
    setPicked(i);
    setTried((t) => new Set(t).add(i));
  }

  return (
    <section className="not-prose overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm" aria-labelledby={`${groupId}-title`}>
      <div className="flex items-center gap-2 border-b border-ink-100 bg-ink-900 px-5 py-3 text-white">
        <Compass className="h-4 w-4 text-brand-300" aria-hidden />
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-200">Scenario</p>
      </div>
      <div className="p-5 sm:p-6">
        <h3 id={`${groupId}-title`} className="text-xl font-semibold text-ink-950">{title}</h3>
        <div className="mt-3">{situation}</div>
        <p id={`${groupId}-q`} className="mt-5 font-semibold text-ink-900">{question}</p>
        <div role="radiogroup" aria-labelledby={`${groupId}-q`} className="mt-3 space-y-2.5">
          {options.map((o, i) => {
            const selected = picked === i;
            return (
              <button
                key={i} type="button" role="radio" aria-checked={selected} onClick={() => pick(i)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition sm:text-base",
                  selected ? qualityStyle[o.quality].ring : "border-ink-100 hover:border-ink-300 hover:bg-ink-50",
                )}
              >
                <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold", selected ? "border-transparent bg-ink-900 text-white" : "border-ink-300 text-ink-600")}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-ink-800">{o.text}</span>
                {tried.has(i) && !selected && <span className="ml-auto shrink-0 text-xs text-ink-400">tried</span>}
              </button>
            );
          })}
        </div>
        <div aria-live="polite">
          {choice && style && (
            <div className={cn("mt-5 rounded-xl border p-4", style.box)}>
              <p className="flex items-center gap-2 font-semibold text-ink-950">
                <style.icon className={cn("h-5 w-5", style.iconClass)} aria-hidden /> {style.label}
              </p>
              <div className="mt-2">{choice.feedback}</div>
              {choice.quality !== "best" ? (
                <button type="button" onClick={() => setPicked(null)} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-700 hover:text-ink-950">
                  <RotateCcw className="h-4 w-4" aria-hidden /> Try another option
                </button>
              ) : (
                tried.size < options.length && <p className="mt-3 text-sm text-ink-600">Curious? Pick the other options to see why they fall short.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
