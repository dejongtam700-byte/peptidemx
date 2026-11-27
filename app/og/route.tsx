import { ImageResponse } from "next/og";


/** Imagen social dinámica 1200×630 por página: /og?title=…&eyebrow=… */
export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") || "PeptideMX").slice(0, 120);
  const eyebrow = (searchParams.get("eyebrow") || "PeptideMX").slice(0, 40);
  const beads = Array.from({ length: 13 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#070D17", padding: 72, color: "#F5F8FC", position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 620, height: 620, borderRadius: 999, background: "radial-gradient(circle, rgba(56,217,197,0.28), rgba(7,13,23,0) 70%)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600, letterSpacing: -1 }}>
          <div style={{ width: 26, height: 26, borderRadius: 99, background: "#38D9C5", display: "flex" }} />
          <div style={{ display: "flex" }}>Peptide<span style={{ color: "#38D9C5" }}>MX</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 940 }}>
          <div style={{ fontSize: 22, letterSpacing: 5, textTransform: "uppercase", color: "#38D9C5", display: "flex" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 58 : 72, lineHeight: 1.04, fontWeight: 700, letterSpacing: -2.5, display: "flex" }}>{title}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 10 }}>
            {beads.map((b) => (
              <div key={b} style={{ width: 22, height: 22, borderRadius: 99, border: "2px solid", borderColor: b % 3 === 0 ? "#4F8BFF" : "#38D9C5", background: b % 3 === 0 ? "rgba(79,139,255,.35)" : "rgba(56,217,197,.35)", marginTop: Math.round(Math.sin(b / 1.6) * 14) + 14, display: "flex" }} />
            ))}
          </div>
          <div style={{ fontSize: 20, color: "#94A3B8", display: "flex" }}>Información científica · México</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
