import "server-only";
import { molecules } from "@/content/molecules";
import { medications } from "@/content/medications";
import { comparisons } from "@/content/comparisons";
import { glossary } from "@/content/glossary";
import { getPublishedArticles } from "./blog";

export interface SearchItem { title: string; href: string; type: string; text: string; keywords: string }

const pillars: SearchItem[] = [
  { title: "GLP-1: qué es y cómo funciona", href: "/glp-1", type: "Guía", text: "Hormona GLP-1, receptor, incretinas, agonistas.", keywords: "glp1 glp 1 incretinas receptor agonistas hormona intestinal diabetes obesidad apetito" },
  { title: "Catálogo de péptidos", href: "/peptidos", type: "Guía", text: "Ocho perfiles moleculares con nivel de evidencia.", keywords: "peptidos peptides catalogo moleculas" },
  { title: "Medicamentos y principios activos", href: "/medicamentos", type: "Guía", text: "Marcas comerciales y su principio activo.", keywords: "marcas ozempic wegovy rybelsus mounjaro zepbound principio activo" },
  { title: "Comparativas", href: "/comparativas", type: "Guía", text: "Comparaciones educativas basadas en evidencia.", keywords: "vs diferencias comparacion" },
  { title: "Investigación", href: "/investigacion", type: "Guía", text: "Fases de la evidencia y estado de la investigación.", keywords: "ensayos clinicos preclinico investigacion biotecnologia" },
  { title: "Seguridad", href: "/seguridad", type: "Guía", text: "Riesgos, falsificaciones y farmacovigilancia.", keywords: "seguridad falsificados efectos secundarios farmacovigilancia" },
  { title: "Regulación en México", href: "/regulacion-mexico", type: "Guía", text: "COFEPRIS, registro sanitario y marco legal.", keywords: "cofepris registro sanitario ley general de salud regulacion" },
  { title: "Glosario científico", href: "/glosario", type: "Guía", text: "Términos clave explicados.", keywords: "glosario terminos definiciones" },
  { title: "Contacto", href: "/contacto", type: "Página", text: "Información general vía WhatsApp.", keywords: "contacto whatsapp" },
];

export function buildSearchIndex(): SearchItem[] {
  return [
    ...molecules.map((m) => ({ title: m.name, href: `/peptidos/${m.slug}`, type: "Molécula", text: m.short, keywords: [...m.aliases, m.category].join(" ") })),
    ...medications.map((m) => ({ title: m.brand, href: `/medicamentos/${m.slug}`, type: "Medicamento", text: `${m.activeIngredient.name} · ${m.manufacturer}`, keywords: `${m.activeIngredient.name} ${m.brand} ${m.manufacturer}` })),
    ...comparisons.map((c) => ({ title: c.title, href: `/comparativas/${c.slug}`, type: "Comparativa", text: c.seo.description, keywords: `${c.a.name} ${c.b.name} vs diferencias` })),
    ...getPublishedArticles().map((a) => ({ title: a.title, href: `/blog/${a.slug}`, type: "Artículo", text: a.description, keywords: a.tags.join(" ") })),
    ...glossary.map((g) => ({ title: g.term, href: g.href ?? `/glosario#${g.slug}`, type: "Término", text: g.definition, keywords: (g.aliases ?? []).join(" ") })),
    ...pillars,
  ];
}
