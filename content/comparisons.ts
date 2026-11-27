import type { Block, FAQ, LinkRef } from "./types";

export interface Comparison {
  slug: string;
  title: string;
  h1: string;
  a: { name: string; href: string };
  b: { name: string; href: string };
  seo: { title: string; description: string };
  intro: string[];
  rows: { attribute: string; a: string; b: string }[];
  sections: Block[];
  caveats: string[];
  faqs: FAQ[];
  references: string[];
  related: LinkRef[];
  publishedAt: string;
  reviewedAt: string;
}

const D = "2026-11-27";

export const comparisons: Comparison[] = [
  {
    slug: "semaglutida-vs-tirzepatida",
    title: "Semaglutida vs. tirzepatida",
    h1: "Semaglutida vs. tirzepatida: diferencias científicas",
    a: { name: "Semaglutida", href: "/peptidos/semaglutida" },
    b: { name: "Tirzepatida", href: "/peptidos/tirzepatida" },
    seo: {
      title: "Semaglutida vs. tirzepatida: diferencias y estudios",
      description: "Comparación educativa entre semaglutida y tirzepatida: receptores, estructura, ensayos de comparación directa SURPASS-2 y SURMOUNT-5, seguridad y marcas en México.",
    },
    intro: [
      "Semaglutida y tirzepatida son los dos principios activos más conocidos de la investigación metabólica actual. Ambos son péptidos de administración semanal, pero difieren en un punto fundamental: cuántos receptores activan.",
      "Esta comparación es educativa. La elección de cualquier tratamiento corresponde a un profesional de la salud que conozca la historia clínica de cada persona.",
    ],
    rows: [
      { attribute: "Receptores", a: "GLP-1", b: "GIP + GLP-1" },
      { attribute: "Clasificación", a: "Agonista del receptor GLP-1", b: "Agonista dual" },
      { attribute: "Longitud", a: "31 aminoácidos", b: "39 aminoácidos" },
      { attribute: "Vida media aproximada", a: "≈ 1 semana", b: "≈ 5 días" },
      { attribute: "Vías aprobadas", a: "Subcutánea semanal · oral diaria", b: "Subcutánea semanal" },
      { attribute: "Marcas", a: "Ozempic, Wegovy, Rybelsus", b: "Mounjaro, Zepbound (EE. UU.)" },
      { attribute: "Desenlaces CV publicados", a: "SUSTAIN-6, SELECT", b: "En curso / en publicación" },
      { attribute: "Efectos adversos más frecuentes", a: "Gastrointestinales", b: "Gastrointestinales" },
    ],
    sections: [
      {
        heading: "Qué dicen los ensayos de comparación directa",
        body: [
          "SURPASS-2 comparó tirzepatida (5, 10 y 15 mg) con semaglutida 1 mg en personas con diabetes tipo 2: la tirzepatida produjo mayores reducciones de HbA1c y de peso a las 40 semanas. La dosis de semaglutida usada no fue la de 2.4 mg empleada para el control de peso.",
          "SURMOUNT-5 comparó ambas moléculas en sus dosis máximas toleradas en adultos con obesidad sin diabetes y reportó una reducción media de peso de alrededor del 20 % con tirzepatida frente a alrededor del 14 % con semaglutida a las 72 semanas.",
        ],
        refs: ["surpass2", "surmount5"],
      },
      {
        heading: "Donde la semaglutida tiene más evidencia",
        body: [
          "La semaglutida acumula más años de uso y ensayos de desenlaces cardiovasculares publicados, tanto en diabetes tipo 2 (SUSTAIN-6) como en personas con obesidad y enfermedad cardiovascular sin diabetes (SELECT). Además, existe en formulación oral.",
        ],
        refs: ["sustain6", "select"],
      },
    ],
    caveats: [
      "Mayor reducción de peso promedio no significa que una molécula sea mejor para todas las personas.",
      "Los ensayos fueron financiados por los fabricantes.",
      "Comparar ensayos distintos (por ejemplo STEP 1 vs. SURMOUNT-1) no equivale a una comparación directa: las poblaciones y los diseños difieren.",
    ],
    faqs: [
      { q: "¿Cuál es la principal diferencia entre semaglutida y tirzepatida?", a: "La semaglutida activa sólo el receptor de GLP-1; la tirzepatida activa los receptores de GIP y GLP-1." },
      { q: "¿Se pueden cambiar una por otra?", a: "Cualquier cambio de tratamiento debe decidirlo un profesional de la salud. Las dosis no son equivalentes entre moléculas." },
    ],
    references: ["surpass2", "surmount5", "step1", "surmount1", "sustain6", "select"],
    related: [
      { label: "Ozempic vs. Mounjaro", href: "/comparativas/ozempic-vs-mounjaro" },
      { label: "Tirzepatida vs. retatrutida", href: "/comparativas/tirzepatida-vs-retatrutida" },
      { label: "Qué es GLP-1", href: "/glp-1" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "tirzepatida-vs-retatrutida",
    title: "Tirzepatida vs. retatrutida",
    h1: "Tirzepatida vs. retatrutida: agonismo dual frente a triple",
    a: { name: "Tirzepatida", href: "/peptidos/tirzepatida" },
    b: { name: "Retatrutida", href: "/peptidos/retatrutida" },
    seo: {
      title: "Tirzepatida vs. retatrutida: diferencias científicas",
      description: "Diferencias entre tirzepatida (agonista dual GIP/GLP-1, aprobada) y retatrutida (agonista triple GIP/GLP-1/glucagón, en fase 3): receptores, evidencia y estado regulatorio.",
    },
    intro: [
      "Ambas moléculas provienen del mismo programa de investigación de Eli Lilly and Company. La tirzepatida es un medicamento aprobado; la retatrutida es un fármaco en investigación que añade un tercer receptor: el de glucagón.",
    ],
    rows: [
      { attribute: "Receptores", a: "GIP + GLP-1", b: "GIP + GLP-1 + glucagón" },
      { attribute: "Clasificación", a: "Agonista dual", b: "Agonista triple" },
      { attribute: "Código de desarrollo", a: "LY3298176", b: "LY3437943" },
      { attribute: "Fase", a: "Aprobada", b: "Fase 3 (TRIUMPH)" },
      { attribute: "Registro en México", a: "Sí (Mounjaro)", b: "No" },
      { attribute: "Evidencia publicada revisada por pares", a: "Fase 3 completa", b: "Fase 2; fase 3 mayormente “topline”" },
    ],
    sections: [
      {
        heading: "El papel del receptor de glucagón",
        body: [
          "El glucagón eleva la glucosa, pero también aumenta el gasto energético y la oxidación de grasa hepática. La hipótesis detrás de la retatrutida es que, sumado a los efectos de las incretinas, este componente aporte una reducción adicional de peso y de grasa en el hígado.",
        ],
        refs: ["coskun-2022"],
      },
      {
        heading: "Estado de la evidencia",
        body: [
          "La tirzepatida cuenta con programas de fase 3 completos publicados (SURPASS, SURMOUNT). La retatrutida tiene ensayos de fase 2 publicados en 2023 y resultados principales de fase 3 comunicados por el patrocinador en 2025–2026. Ninguna comparación directa entre ambas ha sido publicada en las fuentes revisadas.",
        ],
        refs: ["surmount1", "retatrutide-ph2-obesity", "retatrutide-triumph-topline"],
      },
    ],
    caveats: [
      "Los resultados de la retatrutida no han sido evaluados por ninguna agencia regulatoria.",
      "No es correcto presentar la retatrutida como una alternativa disponible: no existe ningún producto autorizado.",
    ],
    faqs: [
      { q: "¿La retatrutida es más potente que la tirzepatida?", a: "Los datos disponibles sugieren mayores reducciones de peso en sus propios ensayos, pero no existe una comparación directa publicada ni una evaluación regulatoria completa. No es posible afirmarlo con certeza." },
    ],
    references: ["coskun-2018", "coskun-2022", "surmount1", "retatrutide-ph2-obesity", "retatrutide-triumph-topline", "lilly-mx-tirzepatida-2026"],
    related: [
      { label: "GLP-1, GIP y glucagón", href: "/comparativas/glp-1-gip-glucagon" },
      { label: "Qué son los agonistas triples", href: "/blog/que-son-los-agonistas-triples" },
      { label: "Semaglutida vs. tirzepatida", href: "/comparativas/semaglutida-vs-tirzepatida" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "ozempic-vs-mounjaro",
    title: "Ozempic vs. Mounjaro",
    h1: "Ozempic vs. Mounjaro: diferencias entre marcas y principios activos",
    a: { name: "Ozempic", href: "/medicamentos/ozempic" },
    b: { name: "Mounjaro", href: "/medicamentos/mounjaro" },
    seo: {
      title: "Ozempic vs. Mounjaro: diferencias explicadas",
      description: "Diferencias entre Ozempic (semaglutida) y Mounjaro (tirzepatida): principio activo, receptores, fabricante, indicaciones y lo que muestran los estudios de comparación.",
    },
    intro: [
      "Ozempic y Mounjaro son marcas de dos laboratorios distintos que contienen principios activos diferentes. La comparación entre marcas es, en el fondo, una comparación entre semaglutida y tirzepatida, con la particularidad de las dosis y las indicaciones de cada producto.",
    ],
    rows: [
      { attribute: "Principio activo", a: "Semaglutida", b: "Tirzepatida" },
      { attribute: "Fabricante", a: "Novo Nordisk", b: "Eli Lilly and Company" },
      { attribute: "Receptores", a: "GLP-1", b: "GIP + GLP-1" },
      { attribute: "Indicación principal (FDA)", a: "Diabetes tipo 2", b: "Diabetes tipo 2" },
      { attribute: "Hermana para control de peso", a: "Wegovy", b: "Zepbound (EE. UU.)" },
      { attribute: "Administración", a: "Subcutánea semanal", b: "Subcutánea semanal" },
    ],
    sections: [
      {
        heading: "Evidencia comparativa",
        body: ["El ensayo SURPASS-2 comparó directamente tirzepatida con semaglutida 1 mg, una de las dosis de Ozempic, en personas con diabetes tipo 2: la tirzepatida produjo mayores reducciones de HbA1c y peso a las 40 semanas."],
        refs: ["surpass2"],
      },
    ],
    caveats: ["Ninguno de los dos es intercambiable sin indicación médica.", "La disponibilidad, el precio y la cobertura varían y no forman parte de esta comparación."],
    faqs: [
      { q: "¿Mounjaro es lo mismo que Ozempic?", a: "No. Mounjaro contiene tirzepatida y Ozempic contiene semaglutida. Son moléculas distintas de fabricantes distintos." },
    ],
    references: ["surpass2", "fda-dailymed-ozempic", "fda-dailymed-mounjaro"],
    related: [
      { label: "Semaglutida vs. tirzepatida", href: "/comparativas/semaglutida-vs-tirzepatida" },
      { label: "Ozempic vs. Wegovy", href: "/comparativas/ozempic-vs-wegovy" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "ozempic-vs-wegovy",
    title: "Ozempic vs. Wegovy",
    h1: "Ozempic vs. Wegovy: mismo principio activo, distintos medicamentos",
    a: { name: "Ozempic", href: "/medicamentos/ozempic" },
    b: { name: "Wegovy", href: "/medicamentos/wegovy" },
    seo: {
      title: "Diferencias entre Ozempic y Wegovy",
      description: "Ozempic y Wegovy contienen semaglutida, pero difieren en dosis, indicaciones aprobadas y presentaciones. Comparación educativa con fuentes regulatorias.",
    },
    intro: [
      "Ozempic y Wegovy son dos marcas de Novo Nordisk que contienen semaglutida. La confusión entre ellas es frecuente; la diferencia principal está en la indicación aprobada y en la dosis de mantenimiento.",
    ],
    rows: [
      { attribute: "Principio activo", a: "Semaglutida", b: "Semaglutida" },
      { attribute: "Indicación principal", a: "Diabetes tipo 2", b: "Control crónico del peso" },
      { attribute: "Dosis de mantenimiento", a: "Menor (hasta 2 mg semanal)", b: "Mayor (2.4 mg semanal; presentaciones adicionales en algunos mercados)" },
      { attribute: "Presentación oral", a: "No (la oral para diabetes es Rybelsus)", b: "Sí, tableta 25 mg en algunos mercados" },
      { attribute: "Reducción de riesgo CV", a: "En diabetes tipo 2 (SUSTAIN-6)", b: "En obesidad con ECV sin diabetes (SELECT)" },
    ],
    sections: [
      {
        heading: "Por qué existen dos marcas",
        body: ["Las agencias aprueban medicamentos para indicaciones concretas con base en ensayos específicos. El programa STEP evaluó la semaglutida a 2.4 mg para el control de peso, lo que dio lugar a Wegovy; los programas SUSTAIN y otros evaluaron dosis menores en diabetes tipo 2, lo que dio lugar a Ozempic."],
        refs: ["step1", "sustain6"],
      },
    ],
    caveats: ["Usar una marca fuera de su indicación aprobada es una decisión médica que no debe tomarse sin supervisión."],
    faqs: [{ q: "¿Puedo usar Ozempic en lugar de Wegovy?", a: "Son productos con dosis e indicaciones diferentes. Esa decisión corresponde exclusivamente a un profesional de la salud." }],
    references: ["step1", "sustain6", "select", "fda-dailymed-ozempic", "fda-dailymed-wegovy"],
    related: [
      { label: "Semaglutida", href: "/peptidos/semaglutida" },
      { label: "Rybelsus", href: "/medicamentos/rybelsus" },
      { label: "Ozempic vs. Mounjaro", href: "/comparativas/ozempic-vs-mounjaro" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "glp-1-gip-glucagon",
    title: "GLP-1, GIP y glucagón",
    h1: "GLP-1, GIP y glucagón: tres receptores, tres generaciones",
    a: { name: "GLP-1 / GIP", href: "/glp-1" },
    b: { name: "Glucagón", href: "/peptidos/retatrutida" },
    seo: {
      title: "GLP-1, GIP y glucagón: diferencias científicas",
      description: "Qué son el GLP-1, el GIP y el glucagón, qué hacen sus receptores y cómo se relacionan con los agonistas simples, duales y triples en la investigación metabólica.",
    },
    intro: [
      "El GLP-1, el GIP y el glucagón son hormonas peptídicas emparentadas que regulan la glucosa y el balance energético. La investigación farmacológica ha avanzado de moléculas que activan un receptor, a otras que activan dos y, en ensayos, tres.",
    ],
    rows: [
      { attribute: "Origen principal", a: "GLP-1: células L intestinales · GIP: células K intestinales", b: "Células alfa del páncreas" },
      { attribute: "Efecto sobre la insulina", a: "Estimulan su secreción dependiente de glucosa", b: "Indirecto; principal efecto es elevar la glucosa hepática" },
      { attribute: "Efecto sobre el apetito", a: "GLP-1 reduce el apetito", b: "Puede reducir la ingesta y aumentar el gasto energético" },
      { attribute: "Agonista simple aprobado", a: "Semaglutida (GLP-1)", b: "—" },
      { attribute: "Agonista dual aprobado", a: "Tirzepatida (GIP + GLP-1)", b: "—" },
      { attribute: "Agonista triple", a: "—", b: "Retatrutida (en fase 3)" },
    ],
    sections: [
      {
        heading: "Incretinas: las hormonas del efecto incretina",
        body: ["El “efecto incretina” describe que la glucosa ingerida por vía oral provoca una mayor secreción de insulina que la misma cantidad administrada por vía intravenosa. GLP-1 y GIP son las dos hormonas responsables de ese efecto."],
        refs: ["nauck-2018", "holst-2007"],
      },
      {
        heading: "Por qué combinar receptores",
        body: ["La hipótesis de los agonistas múltiples es que actuar sobre varios receptores complementarios puede producir efectos metabólicos mayores que actuar sobre uno solo. La tirzepatida es la primera molécula de este tipo aprobada; la retatrutida está en evaluación."],
        refs: ["coskun-2018", "coskun-2022"],
      },
    ],
    caveats: ["Las ilustraciones de esta página son representaciones simplificadas de procesos fisiológicos complejos."],
    faqs: [{ q: "¿Qué es una incretina?", a: "Una hormona intestinal liberada tras la ingesta que potencia la secreción de insulina dependiente de glucosa. Las principales son GLP-1 y GIP." }],
    references: ["nauck-2018", "holst-2007", "drucker-2018", "coskun-2018", "coskun-2022"],
    related: [
      { label: "Qué es GLP-1", href: "/glp-1" },
      { label: "Agonistas duales", href: "/blog/que-son-los-agonistas-duales" },
      { label: "Agonistas triples", href: "/blog/que-son-los-agonistas-triples" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "bpc-157-vs-tb-500",
    title: "BPC-157 vs. TB-500",
    h1: "BPC-157 vs. TB-500: dos péptidos distintos, una evidencia limitada",
    a: { name: "BPC-157", href: "/peptidos/bpc-157" },
    b: { name: "TB-500", href: "/peptidos/tb-500" },
    seo: {
      title: "BPC-157 vs. TB-500: diferencias y evidencia",
      description: "Diferencias científicas entre BPC-157 y TB-500: origen, estructura, mecanismos propuestos, calidad de la evidencia y situación regulatoria. Sin recomendaciones de uso.",
    },
    intro: [
      "BPC-157 y TB-500 suelen mencionarse juntos en internet, pero son moléculas diferentes. Lo que comparten es una característica importante: ninguno es un medicamento aprobado y la evidencia en humanos es insuficiente.",
      "Esta comparación no constituye una guía de uso. Ninguna de estas sustancias debe considerarse una alternativa terapéutica.",
    ],
    rows: [
      { attribute: "Longitud", a: "15 aminoácidos", b: "7 aa (fragmento) o 43 aa (Tβ4 completa), según el producto" },
      { attribute: "Origen", a: "Fragmento descrito de una proteína gástrica", b: "Relacionado con la timosina β4, proteína ubicua" },
      { attribute: "Mecanismo propuesto", a: "Angiogénesis, óxido nítrico (modelos animales)", b: "Regulación de actina, migración celular" },
      { attribute: "Evidencia en humanos", a: "Mínima", b: "Ninguna con “TB-500”; algunos ensayos con formulaciones de Tβ4" },
      { attribute: "Aprobación", a: "Ninguna", b: "Ninguna" },
      { attribute: "AMA", a: "Prohibido (S0)", b: "Prohibido (S2)" },
    ],
    sections: [
      {
        heading: "Calidad de la evidencia",
        body: ["En ambos casos, la literatura se basa sobre todo en modelos animales y celulares. Los resultados en animales no garantizan eficacia ni seguridad en humanos."],
        refs: ["gwyer-2019", "goldstein-2012"],
      },
    ],
    caveats: ["Combinar dos sustancias sin evidencia no suma evidencia.", "La FDA incluyó a ambas entre las sustancias con posibles riesgos significativos en preparaciones magistrales."],
    faqs: [{ q: "¿BPC-157 y TB-500 se pueden usar juntos?", a: "No existen ensayos clínicos que evalúen la seguridad o eficacia de ninguna de las dos sustancias en humanos, ni de su combinación." }],
    references: ["gwyer-2019", "goldstein-2012", "fda-compounding-risks", "wada-list"],
    related: [
      { label: "Estudios animales vs. humanos", href: "/blog/diferencias-estudios-animales-humanos" },
      { label: "Seguridad", href: "/seguridad" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "cjc-1295-e-ipamorelina",
    title: "CJC-1295 e ipamorelina",
    h1: "CJC-1295 e ipamorelina: dos vías hacia la hormona del crecimiento",
    a: { name: "CJC-1295", href: "/peptidos/cjc-1295" },
    b: { name: "Ipamorelina", href: "/peptidos/ipamorelina" },
    seo: {
      title: "CJC-1295 e ipamorelina: diferencias científicas",
      description: "CJC-1295 (análogo de GHRH) e ipamorelina (agonista del receptor de grelina): mecanismos distintos sobre la hormona del crecimiento, evidencia disponible y estado regulatorio.",
    },
    intro: [
      "CJC-1295 y la ipamorelina estimulan la liberación de hormona del crecimiento por vías distintas: la primera imita a la GHRH; la segunda, a la grelina. Ambas son sustancias experimentales sin aprobación.",
    ],
    rows: [
      { attribute: "Receptor", a: "Receptor de GHRH", b: "GHS-R1a (grelina)" },
      { attribute: "Estructura", a: "Análogo de GHRH (1-29), con o sin DAC", b: "Pentapéptido" },
      { attribute: "Duración", a: "Días (con DAC) / minutos (sin DAC)", b: "Corta" },
      { attribute: "Evidencia humana", a: "Fase 1 en adultos sanos (2006)", b: "Fase 2 en íleo posoperatorio, sin beneficio" },
      { attribute: "Aprobación", a: "Ninguna", b: "Ninguna" },
    ],
    sections: [
      {
        heading: "Dos señales fisiológicas",
        body: ["La secreción de hormona del crecimiento está regulada por la GHRH (que la estimula), la somatostatina (que la inhibe) y la grelina (que la estimula por otro receptor). Por eso, en teoría, activar ambas vías puede tener efectos aditivos. Esa hipótesis no ha sido evaluada en ensayos clínicos con estas dos moléculas combinadas."],
        refs: ["teichman-2006", "raun-1998"],
      },
    ],
    caveats: ["Los “protocolos” combinados que circulan en internet no se basan en ensayos clínicos.", "Ambas sustancias están prohibidas por la AMA."],
    faqs: [{ q: "¿Por qué se mencionan juntos CJC-1295 e ipamorelina?", a: "Porque actúan sobre vías complementarias de la hormona del crecimiento. Sin embargo, no hay ensayos clínicos publicados que evalúen su combinación." }],
    references: ["teichman-2006", "raun-1998", "beck-2014", "fda-compounding-risks", "wada-list"],
    related: [
      { label: "Qué significa DAC", href: "/blog/que-significa-dac" },
      { label: "Investigación endocrina", href: "/investigacion" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
];

export const getComparison = (slug: string) => comparisons.find((c) => c.slug === slug);
