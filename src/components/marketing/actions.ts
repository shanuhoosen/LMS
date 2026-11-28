"use server";
// OWNER: marketing workstream. Server actions for marketing forms.
import { createLead, leadSchema, fieldErrors } from "./leads";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

function values(fd: FormData, keys: string[]) {
  const out: Record<string, string> = {};
  for (const k of keys) out[k] = String(fd.get(k) ?? "");
  return out;
}

async function handle(kind: "TEAM_ENQUIRY" | "CONTACT" | "NEWSLETTER", keys: string[], fd: FormData, success: string): Promise<FormState> {
  const v = values(fd, [...keys, "website"]);
  const parsed = leadSchema.safeParse({ kind, ...v });
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    if (errors.website) return { status: "success", message: success }; // bot: pretend success, store nothing
    return { status: "error", message: "Please check the highlighted fields.", errors, values: v };
  }
  try {
    await createLead(parsed.data);
  } catch (e) {
    console.error("[leads] failed to save lead", e);
    return { status: "error", message: "Something went wrong on our side. Please try again in a moment.", values: v };
  }
  return { status: "success", message: success };
}

export async function subscribeNewsletter(_prev: FormState, fd: FormData): Promise<FormState> {
  return handle("NEWSLETTER", ["email"], fd, "You're subscribed. Look out for practical business-acumen ideas in your inbox.");
}

export async function submitTeamEnquiry(_prev: FormState, fd: FormData): Promise<FormState> {
  return handle("TEAM_ENQUIRY", ["name", "email", "company", "teamSize", "message"], fd, "Thanks, your enquiry is in. We'll get back to you shortly.");
}

export async function submitContact(_prev: FormState, fd: FormData): Promise<FormState> {
  return handle("CONTACT", ["name", "email", "message"], fd, "Thanks for getting in touch. We'll get back to you shortly.");
}
