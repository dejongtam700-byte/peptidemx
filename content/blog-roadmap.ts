/**
 * Hoja de ruta editorial (30 temas).
 *
 *  - published:     artículo MDX publicado en /blog/[slug] (archivo en content/blog/).
 *  - consolidated:  la intención de búsqueda ya la cubre una página canónica (molécula, medicamento,
 *                   comparativa o pilar). Para evitar canibalización no se crea una URL nueva; /blog/[slug]
 *                   redirige con 301 a la página canónica.
 *  - draft:         en preparación; no indexable ni enlazado públicamente.
 */
export type RoadmapStatus = "published" | "consolidated" | "draft";

export interface RoadmapItem {
  n: number;
  title: string;
  slug: string;
  status: RoadmapStatus;
  intent: string;
  canonical?: string;
}

export const blogRoadmap: RoadmapItem[] = [
  { n: 1, title: "¿Qué son los péptidos?", slug: "que-son-los-peptidos", status: "published", intent: "Informativa: definición de péptidos" },
  { n: 2, title: "¿Qué es GLP-1 y cómo funciona?", slug: "que-es-glp-1", status: "consolidated", canonical: "/glp-1", intent: "Informativa: qué es GLP-1" },
  { n: 3, title: "¿Qué es la semaglutida?", slug: "que-es-la-semaglutida", status: "consolidated", canonical: "/peptidos/semaglutida", intent: "Informativa: qué es semaglutida" },
  { n: 4, title: "¿Qué es la tirzepatida?", slug: "que-es-la-tirzepatida", status: "consolidated", canonical: "/peptidos/tirzepatida", intent: "Informativa: qué es tirzepatida" },
  { n: 5, title: "¿Qué es la retatrutida?", slug: "que-es-la-retatrutida", status: "consolidated", canonical: "/peptidos/retatrutida", intent: "Informativa: qué es retatrutida" },
  { n: 6, title: "¿Qué es Ozempic y cuál es su principio activo?", slug: "que-es-ozempic", status: "consolidated", canonical: "/medicamentos/ozempic", intent: "Informativa de marca: Ozempic" },
  { n: 7, title: "¿Qué es Mounjaro y cómo se clasifica?", slug: "que-es-mounjaro", status: "consolidated", canonical: "/medicamentos/mounjaro", intent: "Informativa de marca: Mounjaro" },
  { n: 8, title: "¿Qué es Wegovy?", slug: "que-es-wegovy", status: "consolidated", canonical: "/medicamentos/wegovy", intent: "Informativa de marca: Wegovy" },
  { n: 9, title: "¿Qué es Rybelsus?", slug: "que-es-rybelsus", status: "consolidated", canonical: "/medicamentos/rybelsus", intent: "Informativa de marca: Rybelsus" },
  { n: 10, title: "¿Qué es Zepbound?", slug: "que-es-zepbound", status: "consolidated", canonical: "/medicamentos/zepbound", intent: "Informativa de marca: Zepbound" },
  { n: 11, title: "Diferencias entre semaglutida y tirzepatida", slug: "diferencias-semaglutida-tirzepatida", status: "consolidated", canonical: "/comparativas/semaglutida-vs-tirzepatida", intent: "Comparativa" },
  { n: 12, title: "Diferencias entre tirzepatida y retatrutida", slug: "diferencias-tirzepatida-retatrutida", status: "consolidated", canonical: "/comparativas/tirzepatida-vs-retatrutida", intent: "Comparativa" },
  { n: 13, title: "¿Qué son los agonistas duales?", slug: "que-son-los-agonistas-duales", status: "published", intent: "Informativa: concepto farmacológico" },
  { n: 14, title: "¿Qué son los agonistas triples?", slug: "que-son-los-agonistas-triples", status: "published", intent: "Informativa: concepto farmacológico" },
  { n: 15, title: "GLP-1, GIP y glucagón: diferencias científicas", slug: "glp-1-gip-glucagon", status: "consolidated", canonical: "/comparativas/glp-1-gip-glucagon", intent: "Comparativa conceptual" },
  { n: 16, title: "¿Qué es BPC-157?", slug: "que-es-bpc-157", status: "consolidated", canonical: "/peptidos/bpc-157", intent: "Informativa: BPC-157" },
  { n: 17, title: "¿Qué es TB-500?", slug: "que-es-tb-500", status: "consolidated", canonical: "/peptidos/tb-500", intent: "Informativa: TB-500" },
  { n: 18, title: "¿Qué es la timosina beta-4?", slug: "que-es-la-timosina-beta-4", status: "draft", intent: "Informativa: proteína endógena (diferenciada de TB-500)" },
  { n: 19, title: "¿Qué es GHK-Cu?", slug: "que-es-ghk-cu", status: "consolidated", canonical: "/peptidos/ghk-cu", intent: "Informativa: GHK-Cu" },
  { n: 20, title: "Péptidos de cobre en investigación cosmética", slug: "peptidos-de-cobre-investigacion-cosmetica", status: "published", intent: "Informativa: cosmética y etiquetado" },
  { n: 21, title: "¿Qué es la ipamorelina?", slug: "que-es-la-ipamorelina", status: "consolidated", canonical: "/peptidos/ipamorelina", intent: "Informativa: ipamorelina" },
  { n: 22, title: "¿Qué es CJC-1295?", slug: "que-es-cjc-1295", status: "consolidated", canonical: "/peptidos/cjc-1295", intent: "Informativa: CJC-1295" },
  { n: 23, title: "¿Qué significa DAC en la investigación de péptidos?", slug: "que-significa-dac", status: "published", intent: "Informativa: concepto técnico" },
  { n: 24, title: "Diferencias entre péptidos, proteínas y aminoácidos", slug: "peptidos-proteinas-aminoacidos", status: "published", intent: "Informativa: bioquímica básica" },
  { n: 25, title: "Cómo funcionan los ensayos clínicos", slug: "como-funcionan-los-ensayos-clinicos", status: "published", intent: "Informativa: metodología" },
  { n: 26, title: "Diferencias entre estudios animales y humanos", slug: "diferencias-estudios-animales-humanos", status: "published", intent: "Informativa: metodología" },
  { n: 27, title: "¿Qué es COFEPRIS?", slug: "que-es-cofepris", status: "published", intent: "Informativa: institución reguladora" },
  { n: 28, title: "Cómo verificar un registro sanitario en México", slug: "como-verificar-registro-sanitario", status: "published", intent: "Transaccional-informativa: procedimiento" },
  { n: 29, title: "Riesgos de los medicamentos no autorizados", slug: "riesgos-medicamentos-no-autorizados", status: "published", intent: "Informativa: seguridad" },
  { n: 30, title: "Cómo identificar información científica confiable", slug: "como-identificar-informacion-cientifica-confiable", status: "published", intent: "Informativa: alfabetización científica" },
];

export const consolidatedRedirects = blogRoadmap
  .filter((r) => r.status === "consolidated" && r.canonical)
  .map((r) => ({ source: `/blog/${r.slug}`, destination: r.canonical as string, permanent: true }));
