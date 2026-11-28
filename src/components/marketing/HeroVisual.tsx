// OWNER: marketing workstream. Decorative product illustration for the home hero (pure CSS/SVG).
import { Award, CircleCheck, Clock, TrendingUp } from "lucide-react";

export function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md select-none lg:max-w-none">
      {/* Lesson card */}
      <div className="relative rounded-2xl border border-white/10 bg-white p-5 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between text-xs">
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">How the Business Works</span>
          <span className="inline-flex items-center gap-1 text-ink-500"><Clock className="h-3.5 w-3.5" /> 8 min</span>
        </div>
        <p className="mt-3 font-display text-lg font-semibold text-ink-950">Where does the profit actually go?</p>
        <div className="mt-4 rounded-xl bg-ink-50 p-4">
          <svg viewBox="0 0 300 120" className="h-auto w-full">
            <defs>
              <linearGradient id="hv-bar" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#fba324" />
                <stop offset="1" stopColor="#d96206" />
              </linearGradient>
            </defs>
            {[
              { x: 10, h: 100, label: "Revenue", fill: "#141a2b" },
              { x: 70, h: 62, label: "COGS", fill: "#9fadc7", y0: 0 },
              { x: 130, h: 38, label: "Gross", fill: "#4d5f88" },
              { x: 190, h: 22, label: "Opex", fill: "#c9d1e1" },
              { x: 250, h: 16, label: "Profit", fill: "url(#hv-bar)" },
            ].map((b) => (
              <g key={b.label}>
                <rect x={b.x} y={105 - b.h} width="40" height={b.h} rx="5" fill={b.fill} />
                <text x={b.x + 20} y="118" textAnchor="middle" fontSize="9" fill="#4d5f88" fontFamily="system-ui">{b.label}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100"><div className="h-full w-3/5 rounded-full bg-accent-500" /></div>
          <span className="text-xs font-medium text-ink-500">Module 2 of 4</span>
        </div>
      </div>

      {/* Decision card */}
      <div className="relative -mt-6 ml-6 rounded-2xl border border-ink-700 bg-ink-900 p-4 shadow-2xl shadow-black/50 sm:ml-14 lg:-mr-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-300">Decision point</p>
        <p className="mt-1.5 text-sm font-medium text-white">Sales wants a 15% discount to close the deal. What&apos;s the impact on margin?</p>
        <div className="mt-3 space-y-1.5 text-xs">
          <div className="rounded-lg border border-ink-700 px-3 py-2 text-ink-300">A. Approve it, revenue is revenue</div>
          <div className="flex items-center justify-between rounded-lg border border-teal-400/60 bg-teal-400/10 px-3 py-2 text-teal-100">
            B. Model the profit impact first <CircleCheck className="h-4 w-4 text-teal-300" />
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <div className="absolute -left-3 -bottom-14 z-10 hidden items-center gap-2 rounded-xl border border-white/10 bg-white/95 px-3 py-2 text-xs font-semibold text-ink-900 shadow-xl sm:flex lg:-left-10">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-100 text-brand-700"><Award className="h-4 w-4" /></span>
        Certificate earned
      </div>
      <div className="absolute -right-3 -top-10 hidden items-center gap-2 rounded-xl border border-white/10 bg-white/95 px-3 py-2 text-xs font-semibold text-ink-900 shadow-xl sm:flex">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-100 text-teal-700"><TrendingUp className="h-4 w-4" /></span>
        Knowledge check: 5/5
      </div>
    </div>
  );
}
