"use client";
// OWNER: marketing workstream. Client forms backed by server actions in ./actions.
import { useActionState, useId, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, CircleCheck, Loader2 } from "lucide-react";
import { Button, Input, Label, Textarea, FormError } from "@/components/ui";
import { cn } from "@/lib/utils";
import { subscribeNewsletter, submitContact, submitTeamEnquiry, type FormState } from "./actions";

const initial: FormState = { status: "idle" };

function Submit({ children, className, size = "lg" }: { children: ReactNode; className?: string; size?: "md" | "lg" }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size={size} disabled={pending} className={className}>
      {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
      {pending ? "Sending…" : children}
    </Button>
  );
}

/** Hidden from people and assistive tech; bots tend to fill it. */
function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
    </div>
  );
}

function Field({ name, label, error, children, hint }: { name: string; label: string; error?: string; hint?: string; children: (props: { id: string; "aria-invalid"?: boolean; "aria-describedby"?: string }) => ReactNode }) {
  const id = useId() + name;
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {hint && !error && <p id={hintId} className="mt-1 text-xs text-ink-500">{hint}</p>}
      {error && <p id={errId} className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

function Success({ message, title }: { message?: string; title: string }) {
  return (
    <div role="status" className="rounded-2xl border border-teal-200 bg-teal-50 p-6 text-teal-900">
      <CircleCheck className="h-8 w-8 text-accent-600" aria-hidden />
      <p className="mt-3 font-display text-xl font-semibold">{title}</p>
      <p className="mt-1 text-sm">{message}</p>
    </div>
  );
}

const invalid = "border-red-400 focus:border-red-500 focus:ring-red-500/30";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [state, action] = useActionState(subscribeNewsletter, initial);
  if (state.status === "success") {
    return (
      <p role="status" className={cn("flex items-center gap-2 text-sm font-medium", dark ? "text-teal-300" : "text-teal-700")}>
        <CircleCheck className="h-4 w-4 shrink-0" aria-hidden /> {state.message}
      </p>
    );
  }
  const err = state.errors?.email ?? (state.status === "error" ? state.message : undefined);
  return (
    <form action={action} className="relative" noValidate>
      <Honeypot />
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.co.za"
          defaultValue={state.values?.email}
          aria-invalid={err ? true : undefined}
          aria-describedby={err ? "newsletter-err" : undefined}
          className={cn(dark && "!border-ink-700 !bg-ink-900 !text-white placeholder:!text-ink-400", err && invalid)}
        />
        <Submit size="md" className="shrink-0">Subscribe</Submit>
      </div>
      {err && <p id="newsletter-err" className="mt-2 text-xs font-medium text-red-400">{err}</p>}
    </form>
  );
}

export function TeamEnquiryForm({ defaultTeamSize }: { defaultTeamSize?: number }) {
  const [state, action] = useActionState(submitTeamEnquiry, initial);
  if (state.status === "success") return <Success title="Enquiry received" message={state.message} />;
  const e = state.errors ?? {};
  const v = state.values ?? {};
  return (
    <form action={action} className="relative space-y-4" noValidate>
      <Honeypot />
      {state.status === "error" && <FormError>{state.message}</FormError>}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Your name" error={e.name}>
          {(p) => <Input {...p} name="name" autoComplete="name" required defaultValue={v.name} className={cn(e.name && invalid)} />}
        </Field>
        <Field name="email" label="Work email" error={e.email}>
          {(p) => <Input {...p} name="email" type="email" autoComplete="email" required defaultValue={v.email} className={cn(e.email && invalid)} />}
        </Field>
        <Field name="company" label="Organisation" error={e.company}>
          {(p) => <Input {...p} name="company" autoComplete="organization" required defaultValue={v.company} className={cn(e.company && invalid)} />}
        </Field>
        <Field name="teamSize" label="Number of learners" error={e.teamSize}>
          {(p) => <Input {...p} name="teamSize" type="number" inputMode="numeric" min={1} required defaultValue={v.teamSize ?? (defaultTeamSize ? String(defaultTeamSize) : "")} className={cn(e.teamSize && invalid)} />}
        </Field>
      </div>
      <Field name="message" label="What would you like to achieve? (optional)" error={e.message} hint="For example: roles involved, timelines, or whether you need a quote or invoice.">
        {(p) => <Textarea {...p} name="message" rows={4} defaultValue={v.message} className={cn(e.message && invalid)} />}
      </Field>
      <Submit className="w-full sm:w-auto">Send enquiry <ArrowRight className="h-4 w-4" aria-hidden /></Submit>
      <p className="text-xs text-ink-500">We use your details only to respond to this enquiry. See our <a href="/legal/privacy" className="underline hover:text-ink-800">privacy policy</a>.</p>
    </form>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(submitContact, initial);
  if (state.status === "success") return <Success title="Message sent" message={state.message} />;
  const e = state.errors ?? {};
  const v = state.values ?? {};
  return (
    <form action={action} className="relative space-y-4" noValidate>
      <Honeypot />
      {state.status === "error" && <FormError>{state.message}</FormError>}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Your name" error={e.name}>
          {(p) => <Input {...p} name="name" autoComplete="name" required defaultValue={v.name} className={cn(e.name && invalid)} />}
        </Field>
        <Field name="email" label="Email" error={e.email}>
          {(p) => <Input {...p} name="email" type="email" autoComplete="email" required defaultValue={v.email} className={cn(e.email && invalid)} />}
        </Field>
      </div>
      <Field name="message" label="How can we help?" error={e.message}>
        {(p) => <Textarea {...p} name="message" rows={6} required defaultValue={v.message} className={cn(e.message && invalid)} />}
      </Field>
      <Submit className="w-full sm:w-auto">Send message <ArrowRight className="h-4 w-4" aria-hidden /></Submit>
      <p className="text-xs text-ink-500">We use your details only to respond to you. See our <a href="/legal/privacy" className="underline hover:text-ink-800">privacy policy</a>.</p>
    </form>
  );
}
