/** Ilustración estática (SVG) de tres viales de laboratorio genéricos. Sirve como fallback del 3D. */
export function VialsStatic({ className = "" }: { className?: string }) {
  const vial = (x: number, y: number, h: number, liquid: number, tint: string, k: string) => (
    <g key={k} transform={`translate(${x} ${y})`}>
      <ellipse cx="45" cy={h + 22} rx="52" ry="9" fill="#000" opacity=".45" />
      {/* cuello y tapa metálica */}
      <rect x="18" y="-34" width="54" height="34" rx="5" fill={`url(#cap)`} />
      <rect x="18" y="-34" width="54" height="5" rx="2" fill="#fff" opacity=".35" />
      <rect x="24" y="0" width="42" height="12" fill="#cfe9f3" opacity=".25" />
      {/* cuerpo de vidrio */}
      <path d={`M10 12 h70 a6 6 0 0 1 6 6 v${h - 12} a14 14 0 0 1 -14 14 h-54 a14 14 0 0 1 -14 -14 v-${h - 12} a6 6 0 0 1 6 -6z`} fill="url(#glass)" stroke="#dff6ff" strokeOpacity=".35" />
      <path d={`M6 ${h - liquid} h78 v${liquid - 6} a14 14 0 0 1 -14 14 h-50 a14 14 0 0 1 -14 -14z`} fill={tint} opacity=".55" />
      <ellipse cx="45" cy={h - liquid} rx="39" ry="3.5" fill="#fff" opacity=".35" />
      <rect x="16" y="20" width="6" height={h - 30} rx="3" fill="#fff" opacity=".42" />
      <rect x="70" y="26" width="3" height={h - 60} rx="1.5" fill="#fff" opacity=".2" />
      <rect x="12" y={h * 0.38} width="66" height={h * 0.26} fill="#F5F8FC" opacity=".08" />
      <text x="45" y={h * 0.53} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="2" fill="#F5F8FC" opacity=".55">PMX·{k}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 420 420" className={className} role="img" aria-label="Ilustración de tres viales de laboratorio genéricos con estructuras moleculares de fondo">
      <defs>
        <linearGradient id="glass" x1="0" x2="1">
          <stop offset="0" stopColor="#bfe7ff" stopOpacity=".22" />
          <stop offset=".45" stopColor="#ffffff" stopOpacity=".05" />
          <stop offset="1" stopColor="#bfe7ff" stopOpacity=".18" />
        </linearGradient>
        <linearGradient id="cap" x1="0" x2="1">
          <stop offset="0" stopColor="#5d6b7d" />
          <stop offset=".3" stopColor="#e7edf5" />
          <stop offset=".55" stopColor="#8796a8" />
          <stop offset="1" stopColor="#3b4656" />
        </linearGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#38D9C5" stopOpacity=".28" /><stop offset="1" stopColor="#38D9C5" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="210" cy="210" r="200" fill="url(#halo)" />
      <g stroke="#F5F8FC" strokeOpacity=".18" fill="none">
        <path d="M40 90 l40 -22 l40 22 v46 l-40 22 l-40 -22z" />
        <path d="M300 60 l30 -17 l30 17 v34 l-30 17 l-30 -17z" />
        <line x1="120" y1="136" x2="160" y2="160" />
      </g>
      <g fill="#38D9C5"><circle cx="80" cy="68" r="4" /><circle cx="330" cy="43" r="3" /><circle cx="160" cy="160" r="3" fill="#4F8BFF" /></g>
      {vial(70, 150, 170, 80, "#38D9C5", "01")}
      {vial(170, 110, 210, 120, "#4F8BFF", "02")}
      {vial(270, 170, 150, 60, "#7ee8da", "03")}
    </svg>
  );
}
