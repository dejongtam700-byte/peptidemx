import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata = buildMetadata({
  title: "Seguridad de medicamentos GLP-1 y péptidos",
  description: "Seguridad de medicamentos GLP-1, riesgos de productos falsificados y no autorizados, diferencias entre medicamentos y sustancias experimentales, y farmacovigilancia en México.",
  path: "/seguridad",
  ogEyebrow: "Seguridad",
});

export default function SeguridadPage() {
  return (
    <ContentPage
      crumbs={[{ name: "Seguridad", path: "/seguridad" }]}
      eyebrow="Seguridad de medicamentos"
      title="Seguridad: lo que conviene saber antes de creer una promesa."
      intro="Información general sobre los riesgos conocidos de los medicamentos GLP-1, los productos falsificados y las sustancias experimentales. No sustituye la orientación de un profesional de la salud."
      sections={[
        { heading: "Medicamentos aprobados: riesgos conocidos", body: ["Los medicamentos aprobados tienen un perfil de seguridad caracterizado en ensayos y en farmacovigilancia, descrito en su información para prescribir. Que un medicamento esté aprobado no significa que carezca de riesgos: significa que sus beneficios se consideraron superiores a sus riesgos para una indicación concreta.", "En los agonistas del receptor de GLP-1, los efectos adversos más frecuentes son gastrointestinales. Las fichas técnicas incluyen además advertencias sobre pancreatitis, enfermedad de vesícula biliar, hipoglucemia en combinación con otros fármacos y, en Estados Unidos, tumores de células C tiroideas observados en roedores.", { links: [{ label: "Semaglutida", href: "/peptidos/semaglutida" }, { label: "Tirzepatida", href: "/peptidos/tirzepatida" }] }], refs: ["fda-dailymed-ozempic", "fda-dailymed-mounjaro"] },
        { heading: "Diferencias entre medicamentos y sustancias experimentales", body: [{ list: ["Medicamento autorizado: registro sanitario, fabricación controlada, información para prescribir, farmacovigilancia.", "Medicamento en investigación: sólo dentro de ensayos clínicos autorizados, con consentimiento informado y supervisión.", "Sustancia sin evaluación clínica: sin datos de seguridad en humanos; venderla como medicamento no está autorizado."] }, { links: [{ label: "Retatrutida", href: "/peptidos/retatrutida" }, { label: "BPC-157", href: "/peptidos/bpc-157" }] }] },
        { heading: "Medicamentos falsificados", body: ["COFEPRIS ha emitido alertas sobre productos falsificados que se ostentan como medicamentos GLP-1 y sobre la venta ilegal de supuestos principios activos sin registro. Estos productos pueden no contener el principio activo, contener una dosis distinta o sustancias no declaradas.", { links: [{ label: "Riesgos de los medicamentos no autorizados", href: "/blog/riesgos-medicamentos-no-autorizados" }, { label: "Cómo verificar un registro sanitario", href: "/blog/como-verificar-registro-sanitario" }] }], refs: ["cofepris-alertas", "lilly-mx-tirzepatida-2026", "fda-glp1-unapproved"] },
        { heading: "Sustancias “para investigación”", body: ["La FDA incluyó varias sustancias populares en internet —entre ellas BPC-157, ipamorelina, CJC-1295 y fragmentos de timosina β4— entre las que pueden presentar riesgos significativos de seguridad en preparaciones magistrales. La etiqueta “sólo para investigación” no hace segura ni legal su venta para uso humano."], refs: ["fda-compounding-risks"] },
        { heading: "Farmacovigilancia en México", body: ["La farmacovigilancia detecta y evalúa reacciones adversas una vez que los medicamentos están en el mercado. En México se rige por la NOM-220-SSA1-2016. Si sospechas de una reacción adversa, busca atención médica y notifícala a COFEPRIS a través de los canales disponibles en su portal."], refs: ["nom-220", "cofepris"] },
        { heading: "Señales de alerta", body: [{ list: ["Venta sin receta de medicamentos de prescripción.", "Ofertas por redes sociales o mensajería.", "Viales sin marca, polvos para reconstituir o etiquetas “research use only”.", "Precios muy inferiores a los habituales.", "Promesas de resultados garantizados o ausencia de efectos secundarios."] }] },
      ]}
      references={["fda-dailymed-ozempic", "fda-dailymed-mounjaro", "cofepris-alertas", "lilly-mx-tirzepatida-2026", "fda-glp1-unapproved", "fda-compounding-risks", "nom-220", "cofepris"]}
    />
  );
}
