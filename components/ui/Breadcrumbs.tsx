import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbLd } from "@/lib/jsonld";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const all = [{ name: "Inicio", path: "/" }, ...items];
  const muted = tone === "dark" ? "text-muted hover:text-ink" : "text-slate-muted hover:text-slate-ink";
  const current = tone === "dark" ? "text-ink" : "text-slate-ink";
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Ruta de navegación" className="eyebrow">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={current}>{c.name}</span>
                ) : (
                  <>
                    <Link href={c.path} className={`${muted} transition-colors`}>{c.name}</Link>
                    <ChevronRight className="h-3 w-3 opacity-50" aria-hidden />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
