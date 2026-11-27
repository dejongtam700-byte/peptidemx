import Link from "next/link";
import { glossary } from "@/content/glossary";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";

export const metadata = buildMetadata({ title: "Glosario de péptidos, GLP-1 y regulación", description: "Definiciones claras de términos científicos y regulatorios: agonista, incretinas, GLP-1, GIP, DAC, vida media, registro sanitario, farmacovigilancia y más.", path: "/glosario", ogEyebrow: "Glosario" });

export default function GlosarioPage() {
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term, "es"));
  const letters = [...new Set(sorted.map((g) => g.term[0].toUpperCase()))];
  return (
    <>
      <PageHero crumbs={[{ name: "Glosario", path: "/glosario" }]} eyebrow="Glosario científico" title="Las palabras, primero." intro={<p>Definiciones breves de los términos que aparecen en el sitio, con enlaces a la página donde se explican a fondo.</p>} />
      <div className="on-paper bg-paper py-16 text-slate-ink">
        <div className="container-x">
          <nav aria-label="Índice alfabético" className="flex flex-wrap gap-2">
            {letters.map((l) => <a key={l} href={`#letra-${l}`} className="grid h-11 w-11 place-items-center rounded-full border border-slate-ink/15 font-mono hover:border-teal-ink hover:text-teal-ink">{l}</a>)}
          </nav>
          <div className="mt-12 space-y-12">
            {letters.map((l) => (
              <section key={l} id={`letra-${l}`} aria-labelledby={`h-${l}`} className="grid gap-6 md:grid-cols-[6rem_1fr]">
                <h2 id={`h-${l}`} className="font-mono text-5xl font-light text-teal-ink">{l}</h2>
                <dl className="divide-y divide-slate-ink/10 border-y border-slate-ink/10">
                  {sorted.filter((g) => g.term[0].toUpperCase() === l).map((g) => (
                    <div key={g.slug} id={g.slug} className="grid scroll-mt-28 gap-2 py-5 md:grid-cols-[16rem_1fr]">
                      <dt className="font-semibold">{g.term}{g.aliases && <span className="mt-1 block font-mono text-xs font-normal text-slate-muted">{g.aliases.join(" · ")}</span>}</dt>
                      <dd className="leading-relaxed text-slate-ink/85">{g.definition} {g.href && <Link href={g.href} className="text-teal-ink underline">Leer más</Link>}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
