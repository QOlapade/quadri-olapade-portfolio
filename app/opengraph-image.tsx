import { ImageResponse } from "next/og";

export const alt = "Quadri Olapade | The Systems Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", background: "#080d16", color: "#f5f7fb", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 84, height: 84, border: "3px solid #3478ed", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, fontWeight: 700 }}>
            Q<span style={{ color: "#83b3ff" }}>O</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 26, letterSpacing: 3 }}>
            <span>QUADRI OLAPADE</span>
            <span style={{ fontSize: 18, color: "#8795a8", marginTop: 6 }}>THE SYSTEMS BUILDER</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 600 }}>I build systems that make</div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, fontWeight: 600 }}><span style={{ color: "#83b3ff" }}>complex</span><span style={{ marginLeft: 20 }}>problems solvable.</span></div>
        </div>
        <div style={{ fontSize: 22, color: "#9aa8bb", letterSpacing: 2 }}>AGRICULTURE · FOOD · HEALTHCARE · INFRASTRUCTURE · APPLIED AI</div>
      </div>
    ),
    size,
  );
}
