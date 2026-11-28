// OWNER: marketing workstream. Small presentational helpers for marketing pages.
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  return <p className={cn("text-xs font-semibold uppercase tracking-[0.16em]", dark ? "text-brand-300" : "text-brand-600", className)}>{children}</p>;
}

export function SectionHeading({ eyebrow, title, children, align = "left", dark, id }: { eyebrow?: string; title: ReactNode; children?: ReactNode; align?: "left" | "center"; dark?: boolean; id?: string }) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={cn("mt-3 text-3xl font-semibold leading-tight sm:text-4xl", dark ? "text-white" : "text-ink-950")}>{title}</h2>
      {children && <div className={cn("mt-4 text-lg leading-relaxed", dark ? "text-ink-300" : "text-ink-600")}>{children}</div>}
    </div>
  );
}

/** Marketing page hero used on inner pages. */
export function PageHero({ eyebrow, title, children, actions }: { eyebrow?: string; title: ReactNode; children?: ReactNode; actions?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-ink-100 bg-gradient-to-b from-ink-50 to-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(#c9d1e1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)] opacity-50" />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink-950 sm:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">{children}</div>}
        {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
      </div>
    </section>
  );
}

/** Accessible, zero-JS accordion item using <details>. */
export function AccordionItem({ summary, children, defaultOpen, className }: { summary: ReactNode; children: ReactNode; defaultOpen?: boolean; className?: string }) {
  return (
    <details className={cn("group border-b border-ink-100 last:border-b-0", className)} open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-ink-900 marker:hidden [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">{summary}</span>
        <ChevronDown className="h-5 w-5 shrink-0 text-ink-400 transition group-open:rotate-180" aria-hidden />
      </summary>
      <div className="pb-5 text-ink-600">{children}</div>
    </details>
  );
}

export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("prose prose-slate max-w-none prose-headings:font-display prose-a:text-brand-700 prose-strong:text-ink-900", className)}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  // Escape "<" so content can never close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
