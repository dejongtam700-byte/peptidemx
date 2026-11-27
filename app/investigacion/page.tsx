import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { ContentPage } from "@/components/ui/ContentPage";
import { EvidenceMap } from "@/components/interactive/EvidenceMap";
import { molecules } from "@/content/molecules";

export const metadata = buildMetadata({
  title: "Investigación de péptidos y biotecnología",
  description: "Cómo avanza la investigación de péptidos y biotecnología: investigación preclínica, endocrina y clínica, fases de los ensayos y estado actual de cada molécula del catálogo.",
  path: "/investigacion",
  ogEyebrow: "Investigación",
});

export default function InvestigacionPage() {
  return (
    <ContentPage
      crumbs={[{ name: "Investigación", path: "/investigacion" }]}
      eyebrow="Investigación molecular"
      title="La distancia entre un hallazgo y un medicamento."
      intro="La investigación de péptidos combina biotecnología, química y medicina. Esta página explica cómo madura la evidencia y en qué punto está cada molécula de nuestro catálogo."
      sections={[
        { heading: "Ciencia molecular y biotecnología de péptidos", body: ["La biotecnología permite producir péptidos por síntesis química o por expresión en organismos modificados, y diseñar análogos con propiedades nuevas: mayor duración, selectividad por un receptor o actividad sobre varios receptores a la vez.", "El diseño racional de péptidos se apoya en la estructura de los receptores, en el conocimiento de las enzimas que los degradan y en estrategias de prolongación como la unión a albúmina."], refs: ["lau-2015"] },
        { heading: "Investigación preclínica", body: ["Estudios en células y animales que generan hipótesis sobre actividad, mecanismo y toxicidad. Son imprescindibles, pero no demuestran eficacia ni seguridad en personas.", { links: [{ label: "Estudios animales vs. humanos", href: "/blog/diferencias-estudios-animales-humanos" }, { label: "BPC-157", href: "/peptidos/bpc-157" }, { label: "TB-500", href: "/peptidos/tb-500" }] }] },
        { heading: "Investigación endocrina", body: ["Estudia hormonas y sus receptores. Incluye el eje de la hormona del crecimiento, donde se ubican los secretagogos y los análogos de GHRH, y el sistema de las incretinas.", { links: [{ label: "Ipamorelina", href: "/peptidos/ipamorelina" }, { label: "CJC-1295", href: "/peptidos/cjc-1295" }, { label: "Qué significa DAC", href: "/blog/que-significa-dac" }] }] },
        { heading: "Investigación clínica", body: ["Los ensayos clínicos en fases 1, 2 y 3 evalúan seguridad, dosis y eficacia en personas. Los resultados se registran en bases públicas como ClinicalTrials.gov y se publican en revistas revisadas por pares.", { links: [{ label: "Cómo funcionan los ensayos clínicos", href: "/blog/como-funcionan-los-ensayos-clinicos" }, { label: "Retatrutida", href: "/peptidos/retatrutida" }] }], refs: ["ctgov-about"] },
        { heading: "Investigación metabólica", body: ["La investigación sobre incretinas ha producido los agonistas GLP-1 y los agonistas duales aprobados, y explora agonistas triples y moléculas orales no peptídicas.", { links: [{ label: "GLP-1", href: "/glp-1" }, { label: "Semaglutida", href: "/peptidos/semaglutida" }, { label: "Tirzepatida", href: "/peptidos/tirzepatida" }] }] },
        { heading: "Investigación dermatológica y cosmética", body: ["Los péptidos cosméticos se estudian sobre todo en laboratorio y en estudios cosméticos pequeños. Un ingrediente cosmético no es un medicamento.", { links: [{ label: "GHK-Cu", href: "/peptidos/ghk-cu" }, { label: "Péptidos de cobre en cosmética", href: "/blog/peptidos-de-cobre-investigacion-cosmetica" }] }] },
        { heading: "Estado actual por molécula", body: [{ list: molecules.map((m) => `${m.name}: ${m.researchStatus}`) }] },
      ]}
      references={["lau-2015", "ctgov-about", "pubmed-home"]}
    >
      <section className="pb-20">
        <div className="container-x">
          <div className="rounded-3xl border border-line bg-paper p-4 md:p-10"><EvidenceMap /></div>
          <p className="mt-4 text-sm text-muted">¿Buscas una molécula concreta? Visita el <Link href="/peptidos" className="text-teal underline">catálogo</Link>.</p>
        </div>
      </section>
    </ContentPage>
  );
}
