"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { markOrderPaid } from "@/lib/commerce/orders";
import { isMockEnabled } from "@/lib/payments";

const idSchema = z.string().min(1).max(64);

async function loadOwnPendingOrder(fd: FormData) {
  if (!isMockEnabled()) throw new Error("Mock payments are disabled.");
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const id = idSchema.parse(fd.get("order"));
  const order = await db.order.findUnique({ where: { id } });
  if (!order || order.userId !== user.id) throw new Error("Order not found.");
  return order;
}

export async function mockPaySuccess(fd: FormData) {
  const order = await loadOwnPendingOrder(fd);
  if (order.status === "PENDING") {
    await markOrderPaid(order.id, { providerRef: `MOCK-${Date.now().toString(36).toUpperCase()}` });
  }
  redirect(`/checkout/success?order=${order.id}`);
}

export async function mockPayFail(fd: FormData) {
  const order = await loadOwnPendingOrder(fd);
  await db.order.updateMany({ where: { id: order.id, status: "PENDING" }, data: { status: "FAILED" } });
  redirect(`/checkout/success?order=${order.id}`);
}
