import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { medications } from "@/content/medications";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Disclaimer } from "@/components/ui/Disclaimer";

export const metadata = buildMetadata({
  title: "Medicamentos GLP-1: marcas y principios activos",
  description: "Relación entre marcas y principios activos: Ozempic, Wegovy y Rybelsus (semaglutida); Mounjaro y Zepbound (tirzepatida). Indicaciones, fabricantes y situación en México.",
  path: "/medicamentos",
  ogEyebrow: "Marcas y principios activos",
});

export default function MedicamentosPage() {
  const groups = [
    { ingredient: "Semaglutida", href: "/peptidos/semaglutida", maker: "Novo Nordisk", items: medications.filter((m) => m.activeIngredient.name === "Semaglutida") },
    { ingredient: "Tirzepatida", href: "/peptidos/tirzepatida", maker: "Eli Lilly and Company", items: medications.filter((m) => m.activeIngredient.name === "Tirzepatida") },
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "Medicamentos", path: "/medicamentos" }]} eyebrow="Medicamentos y principios activos" title="Una marca no es una molécula." intro={<p>Cinco marcas comerciales, dos principios activos. Esta sección explica la relación entre nombre comercial, principio activo, indicaciones aprobadas y estado regulatorio, sin afiliación con ningún fabricante.</p>} />
      <section className="pb-24">
        <div className="container-x space-y-16">
          {groups.map((g) => (
            <div key={g.ingredient} className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[20rem_1fr]">
              <div>
                <p className="eyebrow text-muted">Principio activo</p>
                <Link href={g.href} className="mt-3 block text-4xl font-semibold tracking-tight hover:text-teal">{g.ingredient}</Link>
                <p className="mt-2 text-muted">Titular: {g.maker}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {g.items.map((m) => (
                  <li key={m.slug}>
                    <Link href={`/medicamentos/${m.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-deep/50 p-6 transition-colors hover:border-teal/50">
                      <div className="flex items-start justify-between"><h2 className="text-2xl font-semibold tracking-tight">{m.brand}</h2><ArrowUpRight className="h-5 w-5 text-muted group-hover:text-teal" aria-hidden /></div>
                      <p className="mt-2 font-mono text-xs text-teal">{m.route}</p>
                      <p className="mt-4 text-sm leading-relaxed text-muted">{m.seo.description}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Disclaimer tone="dark">PeptideMX no fabrica, distribuye ni está afiliado a ningún laboratorio. Las marcas mencionadas pertenecen a sus titulares y se citan con fines informativos. Los medicamentos de esta sección requieren receta médica.</Disclaimer>
        </div>
      </section>
    </>
  );
}
