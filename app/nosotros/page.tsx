import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata = buildMetadata({
  title: "Nosotros: quiénes somos y cómo trabajamos",
  description: "PeptideMX es una plataforma independiente de información científica sobre péptidos y GLP-1 para México. Conoce nuestra misión, nuestro equipo editorial y nuestros límites.",
  path: "/nosotros",
  ogEyebrow: "Nosotros",
});

export default function NosotrosPage() {
  return (
    <ContentPage
      crumbs={[{ name: "Nosotros", path: "/nosotros" }]}
      eyebrow="Nosotros"
      title="Una plataforma independiente de información científica."
      intro="PeptideMX nace para ofrecer, en español de México, información clara y verificable sobre péptidos, GLP-1 e investigación molecular, en un entorno digital saturado de promesas sin evidencia."
      sections={[
        { heading: "Misión", body: ["Explicar la ciencia de los péptidos y de la investigación metabólica con rigor, distinguiendo siempre lo aprobado de lo experimental, y priorizando el marco regulatorio mexicano."] },
        { heading: "Equipo editorial", body: ["Los contenidos se firman como “Equipo editorial PeptideMX”. No atribuimos textos a médicos, investigadores o revisores que no existan ni presentamos credenciales que no podamos acreditar.", "Cuando un contenido cuente con revisión médica, se mostrará el nombre real del revisor, su cédula profesional verificable y la fecha de revisión. Mientras tanto, cada artículo indica que la revisión médica está pendiente de asignar."] },
        { heading: "Lo que no hacemos", body: [{ list: ["No vendemos, distribuimos ni promocionamos medicamentos o sustancias.", "No ofrecemos consultas médicas, diagnósticos ni dosis.", "No tenemos afiliaciones con laboratorios farmacéuticos.", "No publicamos testimonios, calificaciones ni certificaciones."] }] },
        { heading: "Cómo trabajamos", body: [{ links: [{ label: "Política editorial", href: "/politica-editorial" }, { label: "Metodología científica", href: "/metodologia" }, { label: "Fuentes y referencias", href: "/fuentes" }, { label: "Transparencia", href: "/transparencia" }, { label: "Correcciones", href: "/correcciones" }] }] },
      ]}
    />
  );
}
