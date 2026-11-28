/** Append a one-off ?notice= or ?error= message to a path (read back by <Flash/>). */
export function withFlash(path: string, kind: "notice" | "error", message: string): string {
  const u = new URL(path, "http://local");
  u.searchParams.delete("notice");
  u.searchParams.delete("error");
  u.searchParams.set(kind, message);
  return u.pathname + u.search + u.hash;
}

/** Only allow same-site relative return paths. */
export function safeReturnPath(p: unknown, fallback: string): string {
  if (typeof p !== "string" || !p.startsWith("/") || p.startsWith("//") || p.includes("\\")) return fallback;
  return p;
}
