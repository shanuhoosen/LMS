import "server-only";

/**
 * Transactional email.
 * - RESEND_API_KEY set → sends via Resend's HTTP API (no extra dependency).
 * - Otherwise → logs to the console (development).
 */
export async function sendEmail(opts: { to: string; subject: string; text: string; html?: string }) {
  const from = process.env.EMAIL_FROM ?? "Acumen Academy <onboarding@resend.dev>";
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(`\n[email] To: ${opts.to}\n[email] Subject: ${opts.subject}\n${opts.text}\n`);
    return { ok: true, logged: true };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [opts.to], subject: opts.subject, text: opts.text, html: opts.html ?? textToHtml(opts.text) }),
    });
    if (!res.ok) {
      console.error(`[email] Resend error ${res.status}: ${await res.text()}`);
      return { ok: false };
    }
    return { ok: true };
  } catch (err) {
    console.error("[email] send failed", err);
    return { ok: false };
  }
}

function textToHtml(text: string) {
  const esc = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const linked = esc.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1">$1</a>');
  return `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#141a2b">${linked.replace(/\n/g, "<br>")}</div>`;
}
