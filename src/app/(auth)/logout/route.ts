import { NextResponse, type NextRequest } from "next/server";
import { destroySession } from "@/lib/auth";

async function handle(req: NextRequest) {
  await destroySession();
  return NextResponse.redirect(new URL("/", req.url), 303);
}

export const GET = handle;
export const POST = handle;
