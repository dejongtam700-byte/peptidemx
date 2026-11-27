"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const RECEPTORS = [
  { key: "glp1", label: "GLP-1R", color: "#38D9C5", effect: "Insulina dependiente de glucosa · menos glucagón · saciedad" },
  { key: "gip", label: "GIPR", color: "#4F8BFF", effect: "Insulina dependiente de glucosa · tejido adiposo" },
  { key: "gcg", label: "GCGR", color: "#F4B860", effect: "Gasto energético · oxidación de grasa hepática" },
] as const;

const MODES = [
  { id: "simple", tab: "Agonista GLP-1", name: "Semaglutida", href: "/peptidos/semaglutida", active: ["glp1"], status: "Aprobada", text: "Una molécula, un receptor. Imita a la hormona GLP-1 con una vida media de alrededor de una semana." },
  { id: "dual", tab: "Agonista dual", name: "Tirzepatida", href: "/peptidos/tirzepatida", active: ["glp1", "gip"], status: "Aprobada", text: "Una sola molécula reconoce dos receptores de incretinas: GIP y GLP-1." },
  { id: "triple", tab: "Agonista triple", name: "Retatrutida", href: "/peptidos/retatrutida", active: ["glp1", "gip", "gcg"], status: "En investigación · fase 3", text: "Añade el receptor de glucagón. Experimental: no está aprobada en ningún país." },
] as const;

export function ReceptorVisualizer({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("dual");
  const reduce = useReducedMotion();
  const m = MODES.find((x) => x.id === mode)!;
  const muted = tone === "dark" ? "text-muted" : "text-slate-muted";

  return (
    <figure className="w-full">
      <div role="tablist" aria-label="Tipo de agonista" className={`inline-flex flex-wrap gap-1 rounded-full border p-1 ${tone === "dark" ? "border-line-strong" : "border-slate-ink/15"}`}>
        {MODES.map((x) => (
          <button key={x.id} role="tab" aria-selected={mode === x.id} aria-controls="receptor-panel" onClick={() => setMode(x.id)}
            className={`min-h-11 rounded-full px-4 text-sm font-medium transition-colors ${mode === x.id ? "bg-teal text-abyss" : tone === "dark" ? "text-ink/80 hover:text-ink" : "text-slate-ink/80 hover:text-slate-ink"}`}>
            {x.tab}
          </button>
        ))}
      </div>

      <div id="receptor-panel" role="tabpanel" className="mt-8 grid items-center gap-8 md:grid-cols-[1.25fr_1fr]">
        <svg viewBox="0 0 520 330" className="w-full" role="img" aria-label={`${m.name}: activa ${m.active.length} receptor(es): ${RECEPTORS.filter((r) => (m.active as readonly string[]).includes(r.key)).map((r) => r.label).join(", ")}`}>
          <defs>
            <radialGradient id="rv-lig"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#38D9C5" /></radialGradient>
          </defs>
          {/* membrana */}
          <rect x="0" y="206" width="520" height="34" fill={tone === "dark" ? "#F5F8FC" : "#0B1422"} opacity=".05" />
          {Array.from({ length: 26 }, (_, i) => (
            <g key={i} opacity=".35">
              <circle cx={10 + i * 20} cy="209" r="4" fill={tone === "dark" ? "#94A3B8" : "#475569"} />
              <circle cx={10 + i * 20} cy="237" r="4" fill={tone === "dark" ? "#94A3B8" : "#475569"} />
            </g>
          ))}
          <text x="10" y="262" fontFamily="var(--font-mono)" fontSize="10" fill={tone === "dark" ? "#94A3B8" : "#475569"} letterSpacing="1.5">MEMBRANA CELULAR</text>

          {RECEPTORS.map((r, i) => {
            const on = (m.active as readonly string[]).includes(r.key);
            const x = 110 + i * 150;
            return (
              <g key={r.key}>
                <motion.path d={`M${x - 26} 252 v-70 q0 -34 26 -34 q26 0 26 34 v70`} fill="none" strokeWidth="3" initial={false}
                  animate={{ stroke: on ? r.color : tone === "dark" ? "#334155" : "#CBD5E1" }} transition={{ duration: reduce ? 0 : 0.5 }} />
                <text x={x} y="290" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" fill={on ? r.color : tone === "dark" ? "#64748B" : "#94A3B8"} fontWeight="600">{r.label}</text>
                {on && !reduce && (
                  <motion.circle cx={x} cy="190" r="18" fill="none" stroke={r.color} initial={{ scale: 0.6, opacity: 0.8 }} animate={{ scale: 2, opacity: 0 }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} style={{ transformOrigin: `${x}px 190px` }} />
                )}
                <AnimatePresence>
                  {on && (
                    <motion.g key={mode + r.key} initial={reduce ? false : { y: -110, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}>
                      <circle cx={x} cy="165" r="15" fill="url(#rv-lig)" />
                      <circle cx={x} cy="165" r="15" fill={r.color} opacity=".55" />
                    </motion.g>
                  )}
                </AnimatePresence>
              </g>
            );
          })}
          {/* conector: la misma molécula */}
          {m.active.length > 1 && (
            <motion.path key={mode} d={m.active.length === 2 ? "M110 165 C 150 110, 220 110, 260 165" : "M110 165 C 150 100, 220 100, 260 165 C 300 100, 370 100, 410 165"}
              fill="none" stroke={tone === "dark" ? "#F5F8FC" : "#0B1422"} strokeOpacity=".5" strokeDasharray="4 5" strokeWidth="1.5"
              initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.3 }} />
          )}
          <text x="510" y="20" textAnchor="end" fontFamily="var(--font-mono)" fontSize="9" letterSpacing="1.2" fill={tone === "dark" ? "#94A3B8" : "#475569"}>REPRESENTACIÓN SIMPLIFICADA</text>
        </svg>

        <div aria-live="polite">
          <p className="eyebrow text-teal">{m.status}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight">{m.name}</p>
          <p className={`mt-3 leading-relaxed ${muted}`}>{m.text}</p>
          <ul className="mt-6 space-y-3">
            {RECEPTORS.map((r) => {
              const on = (m.active as readonly string[]).includes(r.key);
              return (
                <li key={r.key} className={`flex gap-3 text-sm transition-opacity ${on ? "opacity-100" : "opacity-80"}`}>
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: r.color }} aria-hidden />
                  <span><strong className="font-mono font-medium">{r.label}</strong> <span className={muted}>— {r.effect}</span>{!on && <span className="sr-only"> (no activado)</span>}</span>
                </li>
              );
            })}
          </ul>
          <Link href={m.href} className={`mt-6 inline-block font-medium underline underline-offset-4 ${tone === "dark" ? "text-teal" : "text-teal-ink"}`}>Ver perfil de {m.name.toLowerCase()}</Link>
        </div>
      </div>
      <figcaption className={`mt-6 text-xs ${muted}`}>Ilustración conceptual: los ligandos, receptores y la membrana no están a escala. Los efectos listados son simplificaciones de procesos fisiológicos complejos.</figcaption>
    </figure>
  );
}
