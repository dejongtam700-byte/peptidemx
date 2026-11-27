import "server-only";
import { molecules } from "@/content/molecules";
import { medications } from "@/content/medications";
import { comparisons } from "@/content/comparisons";
import { getPublishedArticles } from "./blog";

export interface RouteEntry { path: string; lastModified: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }

const D = "2026-11-27";

/** Todas las URLs canónicas indexables. Fuente única para sitemap y verificación de enlaces. */
export function getIndexableRoutes(): RouteEntry[] {
  const pillars: [string, number][] = [
    ["/", 1], ["/glp-1", 0.95], ["/peptidos", 0.95], ["/medicamentos", 0.85], ["/comparativas", 0.85], ["/investigacion", 0.8],
    ["/seguridad", 0.85], ["/regulacion-mexico", 0.85], ["/blog", 0.8], ["/glosario", 0.6], ["/nosotros", 0.5], ["/contacto", 0.5],
    ["/politica-editorial", 0.4], ["/metodologia", 0.4], ["/fuentes", 0.4], ["/correcciones", 0.3], ["/transparencia", 0.3], ["/aviso-legal", 0.2], ["/privacidad", 0.2],
  ];
  return [
    ...pillars.map(([path, priority]) => ({ path, lastModified: D, priority, changeFrequency: "monthly" as const })),
    ...molecules.map((m) => ({ path: `/peptidos/${m.slug}`, lastModified: m.reviewedAt, priority: 0.9, changeFrequency: "monthly" as const })),
    ...medications.map((m) => ({ path: `/medicamentos/${m.slug}`, lastModified: m.reviewedAt, priority: 0.8, changeFrequency: "monthly" as const })),
    ...comparisons.map((c) => ({ path: `/comparativas/${c.slug}`, lastModified: c.reviewedAt, priority: 0.75, changeFrequency: "monthly" as const })),
    ...getPublishedArticles().map((a) => ({ path: `/blog/${a.slug}`, lastModified: a.updatedAt, priority: 0.7, changeFrequency: "monthly" as const })),
  ];
}
