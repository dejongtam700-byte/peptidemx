"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Minus } from "lucide-react";

const MOLS = [
  { key: "sema", name: "Semaglutida", href: "/peptidos/semaglutida", receptors: ["GLP-1"], aa: 31, halfLife: "≈ 7 días", routes: "SC semanal · oral diaria", status: "Aprobada", mexico: "Ozempic, Wegovy, Rybelsus", phase: 4 },
  { key: "tirz", name: "Tirzepatida", href: "/peptidos/tirzepatida", receptors: ["GLP-1", "GIP"], aa: 39, halfLife: "≈ 5 días", routes: "SC semanal", status: "Aprobada", mexico: "Mounjaro", phase: 4 },
  { key: "reta", name: "Retatrutida", href: "/peptidos/retatrutida", receptors: ["GLP-1", "GIP", "Glucagón"], aa: 39, halfLife: "≈ 6 días", routes: "SC semanal (en ensayos)", status: "Fase 3", mexico: "Sin registro", phase: 3 },
];
const ALL_R = ["GLP-1", "GIP", "Glucagón"];
const PHASES = ["Preclínica", "Fase 1", "Fase 2", "Fase 3", "Aprobación"];

export function ComparisonExplorer() {
  const [sel, setSel] = useState<string[]>(["sema", "tirz", "reta"]);
  const toggle = (k: string) => setSel((s) => (s.includes(k) ? (s.length > 1 ? s.filter((x) => x !== k) : s) : [...s, k]));
  const cols = MOLS.filter((m) => sel.includes(m.key));

  return (
    <div>
      <fieldset>
        <legend className="eyebrow text-muted">Selecciona moléculas para comparar</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {MOLS.map((m) => (
            <label key={m.key} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors ${sel.includes(m.key) ? "border-teal bg-teal/10 text-ink" : "border-line-strong text-muted hover:text-ink"}`}>
              <input type="checkbox" className="sr-only" checked={sel.includes(m.key)} onChange={() => toggle(m.key)} />
              <span className={`grid h-4 w-4 place-items-center rounded-sm border ${sel.includes(m.key) ? "border-teal bg-teal text-abyss" : "border-line-strong"}`} aria-hidden>{sel.includes(m.key) && <Check className="h-3 w-3" />}</span>
              {m.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <caption className="sr-only">Comparación de moléculas de investigación metabólica</caption>
          <thead>
            <tr className="border-b border-line-strong">
              <th scope="col" className="eyebrow w-48 py-4 pr-6 font-normal text-muted">Atributo</th>
              {cols.map((m) => (
                <th key={m.key} scope="col" className="py-4 pr-6 align-bottom">
                  <Link href={m.href} className="text-xl font-semibold tracking-tight hover:text-teal">{m.name}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-[0.95rem]">
            {ALL_R.map((r) => (
              <tr key={r} className="border-b border-line">
                <th scope="row" className="py-4 pr-6 font-normal text-muted">Receptor {r}</th>
                {cols.map((m) => (
                  <td key={m.key} className="py-4 pr-6">
                    {m.receptors.includes(r) ? <span className="inline-flex items-center gap-2 text-teal"><Check className="h-4 w-4" aria-hidden />Activa</span> : <span className="inline-flex items-center gap-2 text-muted"><Minus className="h-4 w-4" aria-hidden />No</span>}
                  </td>
                ))}
              </tr>
            ))}
            {([["Aminoácidos", "aa"], ["Vida media aprox.", "halfLife"], ["Vías", "routes"], ["Estado", "status"], ["En México", "mexico"]] as const).map(([label, k]) => (
              <tr key={k} className="border-b border-line">
                <th scope="row" className="py-4 pr-6 font-normal text-muted">{label}</th>
                {cols.map((m) => <td key={m.key} className={`py-4 pr-6 ${k === "status" && m.phase < 4 ? "text-amber" : ""}`}>{String(m[k])}</td>)}
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-5 pr-6 align-top font-normal text-muted">Desarrollo</th>
              {cols.map((m) => (
                <td key={m.key} className="py-5 pr-6">
                  <div className="flex gap-1" aria-label={`Etapa: ${PHASES[m.phase]}`} role="img">
                    {PHASES.map((p, i) => <span key={p} className={`h-1.5 flex-1 rounded-full ${i <= m.phase ? (m.phase === 4 ? "bg-teal" : "bg-azure") : "bg-line-strong"}`} />)}
                  </div>
                  <span className="mt-2 block font-mono text-xs text-muted">{PHASES[m.phase]}</span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-6 max-w-3xl text-sm text-muted">
        Comparación educativa. Los valores de vida media son aproximados según la literatura de descubrimiento y las fichas técnicas. La retatrutida es una molécula experimental: no es una alternativa disponible ni autorizada. Consulta las comparativas detalladas: <Link href="/comparativas/semaglutida-vs-tirzepatida" className="text-teal underline">semaglutida vs. tirzepatida</Link> y <Link href="/comparativas/tirzepatida-vs-retatrutida" className="text-teal underline">tirzepatida vs. retatrutida</Link>.
      </p>
    </div>
  );
}
