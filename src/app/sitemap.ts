// OWNER: marketing workstream.
import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { listCourses } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();
  const pages: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/courses", priority: 0.9, freq: "weekly" },
    { path: "/pricing", priority: 0.8, freq: "monthly" },
    { path: "/teams", priority: 0.8, freq: "monthly" },
    { path: "/about", priority: 0.5, freq: "monthly" },
    { path: "/faq", priority: 0.5, freq: "monthly" },
    { path: "/contact", priority: 0.4, freq: "yearly" },
    { path: "/legal/terms", priority: 0.2, freq: "yearly" },
    { path: "/legal/privacy", priority: 0.2, freq: "yearly" },
    { path: "/legal/refunds", priority: 0.2, freq: "yearly" },
  ];
  return [
    ...pages.map((p) => ({ url: `${base}${p.path}`, lastModified: now, changeFrequency: p.freq, priority: p.priority })),
    ...listCourses().map((c) => ({ url: `${base}/courses/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
