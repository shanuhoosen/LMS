// OWNER: marketing workstream.
import { Building2, Compass, Megaphone, Users, Target, TrendingUp, Wallet, Rocket, Sprout, Brain, BookOpen, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = { Building2, Compass, Megaphone, Users, Target, TrendingUp, Wallet, Rocket, Sprout, Brain };

/** Per-track colour treatment. Full class names so Tailwind can see them. */
export const trackTheme: Record<string, { chip: string; ring: string; gradient: string; text: string }> = {
  business: { chip: "bg-amber-100 text-amber-800", ring: "ring-amber-200", gradient: "from-amber-400 to-orange-500", text: "text-amber-700" },
  strategy: { chip: "bg-indigo-100 text-indigo-800", ring: "ring-indigo-200", gradient: "from-indigo-400 to-indigo-600", text: "text-indigo-700" },
  communication: { chip: "bg-teal-100 text-teal-800", ring: "ring-teal-200", gradient: "from-teal-400 to-cyan-600", text: "text-teal-700" },
  people: { chip: "bg-rose-100 text-rose-800", ring: "ring-rose-200", gradient: "from-rose-400 to-pink-600", text: "text-rose-700" },
  execution: { chip: "bg-emerald-100 text-emerald-800", ring: "ring-emerald-200", gradient: "from-emerald-400 to-green-600", text: "text-emerald-700" },
  leadership: { chip: "bg-violet-100 text-violet-800", ring: "ring-violet-200", gradient: "from-violet-400 to-purple-600", text: "text-violet-700" },
  "founder-finance": { chip: "bg-sky-100 text-sky-800", ring: "ring-sky-200", gradient: "from-sky-400 to-blue-600", text: "text-sky-700" },
  starting: { chip: "bg-orange-100 text-orange-800", ring: "ring-orange-200", gradient: "from-orange-400 to-red-500", text: "text-orange-700" },
  growing: { chip: "bg-lime-100 text-lime-800", ring: "ring-lime-200", gradient: "from-lime-500 to-green-600", text: "text-lime-700" },
  "owner-mindset": { chip: "bg-fuchsia-100 text-fuchsia-800", ring: "ring-fuchsia-200", gradient: "from-fuchsia-400 to-purple-600", text: "text-fuchsia-700" },
};

const fallbackTheme = { chip: "bg-ink-100 text-ink-800", ring: "ring-ink-200", gradient: "from-ink-400 to-ink-600", text: "text-ink-700" };
export const themeFor = (trackId: string) => trackTheme[trackId] ?? fallbackTheme;

export function TrackIcon({ icon, className }: { icon: string; className?: string }) {
  const Icon = icons[icon] ?? BookOpen;
  return <Icon aria-hidden className={cn("h-5 w-5", className)} />;
}

/** Gradient tile containing a track's icon. */
export function TrackBadgeIcon({ trackId, icon, size = "md" }: { trackId: string; icon: string; size?: "sm" | "md" | "lg" }) {
  const t = themeFor(trackId);
  const dims = { sm: "h-8 w-8 rounded-lg", md: "h-11 w-11 rounded-xl", lg: "h-14 w-14 rounded-2xl" }[size];
  const iconDims = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-7 w-7" }[size];
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center bg-gradient-to-br text-white shadow-sm", t.gradient, dims)}>
      <TrackIcon icon={icon} className={iconDims} />
    </span>
  );
}
