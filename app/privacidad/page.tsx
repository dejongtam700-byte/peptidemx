import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata = buildMetadata({ title: "Aviso de privacidad", description: "Aviso de privacidad de PeptideMX: qué datos se recopilan, analítica opcional con consentimiento, ausencia de datos de salud y derechos ARCO.", path: "/privacidad", ogEyebrow: "Legal" });

export default function Page() {
  return (
    <ContentPage crumbs={[{ name: "Aviso de privacidad", path: "/privacidad" }]} eyebrow="Legal" title="Aviso de privacidad" intro="Base de aviso de privacidad conforme a la legislación mexicana de protección de datos personales. Debe completarse con los datos del responsable y revisarse por un asesor legal antes del lanzamiento."
      sections={[
        { heading: "Responsable", body: ["[Pendiente: nombre o razón social del responsable del tratamiento y domicilio para oír y recibir notificaciones.]"] },
        { heading: "Datos que recopilamos", body: [{ list: ["Este sitio no cuenta con formularios que almacenen datos en nuestros servidores.", "Si nos escribes por WhatsApp, el servicio es prestado por un tercero; recibiremos tu número y el contenido del mensaje para responderte.", "Analítica opcional: sólo si la aceptas, datos agregados de navegación por sección del sitio."] }] },
        { heading: "Datos que no recopilamos", body: ["No solicitamos ni tratamos datos de salud. No enviamos a plataformas de analítica o publicidad los términos de búsqueda, las moléculas o los medicamentos que consultas. Te pedimos no compartir información de salud personal en mensajes de contacto."] },
        { heading: "Analítica y cookies", body: ["Google Analytics 4 sólo se carga tras tu consentimiento explícito, con señales publicitarias desactivadas y rutas generalizadas por sección. Si se configura una herramienta de analítica sin cookies (por ejemplo, Plausible), ésta recopila métricas agregadas sin identificadores personales. Puedes cambiar tu decisión borrando los datos del sitio en tu navegador."] },
        { heading: "Derechos ARCO", body: ["Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición a través del canal de contacto. [Pendiente: procedimiento y plazos.]"] },
      ]}
    />
  );
}
