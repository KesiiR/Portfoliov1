import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";
import { contourPaths } from "@/components/decor/contour";

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const dir = path.join(process.cwd(), "assets", "fonts");
  const [regular, semibold] = await Promise.all([
    fs.readFile(path.join(dir, "FamiljenGrotesk-Regular.ttf")),
    fs.readFile(path.join(dir, "FamiljenGrotesk-SemiBold.ttf")),
  ]);
  return [
    { name: "Familjen Grotesk", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Familjen Grotesk", data: semibold, weight: 600 as const, style: "normal" as const },
  ];
}

/** Blush card with contour lines, the RY mark, a kicker, a title and a footer line. */
export async function ogImage({ kicker, title, footer, tint = "#FCEEEB" }: { kicker: string; title: string; footer: string; tint?: string }) {
  const paths = contourPaths(760, 630, 18, 1.3);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: tint, position: "relative", fontFamily: "Familjen Grotesk", color: "#1E1716" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 720, height: 720, borderRadius: 9999, background: "radial-gradient(circle, rgba(254,110,104,0.22) 0%, rgba(254,110,104,0.1) 35%, rgba(254,110,104,0) 68%)" }} />
        <svg width="760" height="630" viewBox="0 0 760 630" style={{ position: "absolute", right: 0, top: 0 }}>
          {paths.map((p, i) => (
            <path key={i} d={p.d} fill="none" stroke="#FE6E68" strokeWidth="1.2" strokeOpacity="0.4" />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 64, height: 64, borderRadius: 12, background: "#FE6E68", color: "#1F1716", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 27, fontWeight: 600, letterSpacing: -0.6 }}>RY</div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 400, color: "#6A5D5B" }}>{kicker}</div>
          </div>
          <div style={{ display: "flex", fontSize: title.length > 28 ? 76 : 96, fontWeight: 600, letterSpacing: -3, lineHeight: 0.95, maxWidth: 900 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 28, color: "#B83434" }}>{footer}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
