import "server-only";
import type { Prisma } from "@prisma/client";
import { ORDER_STATUSES, LEAD_KINDS } from "./admin";

export function orderWhere(params: { status?: string; q?: string }): Prisma.OrderWhereInput {
  const status = ORDER_STATUSES.find((s) => s === params.status);
  const q = (params.q ?? "").trim().slice(0, 100);
  return {
    ...(status ? { status } : {}),
    ...(q
      ? { OR: [{ id: q }, { providerRef: q }, { couponCode: q.toUpperCase() }, { orgName: { contains: q } }, { user: { email: { contains: q.toLowerCase() } } }, { user: { name: { contains: q } } }] }
      : {}),
  };
}

export function leadWhere(params: { kind?: string; q?: string }): Prisma.LeadWhereInput {
  const kind = LEAD_KINDS.find((k) => k === params.kind);
  const q = (params.q ?? "").trim().slice(0, 100);
  return {
    ...(kind ? { kind } : {}),
    ...(q ? { OR: [{ email: { contains: q.toLowerCase() } }, { name: { contains: q } }, { company: { contains: q } }] } : {}),
  };
}
