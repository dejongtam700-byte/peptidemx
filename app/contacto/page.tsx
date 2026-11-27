import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/interactive/ContactForm";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({ title: "Contacto", description: "Contacta a PeptideMX por WhatsApp (+52 414 123 8278) para información general sobre el sitio, correcciones o colaboraciones. No atendemos consultas médicas ni ventas.", path: "/contacto", ogEyebrow: "Contacto" });

export default function ContactoPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contacto", path: "/contacto" }]} eyebrow="Contacto" title="Hablemos de ciencia, no de ventas." intro={<p>Para preguntas generales sobre el sitio, reportes de errores o propuestas de colaboración editorial.</p>} />
      <section className="pb-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8">
            <div className="rounded-3xl border border-line bg-deep/50 p-8">
              <p className="eyebrow text-muted">WhatsApp</p>
              <p className="mt-3 font-mono text-3xl tracking-tight"><a href={`tel:+${siteConfig.whatsapp.number}`} className="hover:text-teal">{siteConfig.whatsapp.display}</a></p>
              <div className="mt-6"><WhatsAppCta label="Contáctanos" location="contact-page" /></div>
            </div>
            <div className="rounded-3xl border border-line p-8">
              <h2 className="text-xl font-semibold">Qué podemos atender</h2>
              <ul className="mt-4 space-y-2 text-muted">
                <li>✓ Información general sobre PeptideMX</li>
                <li>✓ Dudas sobre nuestros contenidos y fuentes</li>
                <li>✓ Reportes de errores y correcciones</li>
                <li>✓ Colaboraciones editoriales o académicas</li>
              </ul>
              <h2 className="mt-8 text-xl font-semibold">Qué no atendemos</h2>
              <ul className="mt-4 space-y-2 text-muted">
                <li>✕ Consultas médicas, diagnósticos o dosis</li>
                <li>✕ Venta, pedidos, precios o reservas de productos</li>
                <li>✕ Recomendaciones de proveedores</li>
              </ul>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-deep p-8 md:p-10">
            <h2 className="text-2xl font-semibold tracking-tight">Escribe tu mensaje</h2>
            <p className="mt-2 text-sm text-muted">Prepara un mensaje y continúa en WhatsApp.</p>
            <div className="mt-8"><ContactForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
