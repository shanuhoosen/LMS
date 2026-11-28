import "server-only";
import { getCurrentUser, type SessionUser } from "@/lib/auth";

/** For route handlers: the admin user, or null (respond 401/403 yourself). */
export async function getAdminOrNull(): Promise<SessionUser | null> {
  const u = await getCurrentUser();
  return u && u.role === "ADMIN" ? u : null;
}

export const ADMIN_PAGE_SIZE = 25;

export const ORDER_STATUSES = ["PENDING", "PAID", "FAILED", "CANCELLED", "REFUNDED"] as const;
export const LEAD_KINDS = ["TEAM_ENQUIRY", "CONTACT", "NEWSLETTER"] as const;
