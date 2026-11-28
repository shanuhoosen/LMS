// OWNER: marketing workstream. Pricing plan cards (home teaser + pricing page).
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { pricing, formatZar } from "@/config/site";
import { buttonClass } from "@/components/ui";
import { cn } from "@/lib/utils";
import { allAccessSaving, catalogStats } from "./catalog-helpers";

type Plan = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  cta: { href: string; label: string };
  highlight?: boolean;
  note?: string;
};

export function getPlans(): Plan[] {
  const s = catalogStats();
  const saving = allAccessSaving();
  const months = pricing.allAccess.accessMonths;
  return [
    {
      id: "course",
      name: pricing.course.label,
      price: formatZar(pricing.course.priceCents),
      cadence: pricing.course.accessMonths ? `${pricing.course.accessMonths} months access` : "once-off · lifetime access",
      blurb: "Master one skill you need right now.",
      features: ["One course of your choice", "Every lesson, scenario and knowledge check", "Final assessment and certificate", pricing.course.accessMonths ? `${pricing.course.accessMonths} months of access` : "Lifetime access, learn at your pace"],
      cta: { href: "/courses", label: "Choose a course" },
    },
    {
      id: "all-access",
      name: pricing.allAccess.label,
      price: formatZar(pricing.allAccess.priceCents),
      cadence: `once-off · ${months} months access`,
      blurb: "The complete business-acumen curriculum.",
      features: [`All ${s.courses} courses across ${s.tracks} tracks`, `Roughly ${s.hours} hours of practical learning`, "A certificate for every course you pass", "Guided starter path for where to begin", "No automatic renewal"],
      cta: { href: "/checkout?product=all-access", label: "Get All-Access" },
      highlight: true,
      note: saving.saving > 0 ? `Save ${formatZar(saving.saving)} vs buying all ${saving.count} courses. Pays for itself after ${saving.breakEven} courses.` : undefined,
    },
    {
      id: "team",
      name: pricing.team.label,
      price: formatZar(pricing.team.pricePerSeatCents),
      cadence: `per seat · ${pricing.team.accessMonths} months access`,
      blurb: "Build a shared commercial language across your team.",
      features: [`All-Access for every seat (minimum ${pricing.team.minSeats})`, "Manager progress dashboard", "Invite, remove and reassign seats", "Certificates for every learner", "Invoicing on request"],
      cta: { href: "/pricing#team-calculator", label: "Price your team" },
    },
  ];
}

export function PlanCards({ compact = false }: { compact?: boolean }) {
  const plans = getPlans();
  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
      {plans.map((p) => (
        <div
          key={p.id}
          className={cn(
            "relative flex flex-col rounded-3xl border p-6 sm:p-7",
            p.highlight ? "border-ink-900 bg-ink-950 text-white shadow-2xl shadow-ink-900/30 lg:-my-3 lg:py-10" : "border-ink-100 bg-white shadow-sm",
          )}
        >
          {p.highlight && (
            <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-brand-500 px-3 py-1 text-xs font-bold text-white shadow">
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> Best value
            </span>
          )}
          <h3 className={cn("font-sans text-sm font-semibold uppercase tracking-wider", p.highlight ? "text-brand-300" : "text-ink-500")}>{p.name}</h3>
          <p className="mt-4 flex items-baseline gap-2">
            <span className={cn("font-display text-4xl font-semibold sm:text-5xl", p.highlight ? "text-white" : "text-ink-950")}>{p.price}</span>
          </p>
          <p className={cn("mt-1 text-sm", p.highlight ? "text-ink-300" : "text-ink-500")}>{p.cadence}</p>
          <p className={cn("mt-4 text-[15px]", p.highlight ? "text-ink-100" : "text-ink-700")}>{p.blurb}</p>
          {p.note && <p className="mt-3 rounded-lg bg-brand-500/15 px-3 py-2 text-sm font-medium text-brand-200">{p.note}</p>}
          {(
            <ul className="mt-6 space-y-3 text-sm">
              {(compact ? p.features.slice(0, 3) : p.features).map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check className={cn("mt-0.5 h-4 w-4 shrink-0", p.highlight ? "text-brand-300" : "text-accent-600")} aria-hidden />
                  <span className={p.highlight ? "text-ink-100" : "text-ink-700"}>{f}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto pt-7">
            <Link href={p.cta.href} className={buttonClass(p.highlight ? "primary" : "secondary", "lg", "w-full")}>{p.cta.label}</Link>
          </div>
        </div>
      ))}
    </div>
  );
}
