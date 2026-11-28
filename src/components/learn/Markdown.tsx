import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

/** Server-rendered GitHub-flavoured markdown inside Tailwind typography. */
export function Markdown({ children, className, size = "base" }: { children: string; className?: string; size?: "sm" | "base" | "lg" }) {
  return (
    <div
      className={cn(
        "prose prose-slate max-w-none prose-headings:font-display prose-headings:text-ink-950 prose-p:text-ink-800 prose-li:text-ink-800",
        "prose-strong:text-ink-950 prose-a:font-medium prose-a:text-brand-700 prose-table:block prose-table:overflow-x-auto",
        size === "sm" && "prose-sm",
        size === "lg" && "sm:prose-lg",
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{ a: ({ node: _n, ...props }) => <a {...props} target={props.href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" /> }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
