import "server-only";

/**
 * Minimal email sender. With SMTP_HOST unset (dev), emails are logged to the console.
 * In production, wire an SMTP/Resend transport here. Keep the signature stable.
 */
export async function sendEmail(opts: { to: string; subject: string; text: string; html?: string }) {
  if (!process.env.SMTP_HOST) {
    console.log(`\n[email] To: ${opts.to}\n[email] Subject: ${opts.subject}\n${opts.text}\n`);
    return { ok: true, logged: true };
  }
  // Production transport intentionally left as an integration point (see README "Email").
  console.warn("[email] SMTP_HOST set but no transport implemented; logging instead.");
  console.log(`[email] To: ${opts.to} | ${opts.subject}\n${opts.text}`);
  return { ok: true, logged: true };
}
