import Link from "next/link";
import { molecules, categories } from "@/content/molecules";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { MoleculeCatalog } from "@/components/interactive/MoleculeCatalog";
import { EvidenceMap } from "@/components/interactive/EvidenceMap";
import { FAQList } from "@/components/ui/FAQ";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Disclaimer } from "@/components/ui/Disclaimer";

export const metadata = buildMetadata({
  title: "Péptidos: catálogo científico y niveles de evidencia",
  description: "Catálogo educativo de péptidos en México: semaglutida, tirzepatida, retatrutida, BPC-157, TB-500, GHK-Cu, ipamorelina y CJC-1295, con su nivel de evidencia y estado regulatorio.",
  path: "/peptidos",
  ogEyebrow: "Catálogo molecular",
});

const faqs = [
  { q: "¿Qué son los péptidos?", a: "Cadenas cortas de aminoácidos unidos por enlaces peptídicos. Muchas hormonas del cuerpo son péptidos, y algunos medicamentos son péptidos sintéticos o análogos modificados." },
  { q: "¿Por qué el catálogo no tiene precios ni botón de compra?", a: "Porque PeptideMX es un sitio exclusivamente educativo. Varias de estas sustancias no son medicamentos autorizados, y los medicamentos que sí lo son requieren receta médica." },
  { q: "¿Cómo se define el nivel de evidencia?", a: "Usamos la evidencia más sólida disponible para cada molécula: aprobación regulatoria, ensayos de fase 3, estudios clínicos tempranos o estudios preclínicos (animales y células). Lo explicamos en nuestra metodología." },
];

export default function PeptidosPage() {
  const items = molecules.map(({ slug, name, category, categoryKey, short, evidenceLevel, researchStatus, regulatoryStatus, illustration }) => ({ slug, name, category, categoryKey, short, evidenceLevel, researchStatus, regulatoryStatus, illustration }));
  return (
    <>
      <PageHero
        crumbs={[{ name: "Péptidos", path: "/peptidos" }]}
        eyebrow="Catálogo molecular"
        title="Péptidos: ocho perfiles, una misma exigencia de evidencia."
        intro={<p>Un catálogo informativo —no una tienda— de las moléculas más consultadas en México. Cada perfil distingue lo aprobado, lo investigado en personas y lo que sólo se ha observado en el laboratorio.</p>}
      />
      <section className="pb-24">
        <div className="container-x">
          <MoleculeCatalog items={items} categories={categories} />
        </div>
      </section>
      <section className="on-paper bg-paper py-24 text-slate-ink">
        <div className="container-x">
          <SectionHeading tone="light" eyebrow="Clasificación" title="Tamaño molecular frente a madurez de la evidencia" intro="Una visión de conjunto del catálogo. Haz clic en cualquier molécula para abrir su perfil." className="max-w-3xl" />
          <div className="mt-12 rounded-3xl border border-slate-ink/10 bg-white p-4 md:p-10"><EvidenceMap /></div>
          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-semibold tracking-tight">Preguntas frecuentes</h2>
              <p className="mt-4 text-slate-muted">¿Buscas diferencias concretas? Visita las <Link href="/comparativas" className="text-teal-ink underline">comparativas</Link> o el <Link href="/glosario" className="text-teal-ink underline">glosario</Link>.</p>
            </div>
            <div className="lg:col-span-8"><FAQList items={faqs} /><div className="mt-10"><Disclaimer /></div></div>
          </div>
        </div>
      </section>
    </>
  );
}
