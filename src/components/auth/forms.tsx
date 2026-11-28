"use client";

import Link from "next/link";
import { useActionState, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Eye, EyeOff, LoaderCircle, MailCheck } from "lucide-react";
import { Button, FormError, Input, Label } from "@/components/ui";
import { cn } from "@/lib/utils";
import { login, requestPasswordReset, resetPassword, signup, type FormState } from "@/lib/learn/auth-actions";
import { changePassword, updateName } from "@/lib/learn/account-actions";

export function SubmitButton({ children, pendingLabel, className }: { children: ReactNode; pendingLabel: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className={cn("w-full", className)} disabled={pending} aria-busy={pending}>
      {pending ? <><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> {pendingLabel}</> : children}
    </Button>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return <p id={id} className="mt-1.5 text-sm text-red-600">{children}</p>;
}

function Field({ id, label, error, hint, children }: { id: string; label: ReactNode; error?: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && !error && <div className="mt-1.5 text-xs text-ink-500">{hint}</div>}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

function PasswordInput({ id, name, autoComplete, error, onChange, required = true }: { id: string; name: string; autoComplete: string; error?: string; onChange?: (v: string) => void; required?: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input
        id={id} name={name} type={show ? "text" : "password"} autoComplete={autoComplete} required={required}
        aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined}
        className="pr-11" onChange={(e) => onChange?.(e.target.value)}
      />
      <button
        type="button" onClick={() => setShow((s) => !s)}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-ink-400 hover:text-ink-700"
        aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
      >
        {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
      </button>
    </div>
  );
}

function strength(pw: string): { score: number; label: string; hint: string } {
  if (!pw) return { score: 0, label: "", hint: "At least 8 characters. A short phrase works well." };
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (pw.length < 8) return { score: 1, label: "Too short", hint: `${8 - pw.length} more character${8 - pw.length === 1 ? "" : "s"} needed.` };
  if (s <= 2) return { score: 2, label: "Fair", hint: "Add length, numbers or symbols to make it stronger." };
  if (s <= 3) return { score: 3, label: "Good", hint: "Nice. A few more characters would make it even stronger." };
  return { score: 4, label: "Strong", hint: "Great password." };
}

function StrengthMeter({ value }: { value: string }) {
  const st = strength(value);
  const colours = ["bg-ink-100", "bg-red-500", "bg-brand-400", "bg-accent-500", "bg-accent-600"];
  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1" aria-hidden>
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors", i <= st.score ? colours[st.score] : "bg-ink-100")} />
        ))}
      </div>
      <p className="mt-1.5 text-xs text-ink-500">
        {st.label && <span className="font-semibold text-ink-700">{st.label}. </span>}
        {st.hint}
      </p>
    </div>
  );
}

const initial: FormState = {};

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(login, initial);
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next} />
      <FormError>{state.error}</FormError>
      <Field id="email" label="Email">
        <Input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} autoFocus />
      </Field>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <Label htmlFor="password" className="mb-0">Password</Label>
          <Link href="/forgot-password" className="text-sm font-medium text-brand-700 hover:underline">Forgot password?</Link>
        </div>
        <PasswordInput id="password" name="password" autoComplete="current-password" />
      </div>
      <SubmitButton pendingLabel="Signing in…">Log in</SubmitButton>
    </form>
  );
}

