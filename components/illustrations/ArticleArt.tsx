import type { Illustration } from "@/lib/blog";
import { MoleculeGlyph } from "./MoleculeGlyph";

/** Ilustraciones abstractas para artículos; todas son representaciones conceptuales. */
export function ArticleArt({ kind, id, className = "" }: { kind: Illustration; id: string; className?: string }) {
  switch (kind) {
    case "chain":
      return <MoleculeGlyph id={id} residues={12} mod="ninguna" accent="mixed" className={className} showLabels={false} title="Cadena de aminoácidos (representación conceptual)" />;
    case "copper":
      return <MoleculeGlyph id={id} residues={3} mod="cobre" accent="teal" className={className} showLabels={false} title="Tripéptido coordinado con un ion de cobre (representación conceptual)" />;
    case "albumin":
      return <MoleculeGlyph id={id} residues={14} mod="dac" accent="blue" className={className} showLabels={false} title="Péptido unido a albúmina mediante un enlazador (representación conceptual)" />;
    case "receptor":
      return (
        <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Receptores en una membrana celular (representación conceptual)">
          <rect x="0" y="180" width="400" height="26" fill="#F5F8FC" opacity=".06" />
          <line x1="0" x2="400" y1="180" y2="180" stroke="#F5F8FC" strokeOpacity=".25" />
          <line x1="0" x2="400" y1="206" y2="206" stroke="#F5F8FC" strokeOpacity=".25" />
          {[{ x: 90, c: "#38D9C5" }, { x: 200, c: "#4F8BFF" }, { x: 310, c: "#F4B860" }].map((r, i) => (
            <g key={i}>
              <path d={`M${r.x - 18} 230 v-62 q0 -22 18 -22 q18 0 18 22 v62`} fill="none" stroke={r.c} strokeWidth="2.5" />
              <circle cx={r.x} cy={110 - (i % 2) * 18} r="13" fill={r.c} opacity=".9" />
              <line x1={r.x} x2={r.x} y1={123 - (i % 2) * 18} y2="146" stroke={r.c} strokeDasharray="2 3" />
            </g>
          ))}
        </svg>
      );
    case "trial":
      return (
        <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Fases de un ensayo clínico (representación conceptual)">
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={50 + i * 80} y={220 - (i + 1) * 40} width="52" height={(i + 1) * 40} rx="4" fill={i === 3 ? "#4F8BFF" : "#38D9C5"} opacity={0.35 + i * 0.18} />
              <text x={76 + i * 80} y="246" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="#F5F8FC" opacity=".6">F{i + 1}</text>
            </g>
          ))}
          <line x1="40" x2="370" y1="222" y2="222" stroke="#F5F8FC" strokeOpacity=".3" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Verificación regulatoria (representación conceptual)">
          <path d="M200 50 l90 32 v62 c0 56 -40 92 -90 108 c-50 -16 -90 -52 -90 -108 v-62z" fill="#38D9C5" fillOpacity=".08" stroke="#38D9C5" strokeOpacity=".7" strokeWidth="2" />
          <path d="M160 152 l28 28 l54 -60" fill="none" stroke="#F5F8FC" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "lens":
    default:
      return (
        <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Análisis de evidencia (representación conceptual)">
          {[90, 66, 42].map((r, i) => <circle key={r} cx="180" cy="140" r={r} fill="none" stroke={i === 2 ? "#38D9C5" : "#F5F8FC"} strokeOpacity={i === 2 ? 0.9 : 0.2} strokeWidth="2" />)}
          <line x1="245" y1="205" x2="310" y2="270" stroke="#4F8BFF" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );
  }
}
