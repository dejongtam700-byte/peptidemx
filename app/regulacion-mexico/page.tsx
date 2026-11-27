import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";
import { siteConfig } from "@/lib/site";
import { formatDate } from "@/components/ui/DateMeta";

export const metadata = buildMetadata({
  title: "Regulación de péptidos y GLP-1 en México: COFEPRIS",
  description: "Cómo se regulan los medicamentos y péptidos en México: COFEPRIS, registro sanitario, publicidad de medicamentos, ensayos clínicos y estado regulatorio de cada molécula del catálogo.",
  path: "/regulacion-mexico",
  ogEyebrow: "Regulación en México",
});

const rows = [
  ["Semaglutida", "Medicamentos de prescripción comercializados (Ozempic, Rybelsus, Wegovy)."],
  ["Tirzepatida", "Medicamento de prescripción comercializado (Mounjaro). El titular declara ser el único con registro."],
  ["Retatrutida", "Sin registro sanitario. Sólo en ensayos clínicos autorizados."],
  ["BPC-157", "Sin registro sanitario."],
  ["TB-500 / timosina β4", "Sin registro sanitario."],
  ["GHK-Cu", "Ingrediente cosmético; sin registro como medicamento."],
  ["Ipamorelina", "Sin registro sanitario."],
  ["CJC-1295", "Sin registro sanitario."],
];

export default function RegulacionPage() {
  return (
    <ContentPage
      crumbs={[{ name: "Regulación en México", path: "/regulacion-mexico" }]}
      eyebrow="Regulación sanitaria · México"
      title="Regulación en México: lo que exige la ley antes de que un medicamento llegue a ti."
      intro="Un resumen del marco regulatorio mexicano aplicable a medicamentos y péptidos, con prioridad a las fuentes oficiales. No constituye asesoría legal."
      sections={[
        { heading: "COFEPRIS y la Secretaría de Salud", body: ["La Comisión Federal para la Protección contra Riesgos Sanitarios es el órgano desconcentrado de la Secretaría de Salud responsable de la regulación, control y fomento sanitario de medicamentos, dispositivos médicos, alimentos, cosméticos y publicidad sanitaria, entre otros.", { links: [{ label: "¿Qué es COFEPRIS?", href: "/blog/que-es-cofepris" }] }], refs: ["cofepris", "ssa"] },
        { heading: "Registro sanitario", body: ["La Ley General de Salud exige registro sanitario para fabricar, importar y comercializar medicamentos. El registro corresponde a un producto concreto, no a un principio activo en abstracto.", { links: [{ label: "Cómo verificar un registro sanitario", href: "/blog/como-verificar-registro-sanitario" }] }], refs: ["lgs", "cofepris-registros"] },
        { heading: "FDA, EMA y COFEPRIS no son intercambiables", body: ["Una aprobación de la FDA o de la EMA no autoriza la venta en México. Las indicaciones, presentaciones y fechas de autorización pueden diferir entre países. En PeptideMX priorizamos las fuentes mexicanas para cualquier afirmación sobre el estado legal en el país."] },
        { heading: "Publicidad de medicamentos", body: ["La publicidad de medicamentos está regulada por la Ley General de Salud y su Reglamento en Materia de Publicidad. Los medicamentos de prescripción no pueden anunciarse al público general como si fueran productos de consumo. Por eso PeptideMX no promociona marcas, precios ni puntos de venta."], refs: ["rlgs-publicidad"] },
        { heading: "Ensayos clínicos", body: ["Los ensayos clínicos que se realizan en México requieren autorización de COFEPRIS y de comités de ética. La participación en un ensayo es la única vía legítima de acceso a un medicamento en investigación."] },
        { heading: "Farmacovigilancia", body: ["La NOM-220-SSA1-2016 establece la instalación y operación de la farmacovigilancia en el país."], refs: ["nom-220"] },
        { heading: "Estado regulatorio del catálogo en México", body: [{ list: rows.map(([a, b]) => `${a}: ${b}`) }, `Revisión editorial: ${formatDate(siteConfig.regulatoryReviewDate)}. PeptideMX no publica números de registro sanitario que no haya verificado directamente; confirma siempre en el buscador oficial de COFEPRIS.`], refs: ["cofepris-registros", "lilly-mx-tirzepatida-2026", "novo-mx-wegovy-oral-2026"] },
      ]}
      references={["cofepris", "ssa", "lgs", "cofepris-registros", "cofepris-alertas", "rlgs-publicidad", "nom-220", "lilly-mx-tirzepatida-2026", "novo-mx-wegovy-oral-2026"]}
    />
  );
}