export function SignupForm({ next }: { next: string }) {
  const [state, action] = useActionState(signup, initial);
  const [pw, setPw] = useState("");
  const fe = state.fieldErrors ?? {};
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next} />
      <FormError>{state.error}</FormError>
      <Field id="name" label="Full name" error={fe.name} hint="This is how your name will appear on certificates.">
        <Input id="name" name="name" autoComplete="name" required defaultValue={state.values?.name} aria-invalid={!!fe.name} aria-describedby={fe.name ? "name-error" : undefined} />
      </Field>
      <Field id="email" label="Work or personal email" error={fe.email}>
        <Input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} aria-invalid={!!fe.email} aria-describedby={fe.email ? "email-error" : undefined} />
      </Field>
      <Field id="password" label="Password" error={fe.password}>
        <PasswordInput id="password" name="password" autoComplete="new-password" error={fe.password} onChange={setPw} />
        <StrengthMeter value={pw} />
      </Field>
      <div className="space-y-3 rounded-xl bg-ink-50 p-4">
        <label className="flex items-start gap-3 text-sm text-ink-700">
          <input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500" aria-invalid={!!fe.terms} aria-describedby={fe.terms ? "terms-error" : undefined} />
          <span>
            I agree to the <Link href="/legal/terms" className="font-medium text-brand-700 underline-offset-2 hover:underline" target="_blank">Terms of Service</Link> and{" "}
            <Link href="/legal/privacy" className="font-medium text-brand-700 underline-offset-2 hover:underline" target="_blank">Privacy Policy</Link>.
          </span>
        </label>
        <FieldError id="terms-error">{fe.terms}</FieldError>
        <label className="flex items-start gap-3 text-sm text-ink-700">
          <input type="checkbox" name="marketing" defaultChecked={state.values?.marketing === "on"} className="mt-0.5 h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500" />
          <span>Send me occasional learning tips and new-course announcements. Unsubscribe any time.</span>
        </label>
      </div>
      <SubmitButton pendingLabel="Creating your account…">Create account</SubmitButton>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action] = useActionState(requestPasswordReset, initial);
  if (state.message) {
    return (
      <div role="status" className="flex gap-3 rounded-xl bg-teal-50 p-4 text-sm text-teal-800">
        <MailCheck className="h-5 w-5 shrink-0" aria-hidden />
        <div>
          <p className="font-semibold">Check your inbox</p>
          <p className="mt-1">{state.message}</p>
        </div>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-5" noValidate>
      <FormError>{state.error}</FormError>
      <Field id="email" label="Email" error={state.fieldErrors?.email}>
        <Input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} autoFocus />
      </Field>
      <SubmitButton pendingLabel="Sending…">Send reset link</SubmitButton>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPassword, initial);
  const [pw, setPw] = useState("");
  const fe = state.fieldErrors ?? {};
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="token" value={token} />
      <FormError>
        {state.error && <>{state.error} <Link href="/forgot-password" className="font-semibold underline">Request a new link</Link></>}
      </FormError>
      <Field id="password" label="New password" error={fe.password}>
        <PasswordInput id="password" name="password" autoComplete="new-password" error={fe.password} onChange={setPw} />
        <StrengthMeter value={pw} />
      </Field>
      <Field id="confirm" label="Confirm new password" error={fe.confirm}>
        <PasswordInput id="confirm" name="confirm" autoComplete="new-password" error={fe.confirm} />
      </Field>
      <SubmitButton pendingLabel="Saving…">Set new password</SubmitButton>
    </form>
  );
}

function Success({ children }: { children?: string }) {
  if (!children) return null;
  return <p role="status" className="rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-800">{children}</p>;
}

export function UpdateNameForm({ name }: { name: string }) {
  const [state, action] = useActionState(updateName, initial);
  return (
    <form action={action} className="space-y-4" noValidate>
      <FormError>{state.error}</FormError>
      <Success>{state.message}</Success>
      <Field id="name" label="Full name" error={state.fieldErrors?.name} hint="Used on certificates you earn from now on.">
        <Input id="name" name="name" autoComplete="name" required defaultValue={state.values?.name ?? name} />
      </Field>
      <SubmitButton pendingLabel="Saving…" className="w-auto">Save name</SubmitButton>
    </form>
  );
}

export function ChangePasswordForm() {
  const [state, action] = useActionState(changePassword, initial);
  const [pw, setPw] = useState("");
  const fe = state.fieldErrors ?? {};
  return (
    <form action={action} className="space-y-4" noValidate key={state.message ?? "form"}>
      <FormError>{state.error}</FormError>
      <Success>{state.message}</Success>
      <Field id="current" label="Current password" error={fe.current}>
        <PasswordInput id="current" name="current" autoComplete="current-password" error={fe.current} />
      </Field>
      <Field id="new-password" label="New password" error={fe.password}>
        <PasswordInput id="new-password" name="password" autoComplete="new-password" error={fe.password} onChange={setPw} />
        <StrengthMeter value={pw} />
      </Field>
      <Field id="confirm" label="Confirm new password" error={fe.confirm}>
        <PasswordInput id="confirm" name="confirm" autoComplete="new-password" error={fe.confirm} />
      </Field>
      <SubmitButton pendingLabel="Updating…" className="w-auto">Change password</SubmitButton>
    </form>
  );
}
