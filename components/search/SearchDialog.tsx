"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { searchItems } from "@/lib/search";
import { track } from "@/lib/analytics";

type Item = { title: string; href: string; type: string; text: string; keywords: string };

let cached: Item[] | null = null;
export async function loadIndex(): Promise<Item[]> {
  if (cached) return cached;
  const r = await fetch("/search-index.json");
  cached = (await r.json()) as Item[];
  return cached;
}

const SUGGESTIONS = ["GLP-1", "Tirzepatida", "COFEPRIS", "BPC-157", "Agonista triple", "DAC"];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const usedRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    loadIndex().then(setItems).catch(() => setItems([]));
    const t = setTimeout(() => input.current?.focus(), 30);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    track("search_open");
    return () => { clearTimeout(t); document.body.style.overflow = prev; };
  }, [open]);

  const results = searchItems(items, q, 10);

  const go = useCallback((href: string) => { onClose(); setQ(""); router.push(href); }, [onClose, router]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-abyss/70 px-3 pt-[10vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Buscar en PeptideMX" className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line-strong bg-deep shadow-2xl"
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
          if (e.key === "Enter" && results[active]) { e.preventDefault(); go(results[active].href); }
        }}>
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search className="h-5 w-5 text-muted" aria-hidden />
          <label htmlFor="site-search" className="sr-only">Buscar moléculas, artículos o términos</label>
          <input
            id="site-search" ref={input} value={q} autoComplete="off" spellCheck={false}
            onChange={(e) => { setQ(e.target.value); setActive(0); if (!usedRef.current && e.target.value.length > 2) { usedRef.current = true; track("search_used"); } }}
            placeholder="Busca moléculas, artículos o términos…"
            className="h-16 w-full bg-transparent text-lg text-ink placeholder:text-muted/70 focus:outline-none"
            role="combobox" aria-expanded={results.length > 0} aria-controls="search-results" aria-activedescendant={results[active] ? `sr-${active}` : undefined}
          />
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full text-muted hover:text-ink" aria-label="Cerrar búsqueda"><X className="h-5 w-5" /></button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!q && (
            <div className="p-4">
              <p className="eyebrow text-muted">Sugerencias</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => <button key={s} onClick={() => setQ(s)} className="rounded-full border border-line-strong px-3.5 py-2 text-sm text-ink/90 hover:border-teal hover:text-teal">{s}</button>)}
              </div>
            </div>
          )}
          {q && results.length === 0 && <p className="p-6 text-muted">Sin resultados para “{q}”. Prueba con otro término o explora el <Link href="/glosario" onClick={onClose} className="text-teal underline">glosario</Link>.</p>}
          <ul id="search-results" role="listbox" aria-label="Resultados">
            {results.map((r, i) => (
              <li key={r.href + r.title} id={`sr-${i}`} role="option" aria-selected={i === active}>
                <Link href={r.href} onClick={(e) => { e.preventDefault(); go(r.href); }} onMouseEnter={() => setActive(i)}
                  className={`flex items-start gap-4 rounded-xl px-4 py-3 ${i === active ? "bg-deep-2" : ""}`}>
                  <span className="eyebrow mt-1 w-24 shrink-0 !text-[0.6rem] text-teal">{r.type}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-ink">{r.title}</span>
                    <span className="mt-0.5 block truncate text-sm text-muted">{r.text}</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-between border-t border-line px-5 py-3 text-xs text-muted">
          <span>↑ ↓ para navegar · Enter para abrir · Esc para cerrar</span>
          <Link href={q ? `/buscar?q=${encodeURIComponent(q)}` : "/buscar"} onClick={onClose} className="hover:text-teal">Ver todos</Link>
        </div>
      </div>
    </div>
  );
}
