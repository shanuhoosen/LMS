"use client";
// OWNER: marketing workstream. Team cost calculator (seats -> total), links to team checkout.
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { buttonClass } from "@/components/ui";

import { formatZar as zar } from "@/config/site";

export function TeamCalculator({
  pricePerSeatCents,
  minSeats,
  maxSeats,
  accessMonths,
  individualAllAccessCents,
}: {
  pricePerSeatCents: number;
  minSeats: number;
  maxSeats: number;
  accessMonths: number;
  individualAllAccessCents: number;
}) {
  const id = useId();
  const [seats, setSeats] = useState(Math.max(minSeats, 10 <= maxSeats ? 10 : minSeats));
  const [raw, setRaw] = useState(String(seats));
  const clamp = (n: number) => Math.min(maxSeats, Math.max(minSeats, Math.round(n)));
  const set = (n: number) => { const c = clamp(n); setSeats(c); setRaw(String(c)); };

  const total = seats * pricePerSeatCents;
  const perMonth = Math.round(pricePerSeatCents / accessMonths);
  const vsIndividual = seats * individualAllAccessCents - total;
  // The slider covers the common range; the number input covers the full range.
  const sliderMax = Math.min(maxSeats, 200);

  return (
    <div className="grid overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-xl shadow-ink-900/5 lg:grid-cols-[1.2fr_1fr]">
      <div className="p-6 sm:p-8">
        <label htmlFor={`${id}-seats`} className="text-sm font-semibold text-ink-900">How many people are you training?</label>
        <div className="mt-4 flex items-center gap-3">
          <button type="button" onClick={() => set(seats - 1)} disabled={seats <= minSeats} className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-200 text-ink-700 transition hover:bg-ink-50 disabled:opacity-40" aria-label="Remove a seat">
            <Minus className="h-4 w-4" aria-hidden />
          </button>
          <input
            id={`${id}-seats`}
            type="number"
            inputMode="numeric"
            min={minSeats}
            max={maxSeats}
            value={raw}
            onChange={(e) => {
              setRaw(e.target.value);
              const n = Number(e.target.value);
              if (Number.isFinite(n) && n >= minSeats && n <= maxSeats) setSeats(Math.round(n));
            }}
            onBlur={() => set(Number(raw) || minSeats)}
            className="h-11 w-24 rounded-xl border border-ink-200 text-center font-display text-xl font-semibold text-ink-950 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          />
          <button type="button" onClick={() => set(seats + 1)} disabled={seats >= maxSeats} className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-200 text-ink-700 transition hover:bg-ink-50 disabled:opacity-40" aria-label="Add a seat">
            <Plus className="h-4 w-4" aria-hidden />
          </button>
          <span className="text-sm text-ink-500">seats</span>
        </div>
        <input
          type="range"
          min={minSeats}
          max={sliderMax}
          value={Math.min(seats, sliderMax)}
          onChange={(e) => set(Number(e.target.value))}
          aria-label="Number of seats"
          aria-valuetext={`${seats} seats`}
          className="mt-6 w-full accent-brand-500"
        />
        <div className="mt-1 flex justify-between text-xs text-ink-400">
          <span>{minSeats}</span>
          <span>{sliderMax}{sliderMax < maxSeats ? "+" : ""}</span>
        </div>
        <p className="mt-5 text-sm text-ink-500">
          Minimum {minSeats} seats, up to {maxSeats} online. Each seat is All-Access to every course for {accessMonths} months, and seats can be reassigned when people move on.
        </p>
      </div>
      <div className="flex flex-col justify-between bg-ink-950 p-6 text-white sm:p-8">
        <div>
          <p className="text-sm text-ink-300">Total for {seats} seats</p>
          <p className="mt-1 font-display text-4xl font-semibold sm:text-5xl" aria-live="polite">{zar(total)}</p>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-ink-300">Per seat</dt><dd className="font-medium">{zar(pricePerSeatCents)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink-300">Per person, per month</dt><dd className="font-medium">≈ {zar(perMonth)}</dd></div>
            {vsIndividual > 0 && (
              <div className="flex justify-between gap-4"><dt className="text-ink-300">Saving vs individual All-Access</dt><dd className="font-medium text-brand-300">{zar(vsIndividual)}</dd></div>
            )}
          </dl>
        </div>
        <div className="mt-8 space-y-3">
          <Link href={`/checkout?product=team&seats=${seats}`} className={buttonClass("primary", "lg", "w-full")}>
            Buy {seats} seats <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <p className="text-center text-sm text-ink-300">
            Need an invoice or more than {maxSeats} seats? <Link href="/teams#enquire" className="font-semibold text-brand-300 hover:text-brand-200">Talk to us</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
