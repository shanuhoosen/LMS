"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { Check, LoaderCircle, PenLine, Lock } from "lucide-react";
import { saveNote } from "@/lib/learn/actions";
import { Button } from "@/components/ui";

type Status = "idle" | "dirty" | "saving" | "saved" | "error";

export function ReflectionBlock({ prompt, slug, lessonId, blockKey, initial, signedIn, loginHref }: {
  prompt: string; slug: string; lessonId: string; blockKey: string; initial: string; signedIn: boolean; loginHref: string;
}) {
  const id = useId();
  const [value, setValue] = useState(initial);
  const [status, setStatus] = useState<Status>(initial ? "saved" : "idle");
  const [error, setError] = useState("");
  const [, start] = useTransition();
  const lastSaved = useRef(initial);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function save(body: string) {
    if (timer.current) clearTimeout(timer.current);
    if (body === lastSaved.current) { setStatus(body ? "saved" : "idle"); return; }
    setStatus("saving");
    start(async () => {
      const res = await saveNote({ slug, lessonId, key: blockKey, body });
      if (res.ok) { lastSaved.current = body; setStatus("saved"); setError(""); }
      else { setStatus("error"); setError(res.error); }
    });
  }

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return (
    <section className="not-prose rounded-2xl border border-ink-200 bg-gradient-to-b from-ink-50 to-white p-5 sm:p-6" aria-labelledby={`${id}-label`}>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-500">
        <PenLine className="h-4 w-4" aria-hidden /> Reflect
      </p>
      <label id={`${id}-label`} htmlFor={`${id}-ta`} className="mt-2 block font-display text-lg font-semibold text-ink-950">{prompt}</label>
      {signedIn ? (
        <>
          <textarea
            id={`${id}-ta`} value={value} rows={5} maxLength={10000}
            onChange={(e) => {
              const v = e.target.value; setValue(v); setStatus("dirty");
              if (timer.current) clearTimeout(timer.current);
              timer.current = setTimeout(() => save(v), 1500);
            }}
            onBlur={() => save(value)}
            placeholder="Write a few sentences. Only you can see this."
            className="mt-3 w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          />
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-sm" aria-live="polite">
              {status === "saving" && <span className="inline-flex items-center gap-1.5 text-ink-500"><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> Saving…</span>}
              {status === "saved" && <span className="inline-flex items-center gap-1.5 font-medium text-teal-700"><Check className="h-4 w-4" aria-hidden /> Saved</span>}
              {status === "dirty" && <span className="text-ink-400">Unsaved changes</span>}
              {status === "error" && <span role="alert" className="text-red-600">{error || "Couldn't save. Please try again."}</span>}
            </p>
            <Button type="button" size="sm" variant="secondary" onClick={() => save(value)} disabled={status === "saving" || status === "saved"}>Save</Button>
          </div>
        </>
      ) : (
        <div className="mt-3 flex flex-col gap-3 rounded-xl border border-dashed border-ink-300 bg-white p-4 text-sm text-ink-600 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2"><Lock className="h-4 w-4 text-ink-400" aria-hidden /> Sign in to write and save your private reflections.</p>
          <Link href={loginHref} className="font-semibold text-brand-700 hover:underline">Sign in</Link>
        </div>
      )}
    </section>
  );
}
