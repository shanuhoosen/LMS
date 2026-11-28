import { db } from "@/lib/db";
import { getAdminOrNull } from "@/lib/commerce/admin";
import { orderWhere } from "@/lib/commerce/admin-queries";
import { productLabel } from "@/lib/commerce/orders";
import { csvResponse, toCsv } from "@/lib/commerce/csv";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await getAdminOrNull())) return new Response("Forbidden", { status: 403 });
  const sp = new URL(req.url).searchParams;
  const orders = await db.order.findMany({
    where: orderWhere({ status: sp.get("status") ?? undefined, q: sp.get("q") ?? undefined }),
    orderBy: { createdAt: "desc" },
    take: 50_000,
    include: { user: { select: { email: true, name: true } } },
  });
  const csv = toCsv(
    ["Order ID", "Created", "Paid", "Status", "Customer", "Email", "Product", "Item", "Seats", "Organisation", "Subtotal (ZAR)", "Discount (ZAR)", "Total (ZAR)", "Coupon", "Provider", "Provider ref"],
    orders.map((o) => [
      o.id, o.createdAt, o.paidAt, o.status, o.user.name, o.user.email, o.product, productLabel(o), o.seats, o.orgName,
      (o.subtotalCents / 100).toFixed(2), (o.discountCents / 100).toFixed(2), (o.amountCents / 100).toFixed(2), o.couponCode, o.provider, o.providerRef,
    ]),
  );
  return csvResponse(`orders-${new Date().toISOString().slice(0, 10)}.csv`, csv);
}
