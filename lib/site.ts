/**
 * Configuración central del sitio. Todo texto de marca, contacto y navegación vive aquí.
 */
export const siteConfig = {
  name: "PeptideMX",
  legalName: "PeptideMX",
  tagline: "Ciencia molecular. Una nueva perspectiva.",
  description:
    "Conoce la ciencia de los péptidos, GLP-1, semaglutida, tirzepatida y retatrutida. Información científica y regulación sanitaria en México.",
  locale: "es-MX",
  ogLocale: "es_MX",
  country: "MX",
  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "524141238278",
    display: "+52 414 123 8278",
    defaultMessage: "Hola, me gustaría recibir información general sobre PeptideMX.",
  },
  /** Funcionalidad comercial: deshabilitada por diseño. Ver docs/COMMERCE-POLICY.md */
  commerceEnabled: false as const,
  editorialTeam: {
    name: "Equipo editorial PeptideMX",
    url: "/nosotros",
  },
  /** Fecha de la última revisión editorial global del estado regulatorio. */
  regulatoryReviewDate: "2026-11-27",
} as const;

export function whatsappUrl(message: string = siteConfig.whatsapp.defaultMessage) {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & { mega?: { heading: string; links: NavLink[]; feature?: NavLink } };

export const mainNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  {
    label: "GLP-1",
    href: "/glp-1",
    mega: {
      heading: "Incretinas y metabolismo",
      links: [
        { label: "¿Qué es GLP-1?", href: "/glp-1", description: "La hormona, su receptor y por qué importa." },
        { label: "Semaglutida", href: "/peptidos/semaglutida", description: "Agonista del receptor GLP-1." },
        { label: "Tirzepatida", href: "/peptidos/tirzepatida", description: "Agonista dual GIP / GLP-1." },
        { label: "Retatrutida", href: "/peptidos/retatrutida", description: "Agonista triple en fase 3." },
        { label: "Medicamentos y principios activos", href: "/medicamentos", description: "Ozempic, Wegovy, Rybelsus, Mounjaro, Zepbound." },
        { label: "Seguridad y regulación", href: "/seguridad", description: "Riesgos, falsificaciones y COFEPRIS." },
      ],
      feature: { label: "GLP-1, GIP y glucagón", href: "/comparativas/glp-1-gip-glucagon", description: "Tres receptores, tres generaciones de investigación." },
    },
  },
  {
    label: "Péptidos",
    href: "/peptidos",
    mega: {
      heading: "Perfiles moleculares",
      links: [
        { label: "BPC-157", href: "/peptidos/bpc-157", description: "Pentadecapéptido. Evidencia preclínica." },
        { label: "TB-500", href: "/peptidos/tb-500", description: "Fragmento relacionado con timosina β4." },
        { label: "GHK-Cu", href: "/peptidos/ghk-cu", description: "Tripéptido de cobre en dermocosmética." },
        { label: "Ipamorelina", href: "/peptidos/ipamorelina", description: "Secretagogo selectivo de GH." },
        { label: "CJC-1295", href: "/peptidos/cjc-1295", description: "Análogo de GHRH, con y sin DAC." },
      ],
      feature: { label: "Catálogo completo", href: "/peptidos", description: "Ocho moléculas, filtrables por categoría." },
    },
  },
  { label: "Comparativas", href: "/comparativas" },
  { label: "Investigación", href: "/investigacion" },
  { label: "Blog", href: "/blog" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Explorar",
    links: [
      { label: "GLP-1", href: "/glp-1" },
      { label: "Catálogo de péptidos", href: "/peptidos" },
      { label: "Medicamentos", href: "/medicamentos" },
      { label: "Comparativas", href: "/comparativas" },
      { label: "Investigación", href: "/investigacion" },
      { label: "Glosario", href: "/glosario" },
    ],
  },
  {
    heading: "Seguridad",
    links: [
      { label: "Seguridad", href: "/seguridad" },
      { label: "Regulación en México", href: "/regulacion-mexico" },
      { label: "¿Qué es COFEPRIS?", href: "/blog/que-es-cofepris" },
      { label: "Verificar un registro sanitario", href: "/blog/como-verificar-registro-sanitario" },
    ],
  },
  {
    heading: "Confianza",
    links: [
      { label: "Política editorial", href: "/politica-editorial" },
      { label: "Metodología científica", href: "/metodologia" },
      { label: "Fuentes y referencias", href: "/fuentes" },
      { label: "Política de correcciones", href: "/correcciones" },
      { label: "Transparencia", href: "/transparencia" },
    ],
  },
  {
    heading: "PeptideMX",
    links: [
      { label: "Nosotros", href: "/nosotros" },
      { label: "Blog", href: "/blog" },
      { label: "Contacto", href: "/contacto" },
      { label: "Aviso legal", href: "/aviso-legal" },
      { label: "Privacidad", href: "/privacidad" },
    ],
  },
];
