import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";

export const metadata = buildMetadata({ title: "Política de correcciones", description: "Cómo reportar un error en PeptideMX y cómo corregimos y registramos los cambios en contenidos científicos y regulatorios.", path: "/correcciones", ogEyebrow: "Confianza" });

export default function Page() {
  return (
    <ContentPage crumbs={[{ name: "Política de correcciones", path: "/correcciones" }]} eyebrow="Confianza" title="Política de correcciones" intro="Los errores ocurren. Lo importante es corregirlos con rapidez y transparencia."
      sections={[
        { heading: "Cómo reportar un error", body: ["Escríbenos por WhatsApp desde la página de contacto indicando la URL, el texto concreto y, si es posible, la fuente que respalda la corrección."] },
        { heading: "Qué hacemos", body: [{ list: ["Verificamos el reporte contra fuentes primarias.", "Si el error es sustancial (un dato médico o regulatorio), lo corregimos y actualizamos la fecha de última actualización.", "Las correcciones sustanciales se señalan al final del contenido afectado.", "Los errores menores (ortografía, formato) se corrigen sin nota."] }] },
        { heading: "Registro de correcciones", body: ["Sin correcciones sustanciales registradas a la fecha de esta página."] },
      ]}
    />
  );
}
