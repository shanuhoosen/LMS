// OWNER: marketing workstream. Default social sharing image.
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { listCourses, tracks } from "@/lib/catalog";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const courses = listCourses();
  const hours = courses.reduce((n, c) => n + c.hours, 0);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0b0f1a 0%, #141a2b 55%, #2e3b5a 100%)",
          color: "white",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: -160, right: -120, width: 560, height: 560, borderRadius: 9999, background: "radial-gradient(circle, rgba(245,133,11,0.45), rgba(245,133,11,0) 70%)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#1f2840", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 7, padding: 12 }}>
            <div style={{ width: 10, height: 18, borderRadius: 3, background: "#6f80a5" }} />
            <div style={{ width: 10, height: 28, borderRadius: 3, background: "#c9d1e1" }} />
            <div style={{ width: 10, height: 40, borderRadius: 3, background: "#f5850b" }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>Understand the business.</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: "#fba324" }}>Multiply your impact.</div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 28, color: "#c9d1e1", fontFamily: "sans-serif" }}>
          <span>{courses.length} courses</span>
          <span>{tracks.length} tracks</span>
          <span>{hours}+ hours</span>
          <span>Certificates</span>
        </div>
      </div>
    ),
    size,
  );
}
