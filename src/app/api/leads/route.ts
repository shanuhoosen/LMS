// OWNER: marketing workstream. POST JSON { kind: "TEAM_ENQUIRY" | "CONTACT" | "NEWSLETTER", ... } to capture a lead.
import { NextResponse } from "next/server";
import { createLead, leadSchema, fieldErrors } from "@/components/marketing/leads";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Request body must be valid JSON." }, { status: 400 });
  }
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    if (errors.website) return NextResponse.json({ ok: true }, { status: 201 }); // honeypot: drop silently
    return NextResponse.json({ ok: false, error: "Validation failed.", errors }, { status: 400 });
  }
  try {
    const lead = await createLead(parsed.data);
    return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
  } catch (e) {
    console.error("[api/leads] failed to save lead", e);
    return NextResponse.json({ ok: false, error: "Could not save your details. Please try again." }, { status: 500 });
  }
}
