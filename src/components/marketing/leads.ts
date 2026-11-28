// OWNER: marketing workstream. Shared lead validation + persistence (server actions and /api/leads).
import "server-only";
import { z } from "zod";
import { db } from "@/lib/db";

const name = z.string().trim().min(2, "Please enter your name.").max(120, "That name is too long.");
const email = z.string().trim().toLowerCase().email("Please enter a valid email address.").max(200);
/** Honeypot: real people never fill this hidden field. */
const honeypot = z.string().max(0).optional().or(z.literal(""));

export const teamEnquirySchema = z.object({
  kind: z.literal("TEAM_ENQUIRY"),
  name,
  email,
  company: z.string().trim().min(2, "Please enter your organisation's name.").max(160),
  teamSize: z.coerce.number({ invalid_type_error: "Please enter a number." }).int("Please enter a whole number.").min(1, "Team size must be at least 1.").max(100000),
  message: z.string().trim().max(4000, "Please keep your message under 4,000 characters.").optional().default(""),
  website: honeypot,
});

export const contactSchema = z.object({
  kind: z.literal("CONTACT"),
  name,
  email,
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(4000, "Please keep your message under 4,000 characters."),
  website: honeypot,
});

export const newsletterSchema = z.object({
  kind: z.literal("NEWSLETTER"),
  name: z.string().trim().max(120).optional(),
  email,
  website: honeypot,
});

export const leadSchema = z.discriminatedUnion("kind", [teamEnquirySchema, contactSchema, newsletterSchema]);
export type LeadInput = z.infer<typeof leadSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Persist a validated lead. Silently drops bot submissions (honeypot filled is rejected by schema). */
export async function createLead(input: LeadInput) {
  switch (input.kind) {
    case "TEAM_ENQUIRY":
      return db.lead.create({
        data: { kind: input.kind, name: input.name, email: input.email, company: input.company, teamSize: input.teamSize, message: input.message || null },
      });
    case "CONTACT":
      return db.lead.create({ data: { kind: input.kind, name: input.name, email: input.email, message: input.message } });
    case "NEWSLETTER": {
      // Avoid duplicate newsletter rows for the same address.
      const existing = await db.lead.findFirst({ where: { kind: "NEWSLETTER", email: input.email } });
      if (existing) return existing;
      return db.lead.create({ data: { kind: input.kind, name: input.name || null, email: input.email } });
    }
  }
}
