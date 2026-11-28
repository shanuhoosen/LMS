"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/** Re-renders the server page every `intervalMs` until `maxAttempts`, then shows the fallback. */
export function AutoRefresh({ intervalMs = 3000, maxAttempts = 20, children, fallback }: { intervalMs?: number; maxAttempts?: number; children: React.ReactNode; fallback: React.ReactNode }) {
  const router = useRouter();
  const [attempts, setAttempts] = useState(0);
  useEffect(() => {
    if (attempts >= maxAttempts) return;
    const t = setTimeout(() => {
      router.refresh();
      setAttempts((a) => a + 1);
    }, intervalMs);
    return () => clearTimeout(t);
  }, [attempts, intervalMs, maxAttempts, router]);
  return <>{attempts >= maxAttempts ? fallback : children}</>;
}
