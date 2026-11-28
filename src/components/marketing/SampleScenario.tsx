"use client";
// OWNER: marketing workstream. A single hard-coded scenario that shows how the product teaches.
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CircleAlert, CircleCheck, CircleX, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type Quality = "best" | "ok" | "poor";
const options: { text: string; quality: Quality; feedback: string }[] = [
  {
    text: "Agree to the 15%. Keeping a R2 million client is what matters.",
    quality: "poor",
    feedback:
      "Revenue drops by R300,000, but your costs stay the same, so all of it comes off profit. Gross profit falls from R600,000 to R300,000: you'd do the same work for half the return. A discount always costs more than it looks when margins are thin.",
  },
  {
    text: "Politely refuse. Our pricing is fair and we shouldn't set a precedent.",
    quality: "ok",
    feedback:
      "You protect the margin, but you're gambling R600,000 of gross profit on the client bluffing. You also haven't learnt why they're asking. There is usually a better outcome than a flat yes or no.",
  },
  {
    text: "Ask what's driving the request, then offer to trade: a smaller discount in exchange for a two-year term or a narrower scope.",
    quality: "best",
    feedback:
      "Strong commercial thinking. Understanding the client's real constraint (budget cuts? a competing quote?) opens options. Trading concessions for value, like a longer commitment or lower service costs, protects profit and the relationship. This is the core of the Negotiation Essentials and Unit Economics courses.",
  },
  {
    text: "Escalate to your manager straight away and let them decide.",
    quality: "ok",
    feedback:
      "Involving your manager can be right for a big account, but arriving with only the problem doesn't build your credibility. Bring the numbers (the discount halves gross profit) and a recommendation, and you'll be seen as someone who thinks like an owner.",
  },
];

const qualityMeta: Record<Quality, { label: string; icon: typeof CircleCheck; box: string; badge: string }> = {
  best: { label: "Best answer", icon: CircleCheck, box: "border-teal-300 bg-teal-50", badge: "bg-teal-600 text-white" },
  ok: { label: "Reasonable, but there's better", icon: CircleAlert, box: "border-amber-300 bg-amber-50", badge: "bg-amber-500 text-white" },
  poor: { label: "Costly choice", icon: CircleX, box: "border-rose-300 bg-rose-50", badge: "bg-rose-600 text-white" },
};

export function SampleScenario() {
  const [picked, setPicked] = useState<number | null>(null);
  const chosen = picked === null ? null : options[picked]!;
  const meta = chosen ? qualityMeta[chosen.quality] : null;

  return (
    <div className="overflow-hidden rounded-3xl border border-ink-800 bg-ink-900 shadow-2xl shadow-ink-950/40">
      <div className="flex items-center justify-between border-b border-ink-800 px-5 py-3 sm:px-6">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-300">
          <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden /> Workplace scenario
        </span>
        <span className="text-xs text-ink-400">Try it: pick an answer</span>
      </div>
      <div className="p-5 sm:p-7">
        <h3 className="text-xl font-semibold text-white sm:text-2xl">The discount request</h3>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-200 sm:text-base">
          <p>
            You manage a key account worth <strong className="text-white">R2 million a year</strong>. The contract is up for renewal and the client&apos;s procurement lead asks for a <strong className="text-white">15% discount</strong>, hinting they&apos;re talking to a competitor.
          </p>
          <div className="grid grid-cols-3 gap-2 rounded-xl bg-ink-950/60 p-3 text-center text-xs sm:text-sm">
            <div><p className="text-ink-400">Revenue</p><p className="mt-0.5 font-semibold text-white">R2,000,000</p></div>
            <div><p className="text-ink-400">Cost to serve</p><p className="mt-0.5 font-semibold text-white">R1,400,000</p></div>
            <div><p className="text-ink-400">Gross margin</p><p className="mt-0.5 font-semibold text-brand-300">30%</p></div>
          </div>
          <p className="font-medium text-white">What do you do?</p>
        </div>

        <fieldset className="mt-4">
          <legend className="sr-only">Choose your response</legend>
          <div className="grid gap-2.5">
            {options.map((o, i) => {
              const active = picked === i;
              const q = qualityMeta[o.quality];
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPicked(i)}
                  aria-pressed={active}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition sm:text-[15px]",
                    active ? "border-brand-400 bg-ink-800 text-white" : "border-ink-700 bg-ink-900 text-ink-200 hover:border-ink-500 hover:bg-ink-800/60",
                  )}
                >
                  <span className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold", active ? cn("border-transparent", q.badge) : "border-ink-600 text-ink-300")}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span>{o.text}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div aria-live="polite">
          {chosen && meta && (
            <div className={cn("mt-4 rounded-xl border p-4 text-ink-900", meta.box)}>
              <p className="flex items-center gap-2 text-sm font-bold">
                <meta.icon className="h-5 w-5" aria-hidden /> {meta.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-800">{chosen.feedback}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <button type="button" onClick={() => setPicked(null)} className="inline-flex items-center gap-1.5 font-semibold text-ink-700 hover:text-ink-950">
                  <RotateCcw className="h-4 w-4" aria-hidden /> Try another answer
                </button>
                <Link href="/courses/negotiation-essentials" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
                  See the course <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
