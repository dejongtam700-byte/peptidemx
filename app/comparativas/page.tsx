import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { comparisons } from "@/content/comparisons";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ComparisonExplorer } from "@/components/interactive/ComparisonExplorer";

export const metadata = buildMetadata({
  title: "Comparativas: semaglutida, tirzepatida y más",
  description: "Comparaciones educativas y equilibradas: semaglutida vs. tirzepatida, tirzepatida vs. retatrutida, Ozempic vs. Mounjaro, Ozempic vs. Wegovy, GLP-1/GIP/glucagón, BPC-157 vs. TB-500 y más.",
  path: "/comparativas",
  ogEyebrow: "Comparativas",
});

export default function ComparativasPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Comparativas", path: "/comparativas" }]} eyebrow="Comparativas basadas en evidencia" title="Comparar para entender, no para elegir." intro={<p>Diferencias científicas y regulatorias entre moléculas y marcas. Ninguna comparación sustituye la valoración de un profesional de la salud, y las sustancias experimentales no se presentan como alternativas.</p>} />
      <section className="pb-20">
        <div className="container-x">
          <ol className="border-t border-line">
            {comparisons.map((c, i) => (
              <li key={c.slug} className="border-b border-line">
                <Link href={`/comparativas/${c.slug}`} className="group grid items-baseline gap-4 py-8 md:grid-cols-[4rem_1fr_1.2fr_auto]">
                  <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-teal md:text-3xl">{c.title}</h2>
                  <p className="text-muted">{c.seo.description}</p>
                  <ArrowUpRight className="hidden h-6 w-6 text-muted group-hover:text-teal md:block" aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-t border-line bg-deep py-24">
        <div className="container-x">
          <h2 className="text-headline max-w-3xl font-semibold">Explorador interactivo de investigación metabólica</h2>
          <div className="mt-12"><ComparisonExplorer /></div>
        </div>
      </section>
    </>
  );
}
