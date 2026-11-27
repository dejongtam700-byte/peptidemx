import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { allReferences, sourceTypeLabel, type SourceType } from "@/content/references";
import { ExternalLink } from "lucide-react";

export const metadata = buildMetadata({ title: "Fuentes y referencias", description: "Todas las fuentes que cita PeptideMX: COFEPRIS, Secretaría de Salud, FDA, EMA, ClinicalTrials.gov y artículos científicos revisados por pares.", path: "/fuentes", ogEyebrow: "Confianza" });

const ORDER: SourceType[] = ["regulador-mx", "norma", "base-datos", "regulador-intl", "ensayo", "revision", "preclinico", "comunicado"];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Fuentes y referencias", path: "/fuentes" }]} eyebrow="Confianza" title="Fuentes y referencias" intro={<p>El registro completo de fuentes citadas en el sitio, agrupadas por tipo. Las fuentes mexicanas tienen prioridad para cualquier afirmación sobre el estado legal en México.</p>} />
      <div className="on-paper bg-paper py-20 text-slate-ink">
        <div className="container-x max-w-5xl space-y-14">
          {ORDER.map((t) => {
            const list = allReferences.filter((r) => r.type === t);
            if (!list.length) return null;
            return (
              <section key={t} aria-labelledby={`t-${t}`}>
                <h2 id={`t-${t}`} className="text-2xl font-semibold tracking-tight">{sourceTypeLabel[t]} <span className="font-mono text-sm text-slate-muted">({list.length})</span></h2>
                <ul className="mt-5 border-t border-slate-ink/10">
                  {list.map((r) => (
                    <li key={r.id} className="border-b border-slate-ink/10 py-4">
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-teal-ink">{r.title}<ExternalLink className="ml-1 inline h-3.5 w-3.5 opacity-60" aria-hidden /><span className="sr-only"> (abre en una pestaña nueva)</span></a>
                      <p className="mt-1 text-sm text-slate-muted">{[r.authors, r.publisher, r.year].filter(Boolean).join(" · ")}</p>
                      {r.note && <p className="mt-1 text-xs italic text-slate-muted">{r.note}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
