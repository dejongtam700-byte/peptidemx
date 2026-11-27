"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MoleculeGlyph } from "@/components/illustrations/MoleculeGlyph";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import type { CategoryKey, EvidenceLevel } from "@/content/types";
import { track } from "@/lib/analytics";

export interface CatalogItem {
  slug: string; name: string; category: string; categoryKey: CategoryKey; short: string; evidenceLevel: EvidenceLevel;
  researchStatus: string; regulatoryStatus: string; illustration: { residues: number; mod: "acido-graso" | "cobre" | "dac" | "acetil" | "ninguna"; accent: "teal" | "blue" | "mixed" };
}

const ORDER: EvidenceLevel[] = ["aprobado", "fase-3", "clinico-temprano", "preclinico", "cosmetico"];

export function MoleculeCatalog({ items, categories }: { items: CatalogItem[]; categories: Record<CategoryKey, string> }) {
  const [cat, setCat] = useState<CategoryKey | "todas">("todas");
  const [sort, setSort] = useState<"az" | "za" | "evidencia">("az");

  const list = useMemo(() => {
    const f = items.filter((m) => cat === "todas" || m.categoryKey === cat);
    return [...f].sort((a, b) => sort === "az" ? a.name.localeCompare(b.name, "es") : sort === "za" ? b.name.localeCompare(a.name, "es") : ORDER.indexOf(a.evidenceLevel) - ORDER.indexOf(b.evidenceLevel));
  }, [items, cat, sort]);

  const present = (Object.keys(categories) as CategoryKey[]).filter((k) => items.some((i) => i.categoryKey === k));

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-line py-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
          {(["todas", ...present] as const).map((k) => (
            <button key={k} aria-pressed={cat === k} onClick={() => { setCat(k); track("catalog_filter", { type: "category" }); }}
              className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${cat === k ? "border-teal bg-teal text-abyss" : "border-line-strong text-ink/80 hover:border-teal/60 hover:text-ink"}`}>
              {k === "todas" ? "Todas" : categories[k].replace("Investigación ", "")}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-sm text-muted">
          Ordenar
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="min-h-11 rounded-full border border-line-strong bg-deep px-4 text-ink">
            <option value="az">A → Z</option>
            <option value="za">Z → A</option>
            <option value="evidencia">Nivel de evidencia</option>
          </select>
        </label>
      </div>
      <p className="sr-only" aria-live="polite">{list.length} moléculas mostradas</p>

      <ol className="divide-y divide-line">
        {list.map((m, i) => (
          <li key={m.slug} className="group grid gap-6 py-10 md:grid-cols-[4rem_minmax(0,15rem)_1fr] md:gap-10 lg:grid-cols-[5rem_18rem_1fr_auto]">
            <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
            <div className="relative overflow-hidden rounded-xl border border-line bg-deep/60">
              <MoleculeGlyph id={`cat-${m.slug}`} residues={m.illustration.residues} mod={m.illustration.mod} accent={m.illustration.accent} className="w-full transition-transform duration-700 group-hover:scale-[1.04]" title={`Ilustración simplificada de ${m.name}`} />
            </div>
            <div>
              <p className="eyebrow text-teal">{m.category}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{m.name}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{m.short}</p>
              <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                <div><dt className="eyebrow !text-[0.62rem] text-muted">Estado de la investigación</dt><dd className="mt-1 text-ink/90">{m.researchStatus}</dd></div>
                <div><dt className="eyebrow !text-[0.62rem] text-muted">Estado regulatorio</dt><dd className="mt-1 text-ink/90">{m.regulatoryStatus}</dd></div>
              </dl>
              <div className="mt-5"><EvidenceBadge level={m.evidenceLevel} /></div>
            </div>
            <div className="lg:self-center">
              <Link href={`/peptidos/${m.slug}`} className="btn btn-ghost" aria-label={`Ver información de ${m.name}`}>
                Ver información <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
