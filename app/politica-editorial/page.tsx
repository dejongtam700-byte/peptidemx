import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata = buildMetadata({ title: "Política editorial", description: "Principios editoriales de PeptideMX: independencia, verificación de fuentes, separación entre información y promoción, y criterios para publicar contenido de salud.", path: "/politica-editorial", ogEyebrow: "Confianza" });

export default function Page() {
  return (
    <ContentPage crumbs={[{ name: "Política editorial", path: "/politica-editorial" }]} eyebrow="Confianza" title="Política editorial" intro="Los principios que rigen qué publicamos, cómo lo verificamos y qué nunca haremos."
      sections={[
        { heading: "Independencia", body: ["PeptideMX no recibe financiamiento de fabricantes ni distribuidores de medicamentos o sustancias mencionadas. No publicamos contenido patrocinado sobre productos de salud."] },
        { heading: "Criterios de publicación", body: [{ list: ["Cada afirmación médica o regulatoria debe tener una fuente citada.", "Se publica sólo si el tema tiene información suficiente, original y verificada; el resto permanece como borrador no indexable.", "Cada página tiene una intención de búsqueda única: no creamos páginas por variantes ortográficas ni contenido duplicado.", "Se distinguen siempre formulaciones aprobadas, investigación clínica, evidencia preclínica y afirmaciones no verificadas."] }] },
        { heading: "Lenguaje", body: ["Escribimos en español de México, usando la terminología científica en inglés cuando es la de uso habitual. Evitamos el lenguaje promocional, las promesas de resultados y las recomendaciones de uso."] },
        { heading: "Autoría y revisión", body: ["El contenido se firma institucionalmente. La revisión médica se mostrará únicamente con el nombre y las credenciales verificables de una persona real."] },
        { heading: "Actualización", body: ["Revisamos el contenido regulatorio cuando hay cambios relevantes y, como mínimo, periódicamente. Mostramos la fecha de publicación y la de la última actualización significativa."] },
      ]}
    />
  );
}
