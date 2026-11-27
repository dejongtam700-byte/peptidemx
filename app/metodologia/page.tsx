import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata = buildMetadata({ title: "Metodología científica", description: "Cómo PeptideMX evalúa la evidencia científica: jerarquía de fuentes, niveles de evidencia, tratamiento de resultados preliminares y criterios regulatorios.", path: "/metodologia", ogEyebrow: "Confianza" });

export default function Page() {
  return (
    <ContentPage crumbs={[{ name: "Metodología científica", path: "/metodologia" }]} eyebrow="Confianza" title="Metodología científica" intro="Cómo clasificamos la evidencia y por qué cada molécula muestra un nivel distinto."
      sections={[
        { heading: "Jerarquía de fuentes", body: [{ list: ["Estado legal en México: COFEPRIS, Secretaría de Salud, Diario Oficial de la Federación.", "Indicaciones aprobadas en otros países: fichas técnicas de la FDA y la EMA.", "Eficacia y seguridad: ensayos clínicos publicados en revistas revisadas por pares y registros públicos de ensayos.", "Mecanismos: revisiones científicas y estudios de descubrimiento.", "Fuentes secundarias (prensa, comunicados): sólo para hechos recientes no disponibles aún en fuentes primarias, identificadas como tales."] }] },
        { heading: "Niveles de evidencia", body: [{ list: ["Principio activo con medicamentos aprobados.", "Experimental · ensayos de fase 3.", "Experimental · datos clínicos limitados.", "Experimental · evidencia mayormente preclínica.", "Ingrediente cosmético · uso médico no aprobado."] }, "El nivel asignado refleja la evidencia más sólida disponible, no la eficacia de la molécula."] },
        { heading: "Resultados preliminares", body: ["Los resultados “topline” comunicados por patrocinadores se presentan como tales, con la advertencia de que no equivalen a una publicación revisada por pares ni a una aprobación."] },
        { heading: "Lo que no podemos verificar", body: ["Cuando no es posible verificar un dato —por ejemplo, un número de registro sanitario o una fecha exacta de autorización—, lo decimos explícitamente y no lo publicamos como cierto."] },
        { heading: "Enlaces a la literatura", body: ["Para los artículos científicos enlazamos a una búsqueda exacta del título en PubMed, de modo que cualquier lector pueda localizar y verificar la fuente original."] },
      ]}
      references={["pubmed-home", "ctgov-about", "cofepris"]}
    />
  );
}
