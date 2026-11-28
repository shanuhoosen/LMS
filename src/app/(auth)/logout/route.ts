import { NextResponse, type NextRequest } from "next/server";
import { destroySession } from "@/lib/auth";
import { safeNext } from "@/lib/learn/safe-next";

async function handle(req: NextRequest) {
  await destroySession();
  const next = safeNext(req.nextUrl.searchParams.get("next"), "/");
  return NextResponse.redirect(new URL(next, req.url), 303);
}

export const GET = handle;
export const POST = handle;
