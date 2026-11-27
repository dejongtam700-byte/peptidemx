import { ExternalLink } from "lucide-react";
import { getRefs, sourceTypeLabel } from "@/content/references";

export function References({ ids, tone = "light", heading = "Referencias" }: { ids: string[]; tone?: "light" | "dark"; heading?: string }) {
  const refs = getRefs([...new Set(ids)]);
  const muted = tone === "light" ? "text-slate-muted" : "text-muted";
  const line = tone === "light" ? "border-slate-ink/10" : "border-line";
  const link = tone === "light" ? "text-slate-ink hover:text-teal-ink" : "text-ink hover:text-teal";
  return (
    <section aria-labelledby="referencias">
      <h2 id="referencias" className="text-2xl font-semibold tracking-tight">{heading}</h2>
      <ol className="mt-6">
        {refs.map((r, i) => (
          <li key={r.id} id={`ref-${r.id}`} className={`grid grid-cols-[2.5rem_1fr] gap-2 border-t py-4 ${line}`}>
            <span className={`font-mono text-xs ${muted} pt-1`}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className={`group inline font-medium leading-snug transition-colors ${link}`}>
                {r.title}
                <ExternalLink className="ml-1 inline h-3.5 w-3.5 align-baseline opacity-60" aria-hidden />
                <span className="sr-only"> (abre en una pestaña nueva)</span>
              </a>
              <p className={`mt-1 text-sm ${muted}`}>
                {[r.authors, r.publisher, r.year].filter(Boolean).join(" · ")}
                <span className="eyebrow ml-2 !text-[0.62rem]">{sourceTypeLabel[r.type]}</span>
              </p>
              {r.note && <p className={`mt-1 text-xs italic ${muted}`}>{r.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Lista compacta de fuentes al pie de un bloque. */
export function InlineSources({ ids, tone = "light" }: { ids?: string[]; tone?: "light" | "dark" }) {
  if (!ids?.length) return null;
  const refs = getRefs(ids);
  const c = tone === "light" ? "text-slate-muted hover:text-teal-ink" : "text-muted hover:text-teal";
  return (
    <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs">
      <span className={`eyebrow !text-[0.62rem] ${tone === "light" ? "text-slate-muted" : "text-muted"}`}>Fuentes</span>
      {refs.map((r) => (
        <a key={r.id} href={`#ref-${r.id}`} className={`underline decoration-dotted underline-offset-2 ${c}`}>
          {r.publisher}{r.year ? ` ${r.year}` : ""}
        </a>
      ))}
    </p>
  );
}
