import type { FAQ, LinkRef } from "./types";

export interface Medication {
  slug: string;
  brand: string;
  h1: string;
  manufacturer: string;
  activeIngredient: { name: string; href: string };
  route: string;
  seo: { title: string; description: string };
  summary: string[];
  facts: { label: string; value: string }[];
  indications: { agency: string; text: string; refs: string[] }[];
  mexico: { body: string[]; refs: string[] };
  distinctions: string[];
  safetyNote: string;
  faqs: FAQ[];
  references: string[];
  related: LinkRef[];
  publishedAt: string;
  reviewedAt: string;
}

const D = "2026-11-27";

export const medications: Medication[] = [
  {
    slug: "ozempic",
    brand: "Ozempic",
    h1: "Ozempic: qué es y cuál es su principio activo",
    manufacturer: "Novo Nordisk",
    activeIngredient: { name: "Semaglutida", href: "/peptidos/semaglutida" },
    route: "Inyección subcutánea, una vez por semana",
    seo: {
      title: "Ozempic: qué es, principio activo y regulación",
      description: "Qué es Ozempic, por qué su principio activo es la semaglutida, para qué está aprobado, en qué se diferencia de Wegovy y cómo verificar un producto auténtico en México.",
    },
    summary: [
      "Ozempic es la marca comercial de una inyección semanal de semaglutida fabricada por Novo Nordisk. Está aprobada para el tratamiento de la diabetes tipo 2 en adultos, como complemento de la dieta y el ejercicio.",
      "Aunque se ha popularizado por su efecto sobre el peso corporal, Ozempic no es la marca de semaglutida aprobada para el control de peso: esa indicación corresponde a Wegovy, que utiliza dosis diferentes.",
    ],
    facts: [
      { label: "Principio activo", value: "Semaglutida" },
      { label: "Clase", value: "Agonista del receptor GLP-1" },
      { label: "Vía", value: "Subcutánea semanal" },
      { label: "Titular", value: "Novo Nordisk" },
    ],
    indications: [
      { agency: "FDA (Estados Unidos)", text: "Control glucémico en adultos con diabetes tipo 2; reducción del riesgo de eventos cardiovasculares mayores en adultos con diabetes tipo 2 y enfermedad cardiovascular establecida; y reducción del riesgo de progresión de enfermedad renal en adultos con diabetes tipo 2 y enfermedad renal crónica, según la información de prescripción vigente.", refs: ["fda-dailymed-ozempic"] },
      { agency: "EMA (Unión Europea)", text: "Tratamiento de adultos con diabetes tipo 2 insuficientemente controlada, como complemento de dieta y ejercicio.", refs: ["ema-ozempic"] },
    ],
    mexico: {
      body: [
        "Ozempic se comercializa en México como medicamento de prescripción. Las indicaciones autorizadas en el país son las que figuran en la información para prescribir aprobada por COFEPRIS, que puede diferir de la de otros países.",
        "COFEPRIS ha emitido alertas por plumas falsificadas que se ostentan como Ozempic. Compra únicamente en farmacias establecidas, con receta, y consulta el registro sanitario.",
      ],
      refs: ["cofepris-registros", "cofepris-alertas"],
    },
    distinctions: [
      "Ozempic ≠ Wegovy: mismo principio activo, distintas dosis máximas e indicaciones.",
      "Ozempic ≠ Rybelsus: Rybelsus es semaglutida oral diaria.",
      "Ozempic ≠ Mounjaro: Mounjaro contiene tirzepatida, otra molécula.",
    ],
    safetyNote: "Los efectos adversos más frecuentes son gastrointestinales. La información de prescripción incluye advertencias sobre tumores de células C tiroideas en roedores, pancreatitis, enfermedad de vesícula biliar y retinopatía diabética, entre otras.",
    faqs: [
      { q: "¿Cuál es el principio activo de Ozempic?", a: "La semaglutida, un agonista del receptor de GLP-1." },
      { q: "¿Ozempic está aprobado para bajar de peso?", a: "No como indicación principal. Ozempic está aprobado para diabetes tipo 2. La semaglutida para control crónico del peso se comercializa como Wegovy, con dosis diferentes." },
      { q: "¿Cómo identifico un Ozempic falsificado?", a: "Compra sólo con receta en farmacias establecidas, revisa el empaque, el lote y la caducidad, desconfía de precios anormalmente bajos o de ventas por redes sociales y consulta las alertas sanitarias de COFEPRIS." },
    ],
    references: ["fda-dailymed-ozempic", "ema-ozempic", "sustain6", "cofepris-registros", "cofepris-alertas"],
    related: [
      { label: "Semaglutida", href: "/peptidos/semaglutida" },
      { label: "Ozempic vs. Wegovy", href: "/comparativas/ozempic-vs-wegovy" },
      { label: "Ozempic vs. Mounjaro", href: "/comparativas/ozempic-vs-mounjaro" },
      { label: "Riesgos de los medicamentos no autorizados", href: "/blog/riesgos-medicamentos-no-autorizados" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "wegovy",
    brand: "Wegovy",
    h1: "Wegovy: semaglutida para el control crónico del peso",
    manufacturer: "Novo Nordisk",
    activeIngredient: { name: "Semaglutida", href: "/peptidos/semaglutida" },
    route: "Inyección subcutánea semanal y, en algunos mercados, tableta diaria",
    seo: {
      title: "Wegovy: qué es, semaglutida y situación en México",
      description: "Qué es Wegovy, su relación con la semaglutida y Ozempic, sus indicaciones aprobadas, la presentación oral y lo que se sabe de su autorización en México.",
    },
    summary: [
      "Wegovy es la marca de semaglutida de Novo Nordisk desarrollada para el control crónico del peso. La forma inyectable se aplica una vez por semana con una dosis de mantenimiento mayor que la de Ozempic.",
      "En diciembre de 2025 la FDA aprobó una presentación en tableta de 25 mg bajo la misma marca. En agosto de 2026, Novo Nordisk anunció la autorización de esa tableta por COFEPRIS en México.",
    ],
    facts: [
      { label: "Principio activo", value: "Semaglutida" },
      { label: "Clase", value: "Agonista del receptor GLP-1" },
      { label: "Vía", value: "Subcutánea semanal · oral diaria" },
      { label: "Titular", value: "Novo Nordisk" },
    ],
    indications: [
      { agency: "FDA (Estados Unidos)", text: "Control crónico del peso en adultos con obesidad o sobrepeso con al menos una comorbilidad relacionada con el peso (y en adolescentes a partir de 12 años con obesidad, para la forma inyectable), y reducción del riesgo de eventos cardiovasculares mayores en adultos con enfermedad cardiovascular y obesidad o sobrepeso, según la información de prescripción vigente.", refs: ["fda-dailymed-wegovy", "select", "fda-wegovy-pill-2025"] },
      { agency: "EMA (Unión Europea)", text: "Control de peso, como complemento de una dieta baja en calorías y mayor actividad física, en adultos y adolescentes que cumplen criterios de índice de masa corporal definidos en la ficha técnica.", refs: ["ema-wegovy"] },
    ],
    mexico: {
      body: [
        "Según reportes de prensa, Wegovy inyectable comenzó a comercializarse en México en 2025. En agosto de 2026 Novo Nordisk comunicó la aprobación de COFEPRIS para la tableta de 25 mg, la primera en América Latina.",
        "PeptideMX no publica números de registro sanitario no verificados. Confirma cualquier producto en el buscador de COFEPRIS y adquiérelo sólo con receta.",
      ],
      refs: ["novo-mx-wegovy-oral-2026", "expansion-wegovy-oral-2026", "cofepris-registros"],
    },
    distinctions: [
      "Wegovy y Ozempic contienen semaglutida, pero Wegovy está aprobado para control de peso con una dosis de mantenimiento mayor.",
      "Wegovy en tableta no es Rybelsus: ambos son semaglutida oral, con distintas dosis e indicaciones.",
    ],
    safetyNote: "Los efectos adversos más frecuentes son gastrointestinales. La información de prescripción incluye advertencias sobre tumores de células C tiroideas en roedores, pancreatitis, enfermedad de vesícula biliar, hipoglucemia y conducta suicida, entre otras.",
    faqs: [
      { q: "¿Wegovy y Ozempic son lo mismo?", a: "Contienen el mismo principio activo, semaglutida, pero son productos distintos: diferentes dosis, dispositivos e indicaciones aprobadas." },
      { q: "¿Wegovy está disponible en México?", a: "De acuerdo con comunicados de Novo Nordisk y reportes de prensa, sí, como medicamento de prescripción. Verifica el registro en COFEPRIS." },
      { q: "¿Existe Wegovy en pastilla?", a: "Sí. La FDA aprobó una tableta de semaglutida 25 mg bajo la marca Wegovy en diciembre de 2025, y Novo Nordisk anunció su aprobación por COFEPRIS en agosto de 2026." },
    ],
    references: ["fda-dailymed-wegovy", "ema-wegovy", "step1", "select", "fda-wegovy-pill-2025", "novo-mx-wegovy-oral-2026", "expansion-wegovy-oral-2026", "cofepris-registros"],
    related: [
      { label: "Semaglutida", href: "/peptidos/semaglutida" },
      { label: "Ozempic vs. Wegovy", href: "/comparativas/ozempic-vs-wegovy" },
      { label: "Rybelsus", href: "/medicamentos/rybelsus" },
      { label: "Zepbound", href: "/medicamentos/zepbound" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "rybelsus",
    brand: "Rybelsus",
    h1: "Rybelsus: semaglutida oral para la diabetes tipo 2",
    manufacturer: "Novo Nordisk",
    activeIngredient: { name: "Semaglutida", href: "/peptidos/semaglutida" },
    route: "Tableta oral, una vez al día",
    seo: {
      title: "Rybelsus: semaglutida oral, qué es y diferencias",
      description: "Qué es Rybelsus, cómo funciona la semaglutida oral, en qué se diferencia de Ozempic y de Wegovy en tableta, y qué considerar sobre su regulación en México.",
    },
    summary: [
      "Rybelsus fue el primer agonista del receptor GLP-1 en tableta. Contiene semaglutida formulada con un potenciador de absorción (SNAC) que permite que una fracción del péptido se absorba en el estómago.",
      "Está aprobado para el control glucémico en adultos con diabetes tipo 2. Se toma una vez al día en ayunas, con poca agua, esperando antes de comer, beber o tomar otros medicamentos.",
    ],
    facts: [
      { label: "Principio activo", value: "Semaglutida" },
      { label: "Clase", value: "Agonista del receptor GLP-1" },
      { label: "Vía", value: "Oral diaria" },
      { label: "Titular", value: "Novo Nordisk" },
    ],
    indications: [
      { agency: "FDA (Estados Unidos)", text: "Control glucémico en adultos con diabetes tipo 2, como complemento de la dieta y el ejercicio, según la información de prescripción vigente.", refs: ["fda-dailymed-rybelsus", "pioneer6"] },
      { agency: "EMA (Unión Europea)", text: "Tratamiento de adultos con diabetes tipo 2 insuficientemente controlada.", refs: ["ema-rybelsus"] },
    ],
    mexico: {
      body: ["Rybelsus se comercializa en México como medicamento de prescripción. Consulta las indicaciones autorizadas en la información para prescribir aprobada y verifica el registro en COFEPRIS."],
      refs: ["cofepris-registros"],
    },
    distinctions: [
      "Rybelsus es semaglutida oral para diabetes tipo 2; la tableta de Wegovy es semaglutida oral para control de peso, con otra dosis.",
      "La biodisponibilidad oral de la semaglutida es baja; por eso las dosis orales en miligramos son mucho mayores que las inyectables y no son intercambiables.",
    ],
    safetyNote: "Comparte las advertencias de la clase GLP-1 descritas en su información de prescripción. Las condiciones de toma influyen en su absorción.",
    faqs: [
      { q: "¿Rybelsus es lo mismo que Ozempic en pastilla?", a: "Ambos contienen semaglutida y están aprobados para diabetes tipo 2, pero Rybelsus es una formulación oral diaria con dosis y absorción diferentes; no son equivalentes miligramo a miligramo." },
      { q: "¿Por qué Rybelsus se toma en ayunas?", a: "Porque la comida, las bebidas y otros medicamentos reducen notablemente la absorción de la semaglutida oral." },
    ],
    references: ["fda-dailymed-rybelsus", "ema-rybelsus", "pioneer6", "cofepris-registros"],
    related: [
      { label: "Semaglutida", href: "/peptidos/semaglutida" },
      { label: "Ozempic", href: "/medicamentos/ozempic" },
      { label: "Wegovy", href: "/medicamentos/wegovy" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "mounjaro",
    brand: "Mounjaro",
    h1: "Mounjaro y tirzepatida: qué es y cómo se clasifica",
    manufacturer: "Eli Lilly and Company",
    activeIngredient: { name: "Tirzepatida", href: "/peptidos/tirzepatida" },
    route: "Inyección subcutánea, una vez por semana",
    seo: {
      title: "Mounjaro y tirzepatida: diferencias e información",
      description: "Qué es Mounjaro, por qué su principio activo es la tirzepatida, cómo se clasifica como agonista dual GIP/GLP-1, sus indicaciones y su situación en México.",
    },
    summary: [
      "Mounjaro es la marca de tirzepatida de Eli Lilly and Company. Es un agonista dual de los receptores de GIP y GLP-1 que se administra por vía subcutánea una vez por semana.",
      "En Estados Unidos, Mounjaro está aprobado para diabetes tipo 2 y la tirzepatida para control de peso se comercializa como Zepbound. En otros mercados, como la Unión Europea, Mounjaro incluye también la indicación de control de peso.",
    ],
    facts: [
      { label: "Principio activo", value: "Tirzepatida" },
      { label: "Clase", value: "Agonista dual GIP / GLP-1" },
      { label: "Vía", value: "Subcutánea semanal" },
      { label: "Titular", value: "Eli Lilly and Company" },
    ],
    indications: [
      { agency: "FDA (Estados Unidos)", text: "Control glucémico en adultos con diabetes tipo 2, como complemento de dieta y ejercicio.", refs: ["fda-dailymed-mounjaro", "surpass2"] },
      { agency: "EMA (Unión Europea)", text: "Diabetes tipo 2 insuficientemente controlada y control de peso en adultos que cumplen criterios de índice de masa corporal definidos en la ficha técnica.", refs: ["ema-mounjaro"] },
    ],
    mexico: {
      body: [
        "Mounjaro se comercializa en México como medicamento de prescripción. En febrero de 2026, Eli Lilly declaró ser el único titular del registro sanitario de tirzepatida en el país y no suministrar el principio activo a terceros.",
        "COFEPRIS ha alertado sobre la venta ilegal de productos que se ostentan como tirzepatida. Las indicaciones autorizadas en México deben consultarse en la información para prescribir aprobada por COFEPRIS.",
      ],
      refs: ["lilly-mx-tirzepatida-2026", "cofepris-alertas", "cofepris-registros"],
    },
    distinctions: [
      "Mounjaro ≠ Ozempic: tirzepatida (GIP + GLP-1) frente a semaglutida (GLP-1).",
      "Mounjaro y Zepbound: mismo principio activo, distintas marcas e indicaciones en Estados Unidos.",
    ],
    safetyNote: "Los efectos adversos más frecuentes son gastrointestinales. La información de prescripción incluye advertencias de la clase y una nota sobre la menor eficacia de anticonceptivos orales durante el inicio y el escalamiento de dosis.",
    faqs: [
      { q: "¿Cuál es el principio activo de Mounjaro?", a: "La tirzepatida, un agonista dual de los receptores de GIP y GLP-1." },
      { q: "¿Mounjaro es un GLP-1?", a: "Es un agonista del receptor de GLP-1 y, además, del receptor de GIP. Por eso se clasifica como agonista dual, a diferencia de la semaglutida." },
      { q: "¿Existe Mounjaro genérico en México?", a: "Según las fuentes revisadas, no. Eli Lilly declara ser el único titular del registro de tirzepatida en México." },
    ],
    references: ["fda-dailymed-mounjaro", "ema-mounjaro", "surpass2", "surmount1", "lilly-mx-tirzepatida-2026", "cofepris-alertas", "cofepris-registros"],
    related: [
      { label: "Tirzepatida", href: "/peptidos/tirzepatida" },
      { label: "Ozempic vs. Mounjaro", href: "/comparativas/ozempic-vs-mounjaro" },
      { label: "Zepbound", href: "/medicamentos/zepbound" },
      { label: "Qué son los agonistas duales", href: "/blog/que-son-los-agonistas-duales" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
  {
    slug: "zepbound",
    brand: "Zepbound",
    h1: "Zepbound: tirzepatida para control de peso en Estados Unidos",
    manufacturer: "Eli Lilly and Company",
    activeIngredient: { name: "Tirzepatida", href: "/peptidos/tirzepatida" },
    route: "Inyección subcutánea, una vez por semana",
    seo: {
      title: "Zepbound: qué es y diferencias con Mounjaro",
      description: "Qué es Zepbound, por qué contiene el mismo principio activo que Mounjaro, cuáles son sus indicaciones aprobadas por la FDA y qué se sabe de su disponibilidad en México.",
    },
    summary: [
      "Zepbound es la marca de tirzepatida de Eli Lilly and Company aprobada por la FDA en noviembre de 2023 para el control crónico del peso y, en diciembre de 2024, para la apnea obstructiva del sueño moderada a grave en adultos con obesidad.",
      "Contiene el mismo principio activo que Mounjaro. La diferencia entre ambas marcas es regulatoria y comercial: indicaciones y mercados distintos.",
    ],
    facts: [
      { label: "Principio activo", value: "Tirzepatida" },
      { label: "Clase", value: "Agonista dual GIP / GLP-1" },
      { label: "Vía", value: "Subcutánea semanal" },
      { label: "Titular", value: "Eli Lilly and Company" },
    ],
    indications: [
      { agency: "FDA (Estados Unidos)", text: "Control crónico del peso en adultos con obesidad o sobrepeso con al menos una comorbilidad relacionada con el peso, y apnea obstructiva del sueño moderada a grave en adultos con obesidad, según la información de prescripción vigente.", refs: ["fda-dailymed-zepbound", "surmount1"] },
    ],
    mexico: {
      body: [
        "En las fuentes revisadas no identificamos un registro sanitario de la marca Zepbound en México. La tirzepatida se comercializa en el país bajo la marca Mounjaro.",
        "Un producto con la marca Zepbound adquirido fuera de los canales autorizados no tiene garantía de autenticidad ni de cadena de frío. Consulta COFEPRIS ante cualquier duda.",
      ],
      refs: ["cofepris-registros", "lilly-mx-tirzepatida-2026"],
    },
    distinctions: ["Zepbound y Mounjaro: mismo principio activo, distintas marcas e indicaciones aprobadas en Estados Unidos.", "Zepbound ≠ Wegovy: tirzepatida frente a semaglutida."],
    safetyNote: "Comparte las advertencias de la tirzepatida descritas en su información de prescripción.",
    faqs: [
      { q: "¿Zepbound y Mounjaro son lo mismo?", a: "Tienen el mismo principio activo, tirzepatida. En Estados Unidos, Mounjaro está aprobado para diabetes tipo 2 y Zepbound para control de peso y apnea obstructiva del sueño." },
      { q: "¿Zepbound se vende en México?", a: "En las fuentes revisadas no identificamos un registro de Zepbound en México; la tirzepatida se comercializa como Mounjaro. Verifica en COFEPRIS." },
    ],
    references: ["fda-dailymed-zepbound", "surmount1", "surmount5", "cofepris-registros", "lilly-mx-tirzepatida-2026"],
    related: [
      { label: "Tirzepatida", href: "/peptidos/tirzepatida" },
      { label: "Mounjaro", href: "/medicamentos/mounjaro" },
      { label: "Semaglutida vs. tirzepatida", href: "/comparativas/semaglutida-vs-tirzepatida" },
    ],
    publishedAt: D,
    reviewedAt: D,
  },
];

export const getMedication = (slug: string) => medications.find((m) => m.slug === slug);
