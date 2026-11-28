import type { ReactNode } from "react";
import { CircleCheck } from "lucide-react";
import { site } from "@/config/site";

const points = [
  "Scenario-based lessons you can apply on Monday",
  "Knowledge checks and a verifiable certificate",
  "Learn at your own pace, on any device",
];

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle?: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="bg-ink-50/60">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl lg:grid-cols-2">
        <aside className="relative hidden overflow-hidden bg-ink-900 px-12 py-16 text-ink-100 lg:flex lg:flex-col lg:justify-center">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-accent-500/10 blur-3xl" />
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-300">{site.name}</p>
          <p className="mt-4 font-display text-3xl font-semibold leading-tight text-white">{site.tagline}</p>
          <ul className="mt-10 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-ink-200">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" aria-hidden />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </aside>
        <div className="flex items-center justify-center px-4 py-12 sm:px-6">
          <div className="w-full max-w-md">
            <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm sm:p-8">
              <h1 className="text-2xl font-bold text-ink-950 sm:text-3xl">{title}</h1>
              {subtitle && <div className="mt-2 text-sm text-ink-600">{subtitle}</div>}
              <div className="mt-8">{children}</div>
            </div>
            {footer && <div className="mt-6 text-center text-sm text-ink-600">{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
