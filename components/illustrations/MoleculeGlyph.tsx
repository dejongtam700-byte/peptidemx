import type { Molecule } from "@/content/types";

type Mod = Molecule["illustration"]["mod"];
type Accent = Molecule["illustration"]["accent"];

const COLORS = { teal: "#38D9C5", blue: "#4F8BFF", ink: "#F5F8FC" };

/**
 * Ilustración científica procedural. Codifica datos reales: número de residuos del péptido y
 * el tipo de modificación química (ácido graso, cobre, DAC, acetilo). Es una representación
 * simplificada — no una estructura tridimensional real.
 */
export function MoleculeGlyph({
  id,
  residues,
  mod,
  accent = "teal",
  className = "",
  showLabels = true,
  title,
  modAt,
}: {
  id: string;
  residues: number;
  mod: Mod;
  accent?: Accent;
  className?: string;
  showLabels?: boolean;
  title?: string;
  modAt?: number;
}) {
  const W = 400, H = 300;
  const n = residues;
  const pts: { x: number; y: number; z: number; i: number }[] = [];
  if (n <= 3) {
    const cx = 200, cy = 150, R = 72;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      pts.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), z: 1, i });
    }
  } else {
    const turns = Math.max(1, n / 11);
    const left = mod === "dac" ? 40 : 52;
    const right = mod === "dac" ? 280 : 348;
    const amp = n <= 7 ? 46 : 62;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const ph = 2 * Math.PI * turns * t;
      pts.push({ x: left + (right - left) * t, y: 150 + amp * Math.sin(ph), z: Math.cos(ph), i });
    }
  }
  const baseR = n <= 3 ? 24 : n <= 5 ? 19 : n <= 7 ? 16 : n <= 15 ? 11 : 7.4;
  const colorFor = (i: number) => {
    if (accent === "teal") return COLORS.teal;
    if (accent === "blue") return COLORS.blue;
    return i % 3 === 0 ? COLORS.blue : COLORS.teal;
  };
  const path = pts.map((p, k) => `${k ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + (n <= 3 ? " Z" : "");
  const sorted = [...pts].sort((a, b) => a.z - b.z);
  const anchor = pts[Math.min(n - 1, Math.max(0, Math.round((modAt ?? 0.66) * (n - 1))))];
  const last = pts[n - 1];
  const g = `mg-${id}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={title ?? `Representación simplificada de un péptido de ${n} aminoácidos`}>
      <defs>
        <radialGradient id={`${g}-bead`} cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".05" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </radialGradient>
        <radialGradient id={`${g}-glow`}>
          <stop offset="0" stopColor={accent === "blue" ? COLORS.blue : COLORS.teal} stopOpacity=".35" />
          <stop offset="1" stopColor={accent === "blue" ? COLORS.blue : COLORS.teal} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${g}-bb`} x1="0" x2="1">
          <stop offset="0" stopColor={COLORS.ink} stopOpacity=".15" />
          <stop offset=".5" stopColor={COLORS.ink} stopOpacity=".45" />
          <stop offset="1" stopColor={COLORS.ink} stopOpacity=".15" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="150" rx="190" ry="120" fill={`url(#${g}-glow)`} />
      {/* rejilla técnica */}
      <g stroke={COLORS.ink} strokeOpacity=".06">
        {[60, 120, 180, 240].map((y) => <line key={y} x1="0" x2={W} y1={y} y2={y} />)}
        {[80, 160, 240, 320].map((x) => <line key={x} y1="0" y2={H} x1={x} x2={x} />)}
      </g>

      {mod === "dac" && (
        <g>
          <ellipse cx="338" cy="150" rx="52" ry="64" fill={COLORS.blue} fillOpacity=".12" stroke={COLORS.blue} strokeOpacity=".5" strokeDasharray="3 4" />
          <path d={`M${last.x} ${last.y} C ${last.x + 20} ${last.y}, 270 150, 290 150`} stroke={COLORS.ink} strokeOpacity=".5" strokeWidth="1.5" fill="none" />
          <rect x="283" y="143" width="14" height="14" transform="rotate(45 290 150)" fill={COLORS.teal} />
          {showLabels && <text x="338" y="154" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill={COLORS.ink} fillOpacity=".7">albúmina</text>}
          {showLabels && <text x="290" y="128" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill={COLORS.teal}>DAC</text>}
        </g>
      )}

      <path d={path} stroke={`url(#${g}-bb)`} strokeWidth={n <= 7 ? 3 : 2} fill="none" strokeLinejoin="round" />

      {mod === "cobre" && (
        <g>
          {pts.map((p) => <line key={p.i} x1="200" y1="150" x2={p.x} y2={p.y} stroke="#E8A866" strokeOpacity=".6" strokeDasharray="2 4" />)}
          <circle cx="200" cy="150" r="30" fill="#E8A866" fillOpacity=".12" />
          <circle cx="200" cy="150" r="14" fill="#C9844A" />
          <circle cx="200" cy="150" r="14" fill={`url(#${g}-bead)`} />
          {showLabels && <text x="200" y="154" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="#070D17">Cu</text>}
        </g>
      )}

      {mod === "acido-graso" && (
        <g>
          {(() => {
            const seg = 8, len = 11;
            let d = `M${anchor.x} ${anchor.y}`;
            let x = anchor.x, y = anchor.y - 6;
            const up = anchor.y > 150 ? 1 : -1;
            for (let k = 0; k < seg; k++) {
              x += k % 2 ? len * 0.85 : -len * 0.85;
              y -= up * len * 0.95;
              d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
            }
            return (
              <>
                <path d={d} stroke={COLORS.ink} strokeOpacity=".55" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
              </>
            );
          })()}
        </g>
      )}

      {sorted.map((p) => {
        const s = n <= 3 ? 1 : 0.72 + 0.28 * ((p.z + 1) / 2);
        const r = baseR * s;
        const c = colorFor(p.i);
        const op = n <= 3 ? 1 : 0.45 + 0.55 * ((p.z + 1) / 2);
        return (
          <g key={p.i} opacity={op}>
            <circle cx={p.x} cy={p.y} r={r} fill="#0B1422" stroke={c} strokeWidth={n > 15 ? 1.2 : 1.6} />
            <circle cx={p.x} cy={p.y} r={r * 0.62} fill={c} fillOpacity=".85" />
            <circle cx={p.x} cy={p.y} r={r * 0.62} fill={`url(#${g}-bead)`} />
          </g>
        );
      })}

      {mod === "acetil" && pts[0] && (
        <g>
          <rect x={pts[0].x - 30} y={pts[0].y - 9} width="18" height="18" rx="3" fill="none" stroke={COLORS.ink} strokeOpacity=".6" />
          {showLabels && <text x={pts[0].x - 21} y={pts[0].y + 4} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill={COLORS.ink}>Ac</text>}
        </g>
      )}

      {showLabels && (
        <g fontFamily="var(--font-mono)" fontSize="9" fill={COLORS.ink} fillOpacity=".5" letterSpacing="1.2">
          <text x="14" y={H - 14}>N = {n} AA{mod === "acido-graso" ? " · + ÁCIDO GRASO" : mod === "cobre" ? " · + CU²⁺" : mod === "acetil" ? " · ACETILADO" : ""}</text>
          <text x={W - 14} y={H - 14} textAnchor="end">REPRESENTACIÓN SIMPLIFICADA</text>
        </g>
      )}
    </svg>
  );
}
