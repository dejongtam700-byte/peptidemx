import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata = buildMetadata({ title: "Transparencia", description: "Qué es y qué no es PeptideMX: financiamiento, ausencia de venta, uso de inteligencia artificial en la redacción, revisión médica y limitaciones conocidas.", path: "/transparencia", ogEyebrow: "Confianza" });

export default function Page() {
  return (
    <ContentPage crumbs={[{ name: "Transparencia", path: "/transparencia" }]} eyebrow="Confianza" title="Transparencia" intro="Lo que debes saber sobre cómo se produce y se financia este sitio."
      sections={[
        { heading: "Sin venta ni afiliación", body: ["PeptideMX no vende, distribuye ni intermedia la venta de medicamentos o sustancias. No hay carrito, pagos, reservas ni pedidos. No existe afiliación con Novo Nordisk, Eli Lilly and Company ni ningún otro laboratorio. Cualquier funcionalidad comercial futura permanecería deshabilitada hasta verificar registros, permisos de distribución y requisitos de publicidad aplicables."] },
        { heading: "Herramientas de redacción", body: ["Parte del contenido se redactó con apoyo de herramientas de inteligencia artificial y se contrastó con las fuentes citadas. El equipo editorial es responsable del contenido publicado."] },
        { heading: "Revisión médica", body: ["A la fecha, los contenidos no cuentan con revisión de un profesional de la salud asignado. Lo indicamos en cada artículo. Cuando se incorpore un revisor, se mostrará su nombre, cédula profesional verificable y la fecha de revisión."] },
        { heading: "Limitaciones conocidas", body: [{ list: ["No verificamos de forma independiente números de registro sanitario; remitimos al buscador oficial.", "Algunos datos recientes (por ejemplo, resultados de fase 3 o lanzamientos en México) provienen de comunicados o prensa y están identificados como fuentes secundarias.", "La información puede cambiar después de la fecha de revisión indicada."] }] },
        { heading: "Analítica y privacidad", body: ["La analítica es opcional y no envía términos de búsqueda ni las moléculas que consultas. Consulta el aviso de privacidad.", { links: [{ label: "Aviso de privacidad", href: "/privacidad" }] }] },
      ]}
    />
  );
}
