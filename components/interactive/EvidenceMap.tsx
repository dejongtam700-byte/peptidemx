import Link from "next/link";
import { molecules } from "@/content/molecules";
import type { EvidenceLevel } from "@/content/types";

const STAGES: { key: EvidenceLevel[]; label: string }[] = [
  { key: ["preclinico", "cosmetico"], label: "Preclínico / cosmético" },
  { key: ["clinico-temprano"], label: "Clínico temprano" },
  { key: ["fase-3"], label: "Fase 3" },
  { key: ["aprobado"], label: "Aprobado" },
];

/** Mapa de clasificación: tamaño de la molécula (eje Y, escala log) frente a madurez de la evidencia (eje X). */
export function EvidenceMap({ tone = "light" }: { tone?: "light" | "dark" }) {
  const W = 760, H = 420, L = 70, R = 30, T = 30, B = 60;
  const ink = tone === "light" ? "#0B1422" : "#F5F8FC";
  const muted = tone === "light" ? "#475569" : "#94A3B8";
  const y = (aa: number) => T + (H - T - B) * (1 - (Math.log(aa) - Math.log(2)) / (Math.log(60) - Math.log(2)));
  const colW = (W - L - R) / STAGES.length;
  const placed = molecules.map((m) => {
    const si = STAGES.findIndex((s) => s.key.includes(m.evidenceLevel));
    const same = molecules.filter((o) => STAGES.findIndex((s) => s.key.includes(o.evidenceLevel)) === si);
    const k = same.indexOf(m);
    const x = L + colW * si + colW * ((k + 1) / (same.length + 1));
    return { m, x, y: y(m.illustration.residues) };
  });
  return (
    <figure className="w-full">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="min-w-[38rem] w-full" role="img" aria-labelledby="em-title em-desc">
          <title id="em-title">Mapa de clasificación de las moléculas del catálogo</title>
          <desc id="em-desc">{placed.map((p) => `${p.m.name}: ${p.m.illustration.residues} aminoácidos, ${p.m.researchStatus}`).join(". ")}</desc>
          {STAGES.map((s, i) => (
            <g key={s.label}>
              <rect x={L + colW * i} y={T} width={colW} height={H - T - B} fill={i === 3 ? "#38D9C5" : ink} opacity={i === 3 ? 0.07 : i % 2 ? 0.025 : 0} />
              <text x={L + colW * i + colW / 2} y={H - B + 28} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="1" fill={muted}>{s.label.toUpperCase()}</text>
            </g>
          ))}
          {[3, 5, 10, 20, 40].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={ink} strokeOpacity=".08" />
              <text x={L - 12} y={y(v) + 4} textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill={muted}>{v}</text>
            </g>
          ))}
          <text x="16" y={T + (H - T - B) / 2} transform={`rotate(-90 16 ${T + (H - T - B) / 2})`} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="1.2" fill={muted}>AMINOÁCIDOS (LOG)</text>
          <path d={`M${L} ${H - B} H${W - R}`} stroke={ink} strokeOpacity=".3" />
          <path d={`M${W - R - 8} ${H - B - 4} L${W - R} ${H - B} L${W - R - 8} ${H - B + 4}`} fill="none" stroke={ink} strokeOpacity=".3" />
          {placed.map(({ m, x, y: py }) => {
            const c = m.illustration.accent === "blue" ? "#4F8BFF" : m.illustration.accent === "mixed" ? "#4F8BFF" : "#38D9C5";
            const r = 7 + Math.sqrt(m.illustration.residues) * 1.6;
            return (
              <Link key={m.slug} href={`/peptidos/${m.slug}`} className="group">
                <circle cx={x} cy={py} r={r + 8} fill={c} opacity=".12" className="transition-opacity group-hover:opacity-30" />
                <circle cx={x} cy={py} r={r} fill={tone === "light" ? "#fff" : "#0B1422"} stroke={c} strokeWidth="2" />
                <circle cx={x} cy={py} r={r * 0.45} fill={c} />
                <text x={x} y={py - r - 10} textAnchor="middle" fontSize="13" fontWeight="600" fill={ink} className="group-hover:underline">{m.name}</text>
              </Link>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-4 text-xs" style={{ color: muted }}>Representación simplificada. El tamaño corresponde al número de aminoácidos del péptido (para TB-500 se muestra el fragmento de 7 aa). La posición horizontal refleja el nivel de evidencia más alto disponible, no la eficacia.</figcaption>
    </figure>
  );
}
