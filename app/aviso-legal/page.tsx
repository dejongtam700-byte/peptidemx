import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata = buildMetadata({ title: "Aviso legal", description: "Condiciones de uso del sitio PeptideMX: naturaleza informativa del contenido, marcas de terceros, responsabilidad y enlaces externos.", path: "/aviso-legal", ogEyebrow: "Legal" });

export default function Page() {
  return (
    <ContentPage crumbs={[{ name: "Aviso legal", path: "/aviso-legal" }]} eyebrow="Legal" title="Aviso legal" intro="Condiciones generales de uso de este sitio web. Este texto es una base y debe ser revisado por un asesor legal antes del lanzamiento."
      sections={[
        { heading: "Naturaleza del contenido", body: ["El contenido de PeptideMX es exclusivamente informativo y educativo. No constituye consejo médico, diagnóstico, tratamiento ni recomendación de uso, compra o administración de ningún producto. Consulta siempre a un profesional de la salud."] },
        { heading: "Marcas de terceros", body: ["Ozempic, Wegovy y Rybelsus son marcas de Novo Nordisk A/S. Mounjaro y Zepbound son marcas de Eli Lilly and Company. Se mencionan con fines informativos y de identificación, sin implicar afiliación, patrocinio ni respaldo."] },
        { heading: "Ausencia de actividad comercial", body: ["Este sitio no ofrece ni intermedia la venta de medicamentos, sustancias o servicios de salud. El canal de WhatsApp atiende exclusivamente consultas generales sobre el sitio."] },
        { heading: "Enlaces externos", body: ["Los enlaces a sitios de terceros se ofrecen como referencia. PeptideMX no controla su contenido ni su disponibilidad."] },
        { heading: "Responsabilidad", body: ["Procuramos que la información sea precisa y esté actualizada, pero puede contener errores u omisiones. Puedes reportarlos según nuestra política de correcciones.", { links: [{ label: "Política de correcciones", href: "/correcciones" }] }] },
      ]}
    />
  );
}
