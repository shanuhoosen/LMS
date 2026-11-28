import { handlePayfastItn } from "@/lib/payments/payfast-itn";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * PayFast ITN endpoint. PayFast retries until it receives HTTP 200, so we always
 * answer 200 (even for rejected notifications, which are logged) to avoid retry storms.
 */
export async function POST(req: Request) {
  try {
    const body = await req.text();
    const result = await handlePayfastItn(body);
    if (!result.ok) console.warn(`[payfast-itn] not applied: ${result.message}`, { orderId: result.orderId });
  } catch (e) {
    console.error("[payfast-itn] error while processing", e);
  }
  return new Response("OK", { status: 200, headers: { "Content-Type": "text/plain" } });
}
