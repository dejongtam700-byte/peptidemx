import type { CategoryKey, EvidenceLevel, Molecule } from "./types";

export const categories: Record<CategoryKey, string> = {
  metabolica: "Investigación metabólica",
  clinica: "Investigación clínica",
  preclinica: "Investigación preclínica",
  celular: "Investigación celular",
  dermatologica: "Investigación dermatológica y cosmética",
  endocrina: "Investigación endocrina",
};

export const evidenceLabels: Record<EvidenceLevel, string> = {
  aprobado: "Principio activo con medicamentos aprobados",
  "fase-3": "Experimental · ensayos de fase 3",
  "clinico-temprano": "Experimental · datos clínicos limitados",
  preclinico: "Experimental · evidencia mayormente preclínica",
  cosmetico: "Ingrediente cosmético · uso médico no aprobado",
};

const REVIEW = "2026-11-27";
const PUBLISHED = "2026-11-27";

export const molecules: Molecule[] = [
  // ─────────────────────────────────────────────────────────── SEMAGLUTIDA
  {
    slug: "semaglutida",
    name: "Semaglutida",
    h1: "Semaglutida: qué es, cómo actúa y qué dice la investigación",
    aliases: ["Semaglutide", "Semaglutida", "NN9535 (código de desarrollo inyectable)"],
    category: categories.metabolica,
    categoryKey: "metabolica",
    short:
      "Análogo del GLP-1 humano de acción prolongada. Es el principio activo de Ozempic, Wegovy y Rybelsus, medicamentos de prescripción aprobados por diversas agencias.",
    evidenceLevel: "aprobado",
    researchStatus: "Amplia evidencia clínica de fase 3 y estudios de desenlaces cardiovasculares.",
    regulatoryStatus: "Medicamentos con semaglutida se comercializan en México con receta médica. Verifica cada producto en COFEPRIS.",
    illustration: { residues: 31, mod: "acido-graso", accent: "teal" },
    seo: {
      title: "Semaglutida: qué es, mecanismo y seguridad",
      description:
        "Qué es la semaglutida, cómo actúa sobre el receptor GLP-1, qué demostraron los ensayos STEP, SUSTAIN y SELECT, sus efectos secundarios y su situación regulatoria en México.",
    },
    summary: [
      "La semaglutida es un péptido sintético que imita a la hormona intestinal GLP-1 (péptido similar al glucagón tipo 1). A diferencia de la hormona natural, que se degrada en minutos, la semaglutida fue modificada químicamente para permanecer activa alrededor de una semana.",
      "Es el principio activo de tres marcas de Novo Nordisk: Ozempic (inyección semanal para diabetes tipo 2), Wegovy (inyección y, en algunos mercados, tableta para el control crónico del peso) y Rybelsus (tableta diaria para diabetes tipo 2). Mismo principio activo no significa mismo medicamento: dosis, indicaciones aprobadas y presentaciones son distintas.",
      "Su eficacia y seguridad se han evaluado en programas de ensayos clínicos con decenas de miles de participantes. Aun así, es un medicamento de prescripción con efectos adversos conocidos y contraindicaciones específicas.",
    ],
    keyFacts: [
      { label: "Tipo", value: "Péptido análogo de GLP-1" },
      { label: "Longitud", value: "31 aminoácidos" },
      { label: "Receptor", value: "GLP-1R" },
      { label: "Vida media", value: "≈ 1 semana" },
    ],
    classification: [
      { label: "Clase farmacológica", value: "Agonista del receptor de GLP-1 (AR GLP-1)" },
      { label: "Estructura", value: "Péptido de 31 aminoácidos con ~94 % de homología con el GLP-1 humano" },
      { label: "Modificaciones clave", value: "Ácido aminoisobutírico (Aib) en la posición 8, arginina en la 34 y una cadena de ácido graso C18 unida a la lisina 26" },
      { label: "Efecto de las modificaciones", value: "Resistencia a la enzima DPP-4 y unión reversible a albúmina, lo que prolonga su vida media" },
      { label: "Vías de administración aprobadas", value: "Subcutánea semanal y oral diaria (según el producto)" },
    ],
    mechanism: {
      heading: "Mecanismo de acción",
      body: [
        "La semaglutida se une al receptor de GLP-1, presente en las células beta del páncreas, en el tracto gastrointestinal y en regiones del sistema nervioso central implicadas en el apetito.",
        "En el páncreas estimula la secreción de insulina de forma dependiente de la glucosa —es decir, sobre todo cuando la glucosa está elevada— y reduce la secreción de glucagón. Además, retrasa el vaciamiento gástrico, sobre todo al inicio del tratamiento, y actúa sobre circuitos cerebrales de saciedad, lo que se asocia con una menor ingesta de alimentos.",
        "La cadena de ácido graso permite que la molécula se una a la albúmina circulante; esta unión la protege de la eliminación renal y de la degradación, y explica la dosificación semanal de la forma inyectable.",
      ],
      refs: ["drucker-2018", "lau-2015"],
    },
    research: [
      {
        heading: "Diabetes tipo 2 y desenlaces cardiovasculares",
        body: [
          "El ensayo SUSTAIN-6 evaluó la semaglutida inyectable en personas con diabetes tipo 2 y alto riesgo cardiovascular, y reportó una menor incidencia de eventos cardiovasculares mayores frente a placebo. PIONEER 6 evaluó la forma oral y demostró no inferioridad en seguridad cardiovascular.",
        ],
        refs: ["sustain6", "pioneer6"],
      },
      {
        heading: "Obesidad y sobrepeso",
        body: [
          "En STEP 1, adultos con obesidad o sobrepeso sin diabetes que recibieron semaglutida 2.4 mg semanal junto con intervención en estilo de vida presentaron una reducción media de peso corporal cercana al 15 % a las 68 semanas, frente a alrededor del 2 % con placebo.",
          "SELECT incluyó a personas con enfermedad cardiovascular establecida y sobrepeso u obesidad, sin diabetes, y reportó una reducción relativa de aproximadamente 20 % en eventos cardiovasculares mayores frente a placebo.",
        ],
        refs: ["step1", "select"],
      },
      {
        heading: "Formulación oral para el control de peso",
        body: [
          "En diciembre de 2025 la FDA de Estados Unidos aprobó una tableta de semaglutida de 25 mg bajo la marca Wegovy para el control crónico del peso. En agosto de 2026, Novo Nordisk comunicó la aprobación de esa presentación por COFEPRIS en México. La aprobación en un país no se traslada automáticamente a otro.",
        ],
        refs: ["fda-wegovy-pill-2025", "novo-mx-wegovy-oral-2026"],
      },
    ],
    evidence: {
      approved: "Ozempic, Wegovy y Rybelsus, aprobados por la FDA, la EMA y otras agencias. En México se comercializan con receta médica; cada registro debe verificarse en COFEPRIS.",
      established: "Control glucémico en diabetes tipo 2 y control crónico del peso, en las indicaciones y dosis de cada ficha técnica aprobada.",
      clinical: "Programas SUSTAIN, PIONEER, STEP, SELECT y FLOW, entre otros, con decenas de miles de participantes.",
      preclinical: "Estudios de descubrimiento sobre estabilidad, unión a albúmina y farmacología del receptor.",
      unverified: [
        "Uso con fines estéticos de corto plazo sin indicación médica.",
        "“Semaglutida” vendida como polvo liofilizado o “péptido de investigación”: no es un medicamento autorizado y su contenido real se desconoce.",
        "Afirmaciones de que es “natural” o “sin efectos secundarios”.",
      ],
    },
    limitations: [
      "Los resultados de los ensayos corresponden a poblaciones, dosis y duraciones específicas; no predicen la respuesta de una persona en particular.",
      "La mayoría de los grandes ensayos fueron financiados por el fabricante, algo habitual en el desarrollo de fármacos pero relevante al interpretar los resultados.",
      "Los datos de seguridad a muy largo plazo siguen acumulándose mediante farmacovigilancia.",
      "Al suspender el tratamiento, los estudios de extensión han observado recuperación de parte del peso perdido.",
    ],
    safety: {
      heading: "Consideraciones de seguridad conocidas",
      body: [
        "Los efectos adversos más frecuentes en las fichas técnicas son gastrointestinales: náusea, vómito, diarrea, estreñimiento y dolor abdominal, en general más intensos durante el escalamiento de dosis.",
        "Las fichas técnicas de Estados Unidos incluyen una advertencia por tumores de células C tiroideas observados en roedores; la semaglutida está contraindicada en personas con antecedente personal o familiar de carcinoma medular de tiroides o síndrome de neoplasia endocrina múltiple tipo 2.",
        "Otras advertencias incluyen pancreatitis, enfermedad de la vesícula biliar, hipoglucemia cuando se combina con insulina o sulfonilureas, lesión renal aguda asociada a deshidratación, complicaciones de retinopatía diabética y riesgo de aspiración pulmonar durante anestesia o sedación profunda.",
        "Esta lista no es exhaustiva ni sustituye la valoración de un profesional de la salud.",
      ],
      refs: ["fda-dailymed-ozempic", "fda-dailymed-wegovy", "ema-ozempic"],
    },
    mexico: {
      heading: "Situación regulatoria en México",
      body: [
        "Ozempic, Rybelsus y Wegovy se comercializan en México como medicamentos de prescripción. De acuerdo con comunicados de Novo Nordisk y reportes de prensa, Wegovy inyectable se lanzó en 2025 y COFEPRIS autorizó la presentación oral de 25 mg en agosto de 2026.",
        "COFEPRIS ha emitido alertas sanitarias por productos falsificados o no autorizados que se ostentan como semaglutida. La única forma confiable de confirmar que un producto está autorizado es consultar su registro sanitario en COFEPRIS y adquirirlo en establecimientos autorizados con receta.",
        "PeptideMX no ha verificado de forma independiente los números de registro sanitario de estos productos y no los publica.",
      ],
      refs: ["cofepris-registros", "cofepris-alertas", "novo-mx-wegovy-oral-2026", "expansion-wegovy-oral-2026"],
    },
    faqs: [
      { q: "¿La semaglutida y Ozempic son lo mismo?", a: "No exactamente. La semaglutida es el principio activo; Ozempic es una marca comercial que contiene semaglutida en dosis y presentación específicas, aprobada para diabetes tipo 2. Wegovy y Rybelsus contienen el mismo principio activo con otras dosis, vías o indicaciones." },
      { q: "¿Qué diferencia hay entre semaglutida oral e inyectable?", a: "La forma inyectable se aplica una vez por semana por vía subcutánea. La oral se toma diariamente y requiere condiciones específicas de administración (en ayunas, con poca agua y esperando antes de comer) porque su absorción en el estómago es limitada y depende de un potenciador de absorción." },
      { q: "¿Cuáles son los efectos secundarios más comunes de la semaglutida?", a: "Según las fichas técnicas, los más frecuentes son gastrointestinales: náusea, vómito, diarrea, estreñimiento y dolor abdominal. Existen advertencias adicionales, por ejemplo sobre pancreatitis y enfermedad de vesícula biliar, que deben valorarse con un profesional de la salud." },
      { q: "¿Se puede comprar semaglutida sin receta en México?", a: "Los medicamentos con semaglutida son de prescripción. Los productos que se ofrecen sin receta, en redes sociales o como “péptido de investigación” no tienen garantía de contenido, pureza ni esterilidad, y COFEPRIS ha alertado sobre su venta." },
    ],
    references: ["drucker-2018", "lau-2015", "sustain6", "pioneer6", "step1", "select", "fda-wegovy-pill-2025", "fda-dailymed-ozempic", "fda-dailymed-wegovy", "ema-ozempic", "cofepris-registros", "cofepris-alertas", "novo-mx-wegovy-oral-2026", "expansion-wegovy-oral-2026"],
    relatedArticles: ["que-es-la-semaglutida", "que-es-glp-1", "que-es-ozempic", "riesgos-medicamentos-no-autorizados"],
    relatedLinks: [
      { label: "Ozempic", href: "/medicamentos/ozempic" },
      { label: "Wegovy", href: "/medicamentos/wegovy" },
      { label: "Rybelsus", href: "/medicamentos/rybelsus" },
      { label: "Semaglutida vs. tirzepatida", href: "/comparativas/semaglutida-vs-tirzepatida" },
      { label: "Ozempic vs. Wegovy", href: "/comparativas/ozempic-vs-wegovy" },
      { label: "Qué es GLP-1", href: "/glp-1" },
      { label: "Seguridad de los medicamentos GLP-1", href: "/seguridad" },
    ],
    publishedAt: PUBLISHED,
    reviewedAt: REVIEW,
  },

  // ─────────────────────────────────────────────────────────── TIRZEPATIDA
  {
    slug: "tirzepatida",
    name: "Tirzepatida",
    h1: "Tirzepatida: qué es, investigación y seguridad",
    aliases: ["Tirzepatide", "Tirzepatida", "LY3298176"],
    category: categories.metabolica,
    categoryKey: "metabolica",
    short:
      "Primer agonista dual de los receptores GIP y GLP-1 aprobado. Es el principio activo de Mounjaro y, en Estados Unidos, también de Zepbound.",
    evidenceLevel: "aprobado",
    researchStatus: "Programas de fase 3 SURPASS y SURMOUNT completados; estudios adicionales en curso.",
    regulatoryStatus: "Mounjaro se comercializa en México con receta. Eli Lilly declara ser el único titular del registro de tirzepatida en el país.",
    illustration: { residues: 39, mod: "acido-graso", accent: "mixed" },
    seo: {
      title: "Tirzepatida: qué es, investigación y seguridad",
      description:
        "Tirzepatida explicada: agonista dual GIP/GLP-1, resultados de SURPASS y SURMOUNT, efectos secundarios, diferencias con semaglutida y situación de Mounjaro en México.",
    },
    summary: [
      "La tirzepatida es un péptido sintético de 39 aminoácidos que activa dos receptores de hormonas incretinas: el del GIP (polipéptido insulinotrópico dependiente de glucosa) y el del GLP-1. Por eso se describe como un agonista dual.",
      "Se comercializa como Mounjaro (aprobado inicialmente para diabetes tipo 2) y, en Estados Unidos, como Zepbound (control crónico del peso y apnea obstructiva del sueño en adultos con obesidad). En muchos países, incluido México, la marca disponible es Mounjaro.",
      "Sus ensayos de fase 3 mostraron reducciones de glucosa y de peso corporal mayores que las observadas con los comparadores evaluados, con un perfil de efectos adversos similar al de la clase GLP-1.",
    ],
    keyFacts: [
      { label: "Tipo", value: "Agonista dual GIP / GLP-1" },
      { label: "Longitud", value: "39 aminoácidos" },
      { label: "Receptores", value: "GIPR · GLP-1R" },
      { label: "Vida media", value: "≈ 5 días" },
    ],
    classification: [
      { label: "Clase farmacológica", value: "Agonista dual de los receptores de GIP y GLP-1" },
      { label: "Estructura", value: "Péptido lineal de 39 aminoácidos basado en la secuencia del GIP, con una cadena de ácido graso C20" },
      { label: "Perfil de receptor", value: "Mayor afinidad relativa por el receptor de GIP que por el de GLP-1 (agonismo “desbalanceado”)" },
      { label: "Administración aprobada", value: "Inyección subcutánea semanal" },
    ],
    mechanism: {
      heading: "Mecanismo de acción",
      body: [
        "La tirzepatida activa el receptor de GLP-1 —con efectos sobre la secreción de insulina dependiente de glucosa, el glucagón, el vaciamiento gástrico y el apetito— y además el receptor de GIP, la otra gran hormona incretina.",
        "El papel exacto de la activación del receptor de GIP en los resultados clínicos sigue en investigación. Los estudios de descubrimiento sugieren contribuciones a la sensibilidad a la insulina y a la regulación del tejido adiposo, y una posible mejor tolerancia gastrointestinal, pero estas hipótesis no están completamente resueltas.",
        "La cadena de ácido graso permite su unión a albúmina, lo que sustenta la administración semanal.",
      ],
      refs: ["coskun-2018", "nauck-2018"],
    },
    research: [
      {
        heading: "Diabetes tipo 2 (programa SURPASS)",
        body: [
          "En SURPASS-2, la tirzepatida se comparó directamente con semaglutida 1 mg en personas con diabetes tipo 2 y produjo mayores reducciones de hemoglobina glucosilada (HbA1c) y de peso corporal a las 40 semanas. Es importante notar que la dosis de semaglutida evaluada no fue la de 2.4 mg utilizada para el control de peso.",
        ],
        refs: ["surpass2"],
      },
      {
        heading: "Obesidad (programa SURMOUNT)",
        body: [
          "En SURMOUNT-1, adultos con obesidad o sobrepeso sin diabetes alcanzaron reducciones medias de peso de hasta alrededor del 21 % con la dosis de 15 mg a las 72 semanas, frente a cerca del 3 % con placebo.",
          "SURMOUNT-5 comparó directamente tirzepatida con semaglutida en adultos con obesidad sin diabetes, usando las dosis máximas toleradas de cada una, y reportó una reducción media de peso mayor con tirzepatida (≈ 20 % frente a ≈ 14 % a las 72 semanas).",
        ],
        refs: ["surmount1", "surmount5"],
      },
    ],
    evidence: {
      approved: "Mounjaro (diabetes tipo 2; en varios países también control de peso) y Zepbound (Estados Unidos: control crónico del peso y apnea obstructiva del sueño moderada a grave en adultos con obesidad).",
      established: "Control glucémico en diabetes tipo 2 y control crónico del peso, según cada ficha técnica aprobada.",
      clinical: "Programas SURPASS y SURMOUNT, además de estudios en apnea del sueño, insuficiencia cardiaca y desenlaces cardiovasculares.",
      preclinical: "Estudios de descubrimiento sobre señalización del receptor de GLP-1 y del receptor de GIP.",
      unverified: [
        "“Tirzepatida” sin marca, en viales o como polvo liofilizado: según COFEPRIS y el titular del registro, no corresponde a un medicamento autorizado en México.",
        "Afirmaciones de “mismo efecto con microdosis” o protocolos difundidos en redes sociales.",
      ],
    },
    limitations: [
      "Las comparaciones directas con semaglutida existen sólo en ciertas poblaciones y dosis (SURPASS-2, SURMOUNT-5); otras comparaciones se basan en ensayos distintos y no son directamente equiparables.",
      "La contribución específica del receptor de GIP a los resultados clínicos aún se debate.",
      "Los datos de seguridad a largo plazo continúan acumulándose.",
    ],
    safety: {
      heading: "Consideraciones de seguridad conocidas",
      body: [
        "Los efectos adversos más frecuentes son gastrointestinales (náusea, diarrea, vómito, estreñimiento, disminución del apetito), sobre todo durante el escalamiento de dosis.",
        "Las fichas técnicas de Estados Unidos incluyen la advertencia de tumores de células C tiroideas en roedores, con contraindicación en personas con antecedente personal o familiar de carcinoma medular de tiroides o MEN 2, además de advertencias sobre pancreatitis, enfermedad de vesícula biliar, hipoglucemia con insulina o sulfonilureas, lesión renal aguda y aspiración pulmonar durante la anestesia.",
        "Las fichas técnicas también indican que la tirzepatida puede reducir la eficacia de los anticonceptivos hormonales orales tras el inicio y en cada escalamiento de dosis, por lo que recomiendan medidas anticonceptivas adicionales durante esos periodos.",
      ],
      refs: ["fda-dailymed-mounjaro", "fda-dailymed-zepbound", "ema-mounjaro"],
    },
    mexico: {
      heading: "Situación regulatoria en México",
      body: [
        "Mounjaro se comercializa en México como medicamento de prescripción. En febrero de 2026, Eli Lilly declaró públicamente ser el único titular del registro sanitario para comercializar tirzepatida en México y no suministrar el principio activo a farmacias de preparación ni a otros fabricantes.",
        "En ese mismo periodo, COFEPRIS alertó sobre la venta ilegal de productos que se ostentan como tirzepatida, que pueden no contener el principio activo, contener dosis incorrectas o sustancias no declaradas.",
        "En las fuentes revisadas no identificamos un registro de la marca Zepbound en México. Para conocer las indicaciones autorizadas en el país, consulta la información para prescribir aprobada y el registro en COFEPRIS.",
      ],
      refs: ["lilly-mx-tirzepatida-2026", "cofepris-alertas", "cofepris-registros"],
    },
    faqs: [
      { q: "¿Qué significa que la tirzepatida sea un agonista dual?", a: "Que activa dos receptores distintos: el del GIP y el del GLP-1. Ambos pertenecen a las llamadas hormonas incretinas, que el intestino libera después de comer. La semaglutida, en cambio, sólo activa el receptor de GLP-1." },
      { q: "¿Mounjaro y Zepbound tienen el mismo principio activo?", a: "Sí. Ambos contienen tirzepatida. Se diferencian en la marca, las indicaciones aprobadas y los mercados donde se comercializan. En Estados Unidos, Mounjaro está aprobado para diabetes tipo 2 y Zepbound para control de peso y apnea del sueño." },
      { q: "¿La tirzepatida es mejor que la semaglutida?", a: "En los ensayos de comparación directa SURPASS-2 y SURMOUNT-5, la tirzepatida mostró mayores reducciones de glucosa o peso en las poblaciones estudiadas. “Mejor” depende de cada persona, sus condiciones de salud, tolerancia y acceso; la elección corresponde a un profesional de la salud." },
      { q: "¿Existe tirzepatida genérica en México?", a: "De acuerdo con las fuentes revisadas, no hay registros de tirzepatida genérica en México y Eli Lilly afirma ser el único titular del registro. Los productos que se presentan como tirzepatida “genérica” o “compuesta” no son medicamentos autorizados." },
    ],
    references: ["coskun-2018", "nauck-2018", "surpass2", "surmount1", "surmount5", "fda-dailymed-mounjaro", "fda-dailymed-zepbound", "ema-mounjaro", "lilly-mx-tirzepatida-2026", "cofepris-alertas", "cofepris-registros"],
    relatedArticles: ["que-es-la-tirzepatida", "que-son-los-agonistas-duales", "diferencias-semaglutida-tirzepatida", "que-es-mounjaro"],
    relatedLinks: [
      { label: "Mounjaro", href: "/medicamentos/mounjaro" },
      { label: "Zepbound", href: "/medicamentos/zepbound" },
      { label: "Semaglutida vs. tirzepatida", href: "/comparativas/semaglutida-vs-tirzepatida" },
      { label: "Tirzepatida vs. retatrutida", href: "/comparativas/tirzepatida-vs-retatrutida" },
      { label: "Ozempic vs. Mounjaro", href: "/comparativas/ozempic-vs-mounjaro" },
      { label: "GLP-1, GIP y glucagón", href: "/comparativas/glp-1-gip-glucagon" },
    ],
    publishedAt: PUBLISHED,
    reviewedAt: REVIEW,
  },

  // ─────────────────────────────────────────────────────────── RETATRUTIDA
  {
    slug: "retatrutida",
    name: "Retatrutida",
    h1: "Retatrutida (LY3437943): un agonista triple en investigación clínica",
    aliases: ["Retatrutide", "Retatrutida", "LY3437943"],
    category: categories.clinica,
    categoryKey: "clinica",
    short:
      "Molécula experimental que activa simultáneamente los receptores de GIP, GLP-1 y glucagón. Está en ensayos de fase 3 y no está aprobada en ningún país.",
    evidenceLevel: "fase-3",
    researchStatus: "Programa de fase 3 TRIUMPH con resultados principales comunicados por el patrocinador en 2025–2026.",
    regulatoryStatus: "No aprobada por COFEPRIS, la FDA ni la EMA a la fecha de revisión. Ningún producto de venta es un medicamento autorizado.",
    illustration: { residues: 39, mod: "acido-graso", accent: "blue" },
    seo: {
      title: "Retatrutida: qué es y estado de los estudios clínicos",
      description:
        "Retatrutida (LY3437943), agonista triple GIP/GLP-1/glucagón: qué es, resultados de fase 2, programa TRIUMPH de fase 3, efectos adversos investigados y por qué no está aprobada en México.",
    },
    summary: [
      "La retatrutida, conocida en su desarrollo como LY3437943, es un péptido experimental de Eli Lilly and Company que activa tres receptores: los de GIP, GLP-1 y glucagón. Por eso se le denomina agonista triple.",
      "Los ensayos de fase 2 publicados en revistas revisadas por pares reportaron reducciones de peso corporal sustanciales. El programa de fase 3 TRIUMPH está en marcha y el patrocinador ha comunicado resultados principales de varios estudios; los datos completos siguen en proceso de publicación y evaluación.",
      "A la fecha de nuestra última revisión, la retatrutida no está aprobada por ninguna agencia regulatoria. En México no existe registro sanitario: cualquier producto vendido como “retatrutida” no es un medicamento autorizado.",
    ],
    keyFacts: [
      { label: "Tipo", value: "Agonista triple" },
      { label: "Receptores", value: "GIPR · GLP-1R · GCGR" },
      { label: "Fase", value: "Fase 3 (TRIUMPH)" },
      { label: "Aprobación", value: "Ninguna" },
    ],
    classification: [
      { label: "Clase", value: "Agonista triple de receptores de GIP, GLP-1 y glucagón (experimental)" },
      { label: "Estructura", value: "Péptido sintético con una cadena de ácido graso que prolonga su vida media" },
      { label: "Código de desarrollo", value: "LY3437943" },
      { label: "Estado", value: "Medicamento en investigación; uso exclusivo dentro de ensayos clínicos autorizados" },
    ],
    mechanism: {
      heading: "Mecanismo de acción propuesto",
      body: [
        "La retatrutida añade al agonismo GIP/GLP-1 la activación del receptor de glucagón. El glucagón suele asociarse con el aumento de la glucosa, pero también incrementa el gasto energético y la oxidación de grasas en el hígado; la hipótesis es que, combinado con los efectos de las incretinas sobre la insulina y el apetito, este componente aporte reducciones adicionales de peso y de grasa hepática.",
        "Este mecanismo es una hipótesis farmacológica en evaluación clínica. Su balance entre beneficios y riesgos sólo podrá establecerse cuando se completen y evalúen los ensayos de fase 3.",
      ],
      refs: ["coskun-2022"],
    },
    research: [
      {
        heading: "Ensayos de fase 2 publicados",
        body: [
          "En un ensayo de fase 2 en adultos con obesidad sin diabetes, la dosis más alta (12 mg) se asoció con una reducción media de peso de alrededor del 24 % a las 48 semanas, frente a cerca del 2 % con placebo. Otro ensayo de fase 2 en personas con diabetes tipo 2 reportó reducciones de HbA1c y de peso dependientes de la dosis.",
        ],
        refs: ["retatrutide-ph2-obesity", "retatrutide-ph2-t2d"],
      },
      {
        heading: "Programa de fase 3 TRIUMPH",
        body: [
          "El programa TRIUMPH incluye estudios en obesidad, diabetes tipo 2, enfermedad cardiovascular y osteoartritis de rodilla, registrados en ClinicalTrials.gov. Según recopilaciones de los comunicados del patrocinador, TRIUMPH-4 (diciembre de 2025) y TRIUMPH-1, -2 y -3 (mayo–julio de 2026) cumplieron sus objetivos principales de reducción de peso.",
          "Estos resultados son “topline”: comunicados por la empresa antes de la publicación completa revisada por pares y de la evaluación regulatoria. No deben interpretarse como una aprobación ni como prueba definitiva de seguridad.",
        ],
        refs: ["ctgov-retatrutide", "ctgov-triumph1", "ctgov-triumph2", "retatrutide-triumph-topline"],
      },
    ],
    evidence: {
      approved: null,
      established: null,
      clinical: "Ensayos de fase 2 publicados (2023) y programa de fase 3 TRIUMPH con resultados principales comunicados por el patrocinador.",
      preclinical: "Estudios de descubrimiento sobre su actividad en los tres receptores.",
      unverified: [
        "Productos vendidos en línea como “retatrutida”, “reta” o “péptido de investigación”: no son medicamentos autorizados ni provienen de los ensayos clínicos.",
        "Dosis y protocolos difundidos en redes sociales: no existen dosis aprobadas.",
        "Fechas de lanzamiento en México: no hay ninguna confirmada por autoridades.",
      ],
    },
    limitations: [
      "Los datos de fase 3 disponibles son en buena parte resultados principales comunicados por el patrocinador.",
      "Los perfiles de seguridad a largo plazo y en poblaciones amplias aún no están establecidos.",
      "El efecto del agonismo del receptor de glucagón sobre la frecuencia cardiaca, el metabolismo y otros órganos requiere seguimiento.",
    ],
    safety: {
      heading: "Efectos adversos investigados",
      body: [
        "En los ensayos de fase 2, los eventos adversos más frecuentes fueron gastrointestinales (náusea, diarrea, vómito, estreñimiento), dependientes de la dosis y más frecuentes durante el escalamiento. También se observó un aumento de la frecuencia cardiaca dependiente de la dosis.",
        "Fuera de un ensayo clínico autorizado no existe ninguna garantía sobre la identidad, pureza, esterilidad o dosis de un producto que se presente como retatrutida.",
      ],
      refs: ["retatrutide-ph2-obesity", "retatrutide-ph2-t2d", "fda-glp1-unapproved"],
    },
    mexico: {
      heading: "Situación regulatoria en México",
      body: [
        "La retatrutida no cuenta con registro sanitario en México. Su uso legítimo se limita a ensayos clínicos autorizados. Su venta, promoción o importación como medicamento fuera de ese marco no está autorizada.",
        "La aprobación futura por la FDA u otra agencia tampoco implicaría una autorización automática en México: COFEPRIS realiza su propia evaluación.",
      ],
      refs: ["cofepris", "cofepris-registros", "lgs"],
    },
    faqs: [
      { q: "¿La retatrutida está aprobada?", a: "No. A la fecha de nuestra última revisión (noviembre de 2026), la retatrutida no está aprobada por COFEPRIS, la FDA, la EMA ni otra agencia. Se encuentra en ensayos de fase 3." },
      { q: "¿Qué es un agonista triple?", a: "Una molécula que activa tres receptores diferentes. En el caso de la retatrutida, los receptores de GIP, GLP-1 y glucagón. Las moléculas aprobadas actualmente activan uno (semaglutida) o dos (tirzepatida) de ellos." },
      { q: "¿Cuál es la diferencia entre tirzepatida y retatrutida?", a: "La tirzepatida activa los receptores de GIP y GLP-1 y está aprobada; la retatrutida añade el receptor de glucagón y sigue en investigación. Consulta nuestra comparativa para más detalle." },
      { q: "¿Es seguro usar retatrutida comprada en línea?", a: "No hay forma de saberlo, y por eso el riesgo es alto. Los productos vendidos en línea no provienen de ensayos clínicos, no han sido evaluados por COFEPRIS y su contenido real se desconoce." },
    ],
    references: ["coskun-2022", "retatrutide-ph2-obesity", "retatrutide-ph2-t2d", "ctgov-retatrutide", "ctgov-triumph1", "ctgov-triumph2", "retatrutide-triumph-topline", "fda-glp1-unapproved", "cofepris", "cofepris-registros", "lgs"],
    relatedArticles: ["que-es-la-retatrutida", "que-son-los-agonistas-triples", "como-funcionan-los-ensayos-clinicos"],
    relatedLinks: [
      { label: "Tirzepatida vs. retatrutida", href: "/comparativas/tirzepatida-vs-retatrutida" },
      { label: "GLP-1, GIP y glucagón", href: "/comparativas/glp-1-gip-glucagon" },
      { label: "Medicamentos experimentales", href: "/seguridad" },
      { label: "Investigación clínica", href: "/investigacion" },
    ],
    publishedAt: PUBLISHED,
    reviewedAt: REVIEW,
  },

  // ─────────────────────────────────────────────────────────── BPC-157
  {
    slug: "bpc-157",
    name: "BPC-157",
    h1: "BPC-157: qué es y qué dice realmente la evidencia científica",
    aliases: ["BPC157", "BPC 157", "Body Protection Compound 157", "Pentadecapéptido BPC 157", "PL 14736"],
    category: categories.preclinica,
    categoryKey: "preclinica",
    short:
      "Pentadecapéptido sintético estudiado principalmente en modelos animales. No existe ningún medicamento aprobado que lo contenga y la evidencia en humanos es mínima.",
    evidenceLevel: "preclinico",
    researchStatus: "Evidencia mayoritariamente preclínica (roedores, cultivos celulares). Datos en humanos muy escasos.",
    regulatoryStatus: "Sin registro sanitario en México. Incluido en la Lista de Prohibiciones de la AMA.",
    illustration: { residues: 15, mod: "ninguna", accent: "teal" },
    seo: {
      title: "BPC-157: qué es, evidencia científica y seguridad",
      description:
        "Qué es BPC-157, qué se ha estudiado en modelos animales, por qué la evidencia en humanos es insuficiente, consideraciones de seguridad y su situación regulatoria en México.",
    },
    summary: [
      "BPC-157 es un péptido sintético de 15 aminoácidos. Su nombre proviene de “Body Protection Compound”, y se describió originalmente como un fragmento de una proteína presente en el jugo gástrico humano.",
      "La gran mayoría de la investigación publicada se realizó en roedores y en cultivos celulares, y una parte considerable proviene de un mismo grupo de investigación. Estos estudios exploraron modelos de lesiones gastrointestinales, tendones, ligamentos y músculo.",
      "No existe ningún medicamento aprobado que contenga BPC-157, ni ensayos clínicos controlados de calidad que demuestren su eficacia o seguridad en personas. Las afirmaciones de “curación” que circulan en internet no están respaldadas por evidencia humana.",
    ],
    keyFacts: [
      { label: "Tipo", value: "Pentadecapéptido sintético" },
      { label: "Longitud", value: "15 aminoácidos" },
      { label: "Evidencia", value: "Preclínica" },
      { label: "Aprobación", value: "Ninguna" },
    ],
    classification: [
      { label: "Clase", value: "Péptido sintético experimental; sin clase farmacológica aprobada" },
      { label: "Secuencia descrita", value: "Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val (GEPPPGKPADDAGLV)" },
      { label: "Origen", value: "Descrito como fragmento parcial de una proteína del jugo gástrico; la proteína de origen no está bien caracterizada" },
      { label: "Estado", value: "Sustancia en investigación; sin indicación médica aprobada" },
    ],
    mechanism: {
      heading: "Mecanismos propuestos (no confirmados en humanos)",
      body: [
        "Los estudios en animales y células han propuesto efectos sobre la formación de vasos sanguíneos (angiogénesis), el sistema del óxido nítrico y la migración de fibroblastos, células clave en la reparación de tejidos.",
        "Estas propuestas provienen de modelos experimentales. No se ha identificado un receptor específico para BPC-157 y no se ha demostrado que estos mecanismos operen igual en el organismo humano.",
      ],
      refs: ["gwyer-2019"],
    },
    research: [
      {
        heading: "Lo que se ha estudiado",
        body: [
          "Revisiones de la literatura describen decenas de estudios en roedores sobre lesiones gástricas, intestinales, tendinosas, ligamentosas y musculares, en los que se reportaron efectos favorables. La mayoría son estudios pequeños, de un solo laboratorio y sin replicación independiente amplia.",
          "Los reportes en humanos se limitan a muy pocos estudios pequeños o series de casos, sin la metodología de ensayos clínicos aleatorizados y controlados.",
        ],
        refs: ["gwyer-2019", "bpc-pubmed"],
      },
    ],
    evidence: {
      approved: null,
      established: null,
      clinical: "Prácticamente inexistente: muy pocos reportes pequeños, sin ensayos controlados concluyentes publicados.",
      preclinical: "Numerosos estudios en roedores y en cultivos celulares, concentrados en pocos grupos de investigación.",
      unverified: [
        "“Acelera la recuperación de lesiones” en personas.",
        "“Repara el intestino” o “cura la gastritis”.",
        "“No tiene efectos secundarios”: la ausencia de datos no equivale a seguridad.",
        "Productos “grado farmacéutico” o “para uso humano”: no existe ningún estándar farmacéutico aprobado para BPC-157.",
      ],
    },
    limitations: [
      "Los resultados en roedores con frecuencia no se reproducen en humanos.",
      "Gran parte de la literatura proviene de un número reducido de autores, lo que limita la replicación independiente.",
      "No existen datos de farmacocinética, dosis segura ni toxicidad a largo plazo en humanos.",
      "Su capacidad de estimular la angiogénesis plantea preguntas teóricas de seguridad que no han sido estudiadas adecuadamente.",
    ],
    safety: {
      heading: "Consideraciones de seguridad",
      body: [
        "La FDA de Estados Unidos incluyó a BPC-157 entre las sustancias a granel que pueden presentar riesgos significativos de seguridad para su uso en preparaciones magistrales, citando la falta de información sobre seguridad en humanos y riesgos como la inmunogenicidad e impurezas relacionadas con el péptido.",
        "Los productos que circulan en internet se venden con frecuencia como “sólo para investigación”, sin control de identidad, pureza ni esterilidad. Inyectar un producto no estéril implica riesgo de infecciones.",
        "BPC-157 figura en la Lista de Prohibiciones de la Agencia Mundial Antidopaje (sustancias no aprobadas).",
      ],
      refs: ["fda-compounding-risks", "wada-list"],
    },
    mexico: {
      heading: "Situación regulatoria en México",
      body: [
        "No existe ningún medicamento con BPC-157 que cuente con registro sanitario de COFEPRIS. Por lo tanto, no puede comercializarse ni anunciarse legalmente como medicamento en México.",
        "Si encuentras productos que prometen beneficios terapéuticos, puedes reportarlos a COFEPRIS.",
      ],
      refs: ["cofepris", "cofepris-registros", "lgs"],
    },
    faqs: [
      { q: "¿BPC-157 está aprobado en México?", a: "No. No existe ningún medicamento con BPC-157 registrado ante COFEPRIS, ni tampoco aprobado por la FDA o la EMA." },
      { q: "¿Hay estudios de BPC-157 en humanos?", a: "Son extremadamente escasos y pequeños. La evidencia publicada es casi en su totalidad en animales y células, lo que no permite concluir sobre eficacia ni seguridad en personas." },
      { q: "¿Por qué BPC-157 está prohibido en el deporte?", a: "La Agencia Mundial Antidopaje incluye las sustancias farmacológicas sin aprobación para uso terapéutico humano en su categoría S0, y menciona expresamente a BPC-157." },
      { q: "¿BPC-157 y TB-500 son lo mismo?", a: "No. Son péptidos distintos, con secuencias, orígenes y literatura científica diferentes. Consulta nuestra comparativa BPC-157 vs. TB-500." },
    ],
    references: ["gwyer-2019", "bpc-pubmed", "fda-compounding-risks", "wada-list", "cofepris", "cofepris-registros", "lgs"],
    relatedArticles: ["que-es-bpc-157", "diferencias-estudios-animales-humanos", "riesgos-medicamentos-no-autorizados"],
    relatedLinks: [
      { label: "BPC-157 vs. TB-500", href: "/comparativas/bpc-157-vs-tb-500" },
      { label: "Estudios animales vs. humanos", href: "/blog/diferencias-estudios-animales-humanos" },
      { label: "Investigación preclínica", href: "/investigacion" },
      { label: "Seguridad", href: "/seguridad" },
    ],
    publishedAt: PUBLISHED,
    reviewedAt: REVIEW,
  },

  // ─────────────────────────────────────────────────────────── TB-500
  {
    slug: "tb-500",
    name: "TB-500",
    h1: "TB-500 y timosina beta-4: qué son y en qué se diferencian",
    aliases: ["TB500", "TB 500", "Timosina beta-4 (relacionada)", "Thymosin beta-4 (relacionada)"],
    category: categories.celular,
    categoryKey: "celular",
    short:
      "Nombre comercial no estandarizado asociado a la timosina β4, una proteína natural de 43 aminoácidos. Su identidad química varía según el proveedor y no existe ningún producto aprobado.",
    evidenceLevel: "preclinico",
    researchStatus: "La timosina β4 tiene investigación celular, animal y algunos ensayos clínicos con formulaciones específicas; “TB-500” como tal carece de ensayos clínicos.",
    regulatoryStatus: "Sin registro sanitario en México. Prohibido por la AMA.",
    illustration: { residues: 7, mod: "acetil", accent: "blue" },
    seo: {
      title: "TB-500 y timosina beta-4: qué son y evidencia",
      description:
        "Qué es TB-500, su relación con la timosina beta-4, por qué no son intercambiables, qué se ha investigado sobre reparación tisular y su situación regulatoria en México.",
    },
    summary: [
      "La timosina beta-4 (Tβ4) es una proteína natural de 43 aminoácidos presente en casi todas las células del cuerpo. Su función mejor caracterizada es regular la actina, una proteína esencial del esqueleto celular que interviene en la forma y el movimiento de las células.",
      "“TB-500” no es un nombre farmacológico estandarizado. En el mercado se usa para referirse a un fragmento sintético de la timosina β4 —con frecuencia descrito como la secuencia LKKTETQ, correspondiente a la región de unión a actina— y, en otros casos, a la proteína completa. Esa ambigüedad significa que dos productos con la etiqueta “TB-500” pueden ser sustancias distintas.",
      "La investigación sobre reparación de tejidos se ha realizado principalmente con la timosina β4 en modelos celulares y animales, y con formulaciones específicas en algunos ensayos clínicos. Estos resultados no pueden atribuirse automáticamente a los productos que se venden como TB-500.",
    ],
    keyFacts: [
      { label: "Tβ4 natural", value: "43 aminoácidos" },
      { label: "Fragmento citado", value: "LKKTETQ (7 aa)" },
      { label: "Función", value: "Regulación de actina" },
      { label: "Aprobación", value: "Ninguna" },
    ],
    classification: [
      { label: "Timosina β4", value: "Proteína endógena de 43 aminoácidos; principal secuestradora de actina monomérica en células" },
      { label: "TB-500", value: "Denominación comercial; suele referirse a un fragmento sintético (residuos 17–23, LKKTETQ), a veces acetilado" },
      { label: "Clase", value: "Péptido experimental sin indicación médica aprobada" },
    ],
    nomenclature: {
      heading: "Por qué los nombres no son intercambiables",
      body: [
        "En la literatura científica, “timosina β4” designa una proteína concreta con secuencia conocida. “TB-500” es una etiqueta del mercado sin una definición química oficial. Un estudio realizado con timosina β4 completa —o con una formulación farmacéutica específica en un ensayo clínico— no demuestra nada sobre un fragmento sintético de siete aminoácidos vendido con otro nombre.",
        "Para evaluar cualquier afirmación, la primera pregunta es: ¿qué molécula exacta se estudió, en qué modelo y con qué formulación?",
      ],
      refs: ["goldstein-2012"],
    },
    mechanism: {
      heading: "Mecanismo de la timosina β4",
      body: [
        "La timosina β4 se une a la actina monomérica (G-actina) y regula su disponibilidad para formar filamentos. Este proceso influye en la migración celular, un paso necesario en la cicatrización. En modelos experimentales se han descrito también efectos sobre la angiogénesis y la inflamación.",
        "La región de unión a actina es la que da origen al fragmento asociado con TB-500, pero que un fragmento contenga esa región no garantiza que reproduzca la actividad de la proteína completa.",
      ],
      refs: ["goldstein-2012"],
    },
    research: [
      {
        heading: "Investigación sobre reparación tisular",
        body: [
          "La timosina β4 se ha estudiado en modelos celulares y animales de cicatrización de heridas, lesiones corneales y daño cardiaco. También se han realizado ensayos clínicos con formulaciones específicas de timosina β4 (por ejemplo, gotas oftálmicas y geles tópicos), con resultados variables y sin aprobación regulatoria derivada.",
          "No hemos identificado ensayos clínicos publicados con un producto definido como “TB-500”.",
        ],
        refs: ["goldstein-2012", "tb4-pubmed"],
      },
    ],
    evidence: {
      approved: null,
      established: null,
      clinical: "Ensayos con formulaciones específicas de timosina β4 (oftálmicas, tópicas), sin aprobación derivada. Ninguno con “TB-500”.",
      preclinical: "Estudios celulares y animales con timosina β4 en cicatrización, córnea y corazón.",
      unverified: [
        "Que TB-500 “acelera la recuperación muscular” en personas.",
        "Que TB-500 y la timosina β4 son la misma sustancia.",
        "Que es seguro porque “el cuerpo ya lo produce”.",
      ],
    },
    limitations: [
      "La falta de una definición química estandarizada impide comparar productos o estudios.",
      "La evidencia preclínica no se ha traducido en usos clínicos aprobados.",
      "No existen datos de seguridad en humanos para los fragmentos sintéticos comercializados.",
    ],
    safety: {
      heading: "Consideraciones de seguridad",
      body: [
        "La FDA incluyó fragmentos de timosina β4 entre las sustancias que pueden presentar riesgos significativos de seguridad en preparaciones magistrales, por la falta de datos en humanos y posibles riesgos de inmunogenicidad e impurezas.",
        "La Agencia Mundial Antidopaje prohíbe la timosina β4 y sus derivados, y menciona expresamente a TB-500.",
        "Los productos “de investigación” carecen de control de identidad, pureza y esterilidad.",
      ],
      refs: ["fda-compounding-risks", "wada-list"],
    },
    mexico: {
      heading: "Situación regulatoria en México",
      body: [
        "No existe ningún medicamento con timosina β4 o TB-500 con registro sanitario en México. No puede comercializarse ni anunciarse legalmente como medicamento.",
      ],
      refs: ["cofepris", "cofepris-registros"],
    },
    faqs: [
      { q: "¿TB-500 es lo mismo que timosina beta-4?", a: "No necesariamente. La timosina β4 es una proteína natural de 43 aminoácidos. “TB-500” es un nombre comercial que suele designar un fragmento sintético de esa proteína, aunque algunos proveedores lo usan para la molécula completa." },
      { q: "¿Qué evidencia científica existe sobre TB-500?", a: "La investigación existente se ha hecho sobre todo con timosina β4 en células y animales. No identificamos ensayos clínicos publicados con productos definidos como TB-500." },
      { q: "¿TB-500 está aprobado en México?", a: "No. No hay ningún medicamento con TB-500 o timosina β4 registrado ante COFEPRIS." },
    ],
    references: ["goldstein-2012", "tb4-pubmed", "fda-compounding-risks", "wada-list", "cofepris", "cofepris-registros"],
    relatedArticles: ["que-es-tb-500", "diferencias-estudios-animales-humanos"],
    relatedLinks: [
      { label: "BPC-157 vs. TB-500", href: "/comparativas/bpc-157-vs-tb-500" },
      { label: "Péptidos, proteínas y aminoácidos", href: "/blog/peptidos-proteinas-aminoacidos" },
      { label: "Investigación preclínica", href: "/investigacion" },
    ],
    publishedAt: PUBLISHED,
    reviewedAt: REVIEW,
  },

  // ─────────────────────────────────────────────────────────── GHK-Cu
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    h1: "GHK-Cu: el péptido de cobre en la investigación dermatológica",
    aliases: ["GHK Cu", "GHK Copper", "Copper peptide", "Péptido de cobre", "Copper tripeptide-1", "Tripéptido de cobre"],
    category: categories.dermatologica,
    categoryKey: "dermatologica",
    short:
      "Complejo de cobre con el tripéptido glicil-histidil-lisina, presente de forma natural en el plasma humano y usado como ingrediente cosmético. No es un medicamento aprobado.",
    evidenceLevel: "cosmetico",
    researchStatus: "Estudios in vitro, en animales y estudios cosméticos pequeños. Sin ensayos clínicos que respalden usos terapéuticos.",
    regulatoryStatus: "Ingrediente en productos cosméticos tópicos. Ningún medicamento con GHK-Cu tiene registro en México.",
    illustration: { residues: 3, mod: "cobre", accent: "teal" },
    seo: {
      title: "GHK-Cu (péptido de cobre): qué es e investigación",
      description:
        "GHK-Cu o tripéptido de cobre: qué es, qué estudió la investigación dermatológica y cosmética, límites de la evidencia y diferencia entre un cosmético tópico y un medicamento.",
    },
    summary: [
      "GHK es un tripéptido —una cadena de sólo tres aminoácidos: glicina, histidina y lisina— que se une con alta afinidad al ion cobre (Cu²⁺). El complejo resultante se conoce como GHK-Cu, péptido de cobre o, en la nomenclatura cosmética, Copper Tripeptide-1.",
      "Fue aislado del plasma humano en la década de 1970. Desde entonces se ha estudiado en cultivos celulares y modelos animales por su relación con la síntesis de colágeno y la cicatrización, y se incorporó como ingrediente en productos cosméticos para la piel.",
      "La evidencia en humanos proviene principalmente de estudios cosméticos pequeños, a menudo patrocinados por la industria. No existe un medicamento aprobado con GHK-Cu, y los usos inyectables que se promueven en internet no tienen respaldo clínico.",
    ],
    keyFacts: [
      { label: "Tipo", value: "Tripéptido + cobre" },
      { label: "Secuencia", value: "Gly-His-Lys" },
      { label: "Uso actual", value: "Ingrediente cosmético" },
      { label: "Medicamento", value: "No aprobado" },
    ],
    classification: [
      { label: "Estructura", value: "Tripéptido glicil-L-histidil-L-lisina complejado con cobre (II)" },
      { label: "Nombre INCI", value: "Copper Tripeptide-1" },
      { label: "Origen", value: "Presente de forma natural en plasma, saliva y orina humanos" },
      { label: "Categoría de uso", value: "Ingrediente cosmético tópico; no aprobado como medicamento" },
    ],
    mechanism: {
      heading: "Mecanismos estudiados",
      body: [
        "En estudios de laboratorio, GHK-Cu se ha asociado con la estimulación de la síntesis de colágeno y glucosaminoglucanos por fibroblastos, con la modulación de enzimas de remodelación de la matriz extracelular y con la entrega de cobre, un cofactor de enzimas como la lisil oxidasa.",
        "Análisis de expresión génica han sugerido que GHK modula la actividad de numerosos genes. Estos hallazgos son de naturaleza exploratoria y no equivalen a un efecto clínico demostrado.",
      ],
      refs: ["pickart-2018", "pickart-2015"],
    },
    research: [
      {
        heading: "Investigación dermatológica y cosmética",
        body: [
          "Revisiones de la literatura describen estudios in vitro y en animales sobre cicatrización, así como estudios cosméticos pequeños con cremas que contienen GHK-Cu, en los que se reportaron mejoras en parámetros como la firmeza o las líneas finas. Muchos de estos estudios tienen tamaños de muestra reducidos, duración corta y vínculos con la industria.",
        ],
        refs: ["pickart-2018", "pickart-2015"],
      },
    ],
    evidence: {
      approved: null,
      established: "Uso como ingrediente cosmético tópico. No constituye un uso médico aprobado.",
      clinical: "Estudios cosméticos pequeños; sin ensayos clínicos que respalden indicaciones terapéuticas.",
      preclinical: "Estudios in vitro y en animales sobre colágeno, matriz extracelular y cicatrización.",
      unverified: [
        "Inyecciones de GHK-Cu con fines “antienvejecimiento”.",
        "Crecimiento de cabello garantizado.",
        "Efectos sistémicos “regenerativos” en personas.",
      ],
    },
    limitations: [
      "Los estudios cosméticos suelen ser pequeños, cortos y patrocinados.",
      "La penetración cutánea de un péptido con cobre depende de la formulación; un resultado con una crema no se aplica a otra.",
      "Los datos de expresión génica son correlacionales y exploratorios.",
    ],
    safety: {
      heading: "Consideraciones de seguridad",
      body: [
        "En formulaciones cosméticas tópicas, el GHK-Cu se usa ampliamente. Como con cualquier ingrediente, pueden presentarse irritación o reacciones de sensibilidad.",
        "La administración inyectable no corresponde a un uso cosmético y no cuenta con evaluación de seguridad publicada ni aprobación regulatoria.",
      ],
      refs: ["pickart-2018"],
    },
    mexico: {
      heading: "Situación regulatoria en México",
      body: [
        "En México, los productos cosméticos están sujetos a la Ley General de Salud y a la regulación sanitaria de productos y servicios, y no pueden atribuirse propiedades terapéuticas. Un cosmético que contiene GHK-Cu no es un medicamento.",
        "No existe ningún medicamento con GHK-Cu con registro sanitario de COFEPRIS. Un producto inyectable que se promocione con fines terapéuticos o estéticos no está autorizado como medicamento.",
      ],
      refs: ["lgs", "cofepris"],
    },
    faqs: [
      { q: "¿Qué es el péptido de cobre?", a: "Es el nombre común del complejo GHK-Cu: un tripéptido (glicina-histidina-lisina) unido a un ion de cobre. En las etiquetas de cosméticos aparece como Copper Tripeptide-1." },
      { q: "¿GHK-Cu es un medicamento?", a: "No. Se usa como ingrediente en cosméticos tópicos. No existe un medicamento aprobado que lo contenga." },
      { q: "¿Funciona el GHK-Cu en cremas?", a: "Algunos estudios cosméticos pequeños han reportado mejoras en parámetros de la piel, pero su calidad metodológica es limitada. El resultado depende de la formulación, la concentración y la capacidad de penetración." },
    ],
    references: ["pickart-2018", "pickart-2015", "lgs", "cofepris"],
    relatedArticles: ["que-es-ghk-cu", "peptidos-de-cobre-investigacion-cosmetica"],
    relatedLinks: [
      { label: "Péptidos de cobre en cosmética", href: "/blog/peptidos-de-cobre-investigacion-cosmetica" },
      { label: "Qué son los péptidos", href: "/blog/que-son-los-peptidos" },
      { label: "Catálogo de péptidos", href: "/peptidos" },
    ],
    publishedAt: PUBLISHED,
    reviewedAt: REVIEW,
  },

  // ─────────────────────────────────────────────────────────── IPAMORELINA
  {
    slug: "ipamorelina",
    name: "Ipamorelina",
    h1: "Ipamorelina: un secretagogo de hormona del crecimiento en investigación",
    aliases: ["Ipamorelin", "Ipamorelina", "NNC 26-0161"],
    category: categories.endocrina,
    categoryKey: "endocrina",
    short:
      "Pentapéptido sintético que activa el receptor de grelina y estimula la liberación de hormona del crecimiento. Su desarrollo clínico no condujo a ninguna aprobación.",
    evidenceLevel: "clinico-temprano",
    researchStatus: "Estudios preclínicos y ensayos clínicos tempranos; un ensayo de fase 2 en íleo posoperatorio no demostró beneficio.",
    regulatoryStatus: "Sin registro sanitario en México. Prohibido por la AMA.",
    illustration: { residues: 5, mod: "ninguna", accent: "blue" },
    seo: {
      title: "Ipamorelina: qué es, receptor de grelina y evidencia",
      description:
        "Qué es la ipamorelina, cómo actúa sobre el receptor de grelina y la hormona del crecimiento, qué mostró su investigación clínica y por qué no es un medicamento aprobado.",
    },
    summary: [
      "La ipamorelina es un péptido sintético de cinco aminoácidos que pertenece a los secretagogos de la hormona del crecimiento (GHS): moléculas que estimulan a la hipófisis para liberar hormona del crecimiento (GH).",
      "Actúa sobre el receptor de grelina (GHS-R1a). En estudios preclínicos de finales de los años noventa se describió como “selectiva” porque estimulaba la liberación de GH sin aumentos relevantes de ACTH o cortisol a las dosis estudiadas.",
      "Se evaluó clínicamente para el íleo posoperatorio, sin demostrar beneficio significativo en un ensayo de fase 2. No es un medicamento aprobado en ningún país.",
    ],
    keyFacts: [
      { label: "Tipo", value: "Pentapéptido" },
      { label: "Receptor", value: "GHS-R1a (grelina)" },
      { label: "Efecto", value: "Liberación de GH" },
      { label: "Aprobación", value: "Ninguna" },
    ],
    classification: [
      { label: "Clase", value: "Secretagogo de hormona del crecimiento; agonista del receptor de grelina" },
      { label: "Estructura", value: "Pentapéptido sintético con aminoácidos no naturales (Aib-His-D-2Nal-D-Phe-Lys-NH₂)" },
      { label: "Estado", value: "Experimental; desarrollo clínico sin aprobación" },
    ],
    mechanism: {
      heading: "Mecanismo de acción",
      body: [
        "La grelina es una hormona producida principalmente en el estómago que, entre otras funciones, estimula la liberación de hormona del crecimiento al activar el receptor GHS-R1a en la hipófisis y el hipotálamo. La ipamorelina imita esa acción.",
        "La hormona del crecimiento, a su vez, estimula la producción hepática de IGF-1. La regulación de este eje es compleja; estimularlo de forma externa sin indicación médica puede alterar el metabolismo de la glucosa y otros procesos.",
      ],
      refs: ["raun-1998"],
    },
    research: [
      {
        heading: "Investigación preclínica y clínica",
        body: [
          "Los estudios iniciales en animales describieron una liberación de GH dependiente de la dosis con escasa activación de otras hormonas hipofisarias.",
          "Su desarrollo clínico se orientó al íleo posoperatorio (la parálisis temporal del intestino tras una cirugía). En un ensayo de fase 2 en pacientes sometidos a resección intestinal, la ipamorelina no mostró una mejoría significativa frente a placebo en el desenlace principal.",
        ],
        refs: ["raun-1998", "beck-2014", "ipamorelin-pubmed"],
      },
    ],
    evidence: {
      approved: null,
      established: null,
      clinical: "Ensayos tempranos y un ensayo de fase 2 en íleo posoperatorio sin beneficio significativo.",
      preclinical: "Estudios en animales sobre liberación selectiva de GH.",
      unverified: [
        "Aumento de masa muscular o “antienvejecimiento” en personas sanas.",
        "Mejora del sueño o de la composición corporal.",
        "Combinaciones con CJC-1295 promovidas como “protocolos”.",
      ],
    },
    limitations: [
      "No existen ensayos clínicos que respalden su uso en personas sanas.",
      "La elevación sostenida de GH/IGF-1 sin indicación médica tiene riesgos potenciales que no se han estudiado con este compuesto.",
      "La selectividad descrita en animales no se ha caracterizado ampliamente en humanos.",
    ],
    safety: {
      heading: "Consideraciones de seguridad",
      body: [
        "La FDA incluyó la ipamorelina entre las sustancias a granel que pueden presentar riesgos significativos de seguridad en preparaciones magistrales.",
        "La Agencia Mundial Antidopaje prohíbe los secretagogos de hormona del crecimiento, incluidos los agonistas del receptor de grelina.",
      ],
      refs: ["fda-compounding-risks", "wada-list"],
    },
    mexico: {
      heading: "Situación regulatoria en México",
      body: ["No existe ningún medicamento con ipamorelina con registro sanitario en México. No puede comercializarse ni anunciarse legalmente como medicamento."],
      refs: ["cofepris", "cofepris-registros"],
    },
    faqs: [
      { q: "¿Qué es un secretagogo de hormona del crecimiento?", a: "Una molécula que estimula a la hipófisis para que libere hormona del crecimiento. Puede actuar sobre el receptor de grelina, como la ipamorelina, o sobre el receptor de GHRH, como los análogos de GHRH." },
      { q: "¿La ipamorelina es una hormona del crecimiento?", a: "No. No es hormona del crecimiento; es un péptido que estimula su liberación por el propio organismo." },
      { q: "¿La ipamorelina está aprobada?", a: "No. Ninguna agencia regulatoria la ha aprobado como medicamento." },
    ],
    references: ["raun-1998", "beck-2014", "ipamorelin-pubmed", "fda-compounding-risks", "wada-list", "cofepris", "cofepris-registros"],
    relatedArticles: ["que-es-la-ipamorelina", "que-es-cjc-1295"],
    relatedLinks: [
      { label: "CJC-1295 e ipamorelina", href: "/comparativas/cjc-1295-e-ipamorelina" },
      { label: "CJC-1295", href: "/peptidos/cjc-1295" },
      { label: "Investigación endocrina", href: "/investigacion" },
    ],
    publishedAt: PUBLISHED,
    reviewedAt: REVIEW,
  },

  // ─────────────────────────────────────────────────────────── CJC-1295
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    h1: "CJC-1295: análogo de GHRH, con y sin DAC",
    aliases: ["CJC1295", "CJC 1295", "CJC-1295 con DAC", "CJC-1295 sin DAC", "Modified GRF (1-29)"],
    category: categories.endocrina,
    categoryKey: "endocrina",
    short:
      "Análogo sintético de la hormona liberadora de hormona del crecimiento (GHRH). “Con DAC” y “sin DAC” designan moléculas distintas con duraciones de acción muy diferentes.",
    evidenceLevel: "clinico-temprano",
    researchStatus: "Estudios de fase 1 en adultos sanos (2006); desarrollo clínico interrumpido sin aprobación.",
    regulatoryStatus: "Sin registro sanitario en México. Prohibido por la AMA.",
    illustration: { residues: 30, mod: "dac", accent: "mixed" },
    seo: {
      title: "CJC-1295 con y sin DAC: qué es e investigación",
      description:
        "Qué es CJC-1295, qué significa DAC, por qué “CJC-1295 sin DAC” es en realidad otra molécula (Mod GRF 1-29), qué mostraron los estudios en humanos y su situación regulatoria.",
    },
    summary: [
      "CJC-1295 es un análogo sintético de la GHRH, la hormona hipotalámica que estimula la liberación de hormona del crecimiento. Se construyó a partir de los primeros 29 aminoácidos de la GHRH —la porción con actividad biológica— con cuatro sustituciones que la protegen de la degradación.",
      "Lo que lo distingue es el DAC (Drug Affinity Complex): un enlazador químico que permite a la molécula unirse de forma covalente a la albúmina de la sangre. Esto prolonga su vida media de minutos a varios días.",
      "En el mercado, “CJC-1295 sin DAC” designa un compuesto diferente, conocido en la literatura como GRF (1-29) modificado o Mod GRF 1-29, con una duración de acción mucho más corta. Tratar ambos nombres como equivalentes es un error de identidad molecular.",
    ],
    keyFacts: [
      { label: "Tipo", value: "Análogo de GHRH" },
      { label: "Base", value: "GHRH (1-29)" },
      { label: "Con DAC", value: "Vida media ≈ 6–8 días" },
      { label: "Aprobación", value: "Ninguna" },
    ],
    classification: [
      { label: "Clase", value: "Análogo de la hormona liberadora de hormona del crecimiento (GHRH)" },
      { label: "CJC-1295 (con DAC)", value: "GRF (1-29) tetrasustituido + lisina con enlazador maleimido que se conjuga a la albúmina" },
      { label: "“Sin DAC” (Mod GRF 1-29)", value: "GRF (1-29) tetrasustituido sin enlazador; vida media de minutos" },
      { label: "Estado", value: "Experimental; sin aprobación" },
    ],
    nomenclature: {
      heading: "Con DAC y sin DAC: dos moléculas, no dos versiones",
      body: [
        "En la literatura científica, el nombre CJC-1295 se refiere a la molécula con DAC estudiada por la empresa que la desarrolló. El péptido sin el enlazador se describe como GRF (1-29) modificado o tetrasustituido.",
        "La diferencia no es menor: la unión a albúmina cambia radicalmente la farmacocinética. Los datos clínicos de CJC-1295 con DAC no son aplicables al compuesto sin DAC, y viceversa.",
      ],
      refs: ["teichman-2006"],
    },
    mechanism: {
      heading: "Mecanismo de acción",
      body: [
        "CJC-1295 activa el receptor de GHRH en la hipófisis, lo que estimula la secreción de hormona del crecimiento y, en consecuencia, la producción de IGF-1.",
        "Gracias al DAC, la molécula se conjuga con la albúmina tras su administración, lo que le permite permanecer en circulación durante días.",
      ],
      refs: ["teichman-2006"],
    },
    research: [
      {
        heading: "Estudios en humanos",
        body: [
          "Un estudio publicado en 2006 en adultos sanos reportó que una sola dosis de CJC-1295 elevó de forma dependiente de la dosis las concentraciones de GH e IGF-1 durante varios días, con una vida media estimada de aproximadamente 6 a 8 días.",
          "El desarrollo clínico posterior se interrumpió y la molécula no llegó a aprobarse. Como referencia, otro análogo de GHRH, la tesamorelina, sí está aprobado en Estados Unidos para una indicación específica en personas con VIH; no es intercambiable con CJC-1295.",
        ],
        refs: ["teichman-2006"],
      },
    ],
    evidence: {
      approved: null,
      established: null,
      clinical: "Estudios de fase 1 en adultos sanos (farmacocinética y farmacodinamia). Sin ensayos de eficacia que condujeran a aprobación.",
      preclinical: "Estudios de bioconjugación con albúmina y actividad sobre el receptor de GHRH.",
      unverified: [
        "Aumento de masa muscular o reducción de grasa en personas sanas.",
        "Mejora del sueño, la recuperación o “rejuvenecimiento”.",
        "Que “sin DAC” sea una versión más segura de la misma molécula.",
      ],
    },
    limitations: [
      "Los estudios en humanos fueron pequeños y de corta duración.",
      "No existen datos de seguridad a largo plazo.",
      "Los productos comercializados no siempre especifican cuál de las dos moléculas contienen.",
    ],
    safety: {
      heading: "Consideraciones de seguridad",
      body: [
        "La FDA incluyó CJC-1295 entre las sustancias a granel que pueden presentar riesgos significativos de seguridad en preparaciones magistrales.",
        "La Agencia Mundial Antidopaje prohíbe los análogos de GHRH, incluido CJC-1295.",
        "La elevación sostenida de GH e IGF-1 sin indicación médica puede afectar el metabolismo de la glucosa, entre otros efectos.",
      ],
      refs: ["fda-compounding-risks", "wada-list", "teichman-2006"],
    },
    mexico: {
      heading: "Situación regulatoria en México",
      body: ["No existe ningún medicamento con CJC-1295 con registro sanitario en México. No puede comercializarse ni anunciarse legalmente como medicamento."],
      refs: ["cofepris", "cofepris-registros"],
    },
    faqs: [
      { q: "¿Qué significa DAC?", a: "Drug Affinity Complex: un enlazador químico que permite a un fármaco unirse covalentemente a la albúmina de la sangre para prolongar su permanencia en el organismo." },
      { q: "¿Qué diferencia hay entre CJC-1295 con DAC y sin DAC?", a: "Son moléculas distintas. Con DAC, la vida media es de varios días; sin DAC (Mod GRF 1-29), es de minutos. Los datos de una no se aplican a la otra." },
      { q: "¿CJC-1295 está aprobado?", a: "No. Su desarrollo clínico se interrumpió y no está aprobado en ningún país." },
    ],
    references: ["teichman-2006", "fda-compounding-risks", "wada-list", "cofepris", "cofepris-registros"],
    relatedArticles: ["que-es-cjc-1295", "que-significa-dac", "que-es-la-ipamorelina"],
    relatedLinks: [
      { label: "CJC-1295 e ipamorelina", href: "/comparativas/cjc-1295-e-ipamorelina" },
      { label: "Qué significa DAC", href: "/blog/que-significa-dac" },
      { label: "Ipamorelina", href: "/peptidos/ipamorelina" },
    ],
    publishedAt: PUBLISHED,
    reviewedAt: REVIEW,
  },
];

export function getMolecule(slug: string) {
  return molecules.find((m) => m.slug === slug);
}
