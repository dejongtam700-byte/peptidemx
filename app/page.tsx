import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroVisual } from "@/components/three/HeroVisual";
import { MoleculeGlyph } from "@/components/illustrations/MoleculeGlyph";
import { ArticleArt } from "@/components/illustrations/ArticleArt";
import { ReceptorVisualizer } from "@/components/interactive/ReceptorVisualizer";
import { ComparisonExplorer } from "@/components/interactive/ComparisonExplorer";
import { EvidenceMap } from "@/components/interactive/EvidenceMap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import { FAQList } from "@/components/ui/FAQ";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { molecules } from "@/content/molecules";
import { comparisons } from "@/content/comparisons";
import { getPublishedArticles } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/components/ui/DateMeta";

export const metadata = buildMetadata({
  title: "Péptidos y GLP-1 en México | PeptideMX",
  absoluteTitle: true,
  description: "Conoce la ciencia de los péptidos, GLP-1, semaglutida, tirzepatida y retatrutida. Información científica y regulación sanitaria en México.",
  path: "/",
  ogEyebrow: "Ciencia molecular",
});

const homeFaqs = [
  { q: "¿Qué es PeptideMX?", a: "Una plataforma independiente de información científica sobre péptidos, GLP-1 e investigación molecular, escrita en español de México. No vendemos, distribuimos ni promocionamos medicamentos ni sustancias." },
  { q: "¿Qué es GLP-1?", a: "El péptido similar al glucagón tipo 1 es una hormona intestinal que estimula la secreción de insulina dependiente de glucosa, reduce el glucagón y participa en la saciedad. Varios medicamentos actúan sobre su receptor." },
  { q: "¿Los péptidos del catálogo están aprobados en México?", a: "Sólo la semaglutida y la tirzepatida forman parte de medicamentos con registro sanitario en México. La retatrutida está en ensayos clínicos, y BPC-157, TB-500, ipamorelina y CJC-1295 no están aprobados en ningún país. El GHK-Cu se usa como ingrediente cosmético." },
  { q: "¿Puedo comprar algún producto a través de PeptideMX?", a: "No. PeptideMX es exclusivamente educativo. No tenemos tienda, carrito ni pedidos, y nuestro WhatsApp es sólo para preguntas generales sobre el sitio." },
  { q: "¿De dónde proviene la información?", a: "De fuentes primarias: COFEPRIS y la Secretaría de Salud para la regulación en México, la FDA y la EMA como agencias de referencia, registros como ClinicalTrials.gov y artículos revisados por pares indexados en PubMed. Cada página enlaza sus fuentes." },
];

export default function HomePage() {
  const articles = getPublishedArticles();
  const featured = articles.find((a) => a.slug === "que-son-los-agonistas-triples") ?? articles[0];
  const side = articles.filter((a) => a.slug !== featured.slug).slice(0, 4);

  return (
    <>
      {/* 1 · HERO */}
      <section className="relative isolate overflow-hidden pt-28 pb-16 md:pt-32 lg:min-h-[100svh] lg:pb-10">
        <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]" aria-hidden />
        <div className="glow-teal absolute -right-40 top-10 -z-10 h-[46rem] w-[46rem]" aria-hidden />
        <div className="glow-azure absolute -left-60 bottom-0 -z-10 h-[30rem] w-[30rem]" aria-hidden />
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
          <div className="relative z-10 pt-6">
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="whitespace-nowrap text-teal">N.º 01</span><span className="hidden h-px w-10 bg-line-strong sm:block" aria-hidden />Plataforma de información científica · México
            </p>
            <h1 className="mt-8 text-display font-semibold">
              Ciencia molecular.
              <span className="block bg-gradient-to-r from-ink via-teal to-azure bg-clip-text pb-2 text-transparent">Una nueva perspectiva.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              Explora el universo de los péptidos, GLP-1 y los avances de la investigación molecular en México.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/peptidos" className="btn btn-primary">Explorar péptidos <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/glp-1" className="btn btn-ghost">Conocer GLP-1</Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[38rem] lg:-mr-10 lg:max-w-none">
            <HeroVisual />
          </div>
        </div>
        <div className="container-x mt-10 lg:mt-0">
          <dl className="grid grid-cols-2 border-t border-line pt-6 md:grid-cols-4">
            {[
              ["08", "Perfiles moleculares"],
              [String(comparisons.length).padStart(2, "0"), "Comparativas basadas en evidencia"],
              [String(articles.length).padStart(2, "0"), "Artículos publicados"],
              ["es-MX", "Regulación mexicana primero"],
            ].map(([n, l]) => (
              <div key={l} className="py-3 pr-4">
                <dt className="sr-only">{l}</dt>
                <dd><span className="block font-mono text-2xl text-ink">{n}</span><span className="mt-1 block text-sm text-muted">{l}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2 · INTRODUCCIÓN A LA CIENCIA DE PÉPTIDOS */}
      <section className="on-paper relative bg-paper py-24 text-slate-ink md:py-36">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading tone="light" index="02" eyebrow="Fundamentos" title={<>Una cadena de aminoácidos puede reescribir una señal del cuerpo.</>} />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pt-16">
            <p className="text-lg leading-relaxed text-slate-muted">
              Los péptidos son cadenas cortas de aminoácidos. El organismo los usa como mensajeros: la insulina, el GLP-1 o la oxitocina son péptidos. La farmacología moderna aprende a modificarlos para que duren más o actúen sobre varios receptores a la vez.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-slate-muted">
              Pero “péptido” describe una estructura química, no una garantía. Entre un medicamento aprobado y una sustancia estudiada sólo en roedores hay una distancia enorme de evidencia.
            </p>
            <Link href="/blog/que-son-los-peptidos" className="mt-8 inline-flex items-center gap-2 font-semibold text-teal-ink link-underline">Qué son los péptidos <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
        </div>
        <div className="container-x mt-20">
          <ol className="grid border-t border-slate-ink/15 md:grid-cols-3">
            {[
              { k: "Aminoácido", d: "La unidad. 20 tipos en las proteínas humanas.", n: 1 },
              { k: "Péptido", d: "Cadena corta, hasta ~50 aminoácidos. Muchas hormonas.", n: 12 },
              { k: "Proteína", d: "Cadena larga con estructura tridimensional compleja.", n: 40 },
            ].map((s, i) => (
              <li key={s.k} className={`py-10 md:px-8 ${i ? "md:border-l border-slate-ink/15" : "md:pl-0"}`}>
                <div className="flex h-16 items-center gap-1" aria-hidden>
                  {Array.from({ length: Math.min(s.n, 24) }, (_, j) => (
                    <span key={j} className="block rounded-full border-2 border-teal-ink" style={{ width: s.n === 1 ? 28 : s.n > 20 ? 10 : 14, height: s.n === 1 ? 28 : s.n > 20 ? 10 : 14, transform: `translateY(${Math.sin(j / 1.4) * (s.n > 20 ? 14 : 8)}px)`, background: j % 3 === 0 ? "#2554C7" : "transparent" }} />
                  ))}
                </div>
                <p className="mt-6 font-mono text-xs text-slate-muted">0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{s.k}</h3>
                <p className="mt-2 text-slate-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3 · GLP-1 */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="glow-azure absolute -left-40 top-1/3 h-[40rem] w-[40rem]" aria-hidden />
        <div className="container-x relative grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading index="03" eyebrow="GLP-1 e incretinas" title="Uno, dos, tres receptores." intro="GLP-1 es una hormona intestinal que regula la insulina y el apetito. La investigación metabólica ha pasado de imitarla a combinarla con otras señales." />
              <ul className="mt-8 space-y-2 text-[0.95rem]">
                {[["Qué es GLP-1", "/glp-1"], ["GLP-1, GIP y glucagón", "/comparativas/glp-1-gip-glucagon"], ["Qué son los agonistas duales", "/blog/que-son-los-agonistas-duales"], ["Qué son los agonistas triples", "/blog/que-son-los-agonistas-triples"]].map(([l, h]) => (
                  <li key={h}><Link href={h} className="group inline-flex min-h-10 items-center gap-2 text-ink/85 hover:text-teal"><ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" aria-hidden />{l}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-line bg-deep/50 p-5 backdrop-blur md:p-10">
              <ReceptorVisualizer />
            </div>
          </div>
        </div>
      </section>

      {/* 4 · PERFILES DESTACADOS */}
      <section className="relative border-y border-line bg-deep py-24 md:py-32">
        <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index="04" eyebrow="Perfiles moleculares" title="Ocho moléculas, ocho niveles de evidencia." className="max-w-3xl" />
          <Link href="/peptidos" className="btn btn-ghost shrink-0">Ver catálogo completo <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <div className="mt-14 overflow-x-auto pb-6 [scrollbar-width:thin]" tabIndex={0} aria-label="Perfiles moleculares destacados (desplázate horizontalmente)">
          <ul className="container-x flex snap-x snap-mandatory gap-5">
            {molecules.map((m, i) => (
              <li key={m.slug} className="w-[78vw] max-w-[22rem] shrink-0 snap-start">
                <Link href={`/peptidos/${m.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-abyss/70 p-6 transition-colors hover:border-teal/50">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")} / 08</span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-teal" aria-hidden />
                  </div>
                  <MoleculeGlyph id={`home-${m.slug}`} residues={m.illustration.residues} mod={m.illustration.mod} accent={m.illustration.accent} className="my-4 w-full" showLabels={false} title={`Ilustración simplificada de ${m.name}`} />
                  <p className="eyebrow !text-[0.62rem] text-teal">{m.category}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">{m.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{m.short}</p>
                  <div className="mt-auto pt-6"><EvidenceBadge level={m.evidenceLevel} short /></div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · COMPARACIÓN INTERACTIVA */}
      <section className="py-24 md:py-36">
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12">
          <SectionHeading index="05" eyebrow="Comparación interactiva" title="Investigación metabólica, lado a lado." intro="Compara receptores, estructura y estado regulatorio de las tres moléculas más estudiadas de la investigación en incretinas." className="lg:col-span-5" />
          <div className="min-w-0 lg:col-span-12">
            <ComparisonExplorer />
          </div>
        </div>
      </section>

      {/* 6 · CLASIFICACIÓN */}
      <section className="on-paper bg-paper py-24 text-slate-ink md:py-36">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <SectionHeading tone="light" index="06" eyebrow="Clasificación científica" title="No todos los péptidos están en la misma liga." className="lg:col-span-6" />
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-6 lg:pt-14">
              {[
                ["Por tamaño", "Di- y tripéptidos, oligopéptidos y polipéptidos."],
                ["Por origen", "Endógenos (los produce el cuerpo), análogos sintéticos y fragmentos."],
                ["Por evidencia", "Preclínica, clínica temprana, fase 3 y aprobación regulatoria."],
              ].map(([t, d]) => (
                <div key={t} className="border-t-2 border-teal-ink pt-4">
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <Reveal className="mt-16 rounded-3xl border border-slate-ink/10 bg-white p-4 md:p-10">
            <EvidenceMap />
          </Reveal>
        </div>
      </section>

      {/* 7 · ARTÍCULOS */}
      <section className="on-paper bg-paper-2 py-24 text-slate-ink md:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading tone="light" index="07" eyebrow="Biblioteca editorial" title="Lecturas para entender la evidencia." className="max-w-2xl" />
            <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-teal-ink link-underline">Todos los artículos <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <Link href={`/blog/${featured.slug}`} className="group lg:col-span-7">
              <div className="overflow-hidden rounded-3xl bg-abyss p-8">
                <ArticleArt kind={featured.illustration} id={`home-feat`} className="mx-auto w-full max-w-lg transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <p className="eyebrow mt-6 text-teal-ink">{featured.category} · {featured.readingMinutes} min</p>
              <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight group-hover:underline md:text-4xl">{featured.title}</h3>
              <p className="mt-3 max-w-xl text-slate-muted">{featured.description}</p>
            </Link>
            <ol className="lg:col-span-5">
              {side.map((a) => (
                <li key={a.slug} className="border-t border-slate-ink/15 first:border-t-0 lg:first:border-t">
                  <Link href={`/blog/${a.slug}`} className="group grid grid-cols-[1fr_auto] gap-4 py-6">
                    <div>
                      <p className="eyebrow !text-[0.62rem] text-slate-muted">{a.category} · <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time></p>
                      <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight group-hover:text-teal-ink">{a.title}</h3>
                    </div>
                    <ArrowUpRight className="mt-1 h-5 w-5 text-slate-muted group-hover:text-teal-ink" aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 8 · REGULACIÓN EN MÉXICO */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading index="08" eyebrow="Regulación en México" title="Aprobado por la FDA no significa autorizado en México." intro="Para comercializarse en el país, todo medicamento necesita registro sanitario de COFEPRIS. Las indicaciones aprobadas pueden ser distintas a las de otros países." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/regulacion-mexico" className="btn btn-primary">Regulación en México</Link>
              <Link href="/blog/que-es-cofepris" className="btn btn-ghost">¿Qué es COFEPRIS?</Link>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {[
              ["Ubica el registro", "El número de registro sanitario aparece en el empaque de los medicamentos autorizados."],
              ["Consulta COFEPRIS", "Búscalo en el buscador público de registros sanitarios."],
              ["Compara los datos", "Principio activo, marca, forma farmacéutica, concentración y titular deben coincidir."],
              ["Revisa alertas", "COFEPRIS publica alertas sobre lotes falsificados y productos ilegales."],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[4.5rem_1fr] border-t border-line py-7 last:border-b">
                <span className="font-mono text-4xl font-light text-teal">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{t}</h3>
                  <p className="mt-1.5 text-muted">{d}</p>
                </div>
              </li>
            ))}
            <li className="pt-6"><Link href="/blog/como-verificar-registro-sanitario" className="inline-flex items-center gap-2 font-semibold text-teal link-underline">Guía completa: cómo verificar un registro sanitario <ArrowRight className="h-4 w-4" aria-hidden /></Link></li>
          </ol>
        </div>
      </section>

      {/* 9 · FUENTES Y TRANSPARENCIA */}
      <section className="relative border-y border-line bg-deep py-24 md:py-32">
        <div className="container-x">
          <SectionHeading index="09" eyebrow="Fuentes y transparencia" title="Cada afirmación, con su fuente." className="max-w-3xl" />
          <ul className="mt-14 grid grid-cols-2 border-l border-t border-line md:grid-cols-4" aria-label="Fuentes principales">
            {["COFEPRIS", "Secretaría de Salud", "FDA", "European Medicines Agency", "PubMed", "ClinicalTrials.gov", "New England Journal of Medicine", "The Lancet"].map((s) => (
              <li key={s} className="flex min-h-28 items-end border-b border-r border-line p-5 text-lg font-medium tracking-tight text-ink/80">{s}</li>
            ))}
          </ul>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              ["Sin personas inventadas", "No atribuimos contenidos a médicos o revisores que no existen. Si un texto no tiene revisión médica, lo indicamos."],
              ["Fechas reales", "Mostramos la fecha de publicación y la de la última revisión editorial significativa."],
              ["Sin venta", "No vendemos ni promocionamos sustancias. No hay afiliaciones con fabricantes."],
            ].map(([t, d]) => (
              <div key={t}>
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[["Política editorial", "/politica-editorial"], ["Metodología científica", "/metodologia"], ["Fuentes y referencias", "/fuentes"], ["Transparencia", "/transparencia"]].map(([l, h]) => (
              <Link key={h} href={h} className="text-teal link-underline">{l}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · FAQ */}
      <section className="on-paper bg-paper py-24 text-slate-ink md:py-32">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
          <SectionHeading tone="light" index="10" eyebrow="Preguntas frecuentes" title="Lo que más nos preguntan." className="lg:col-span-4" />
          <div className="lg:col-span-8"><FAQList items={homeFaqs} /></div>
        </div>
      </section>

      {/* 11 · CONTACTO */}
      <section className="relative overflow-hidden py-28 md:py-40">
        <div className="glow-teal absolute left-1/2 top-1/2 h-[50rem] w-[50rem] -translate-x-1/2 -translate-y-1/2" aria-hidden />
        <div className="container-x relative text-center">
          <p className="eyebrow text-teal">11 · Contacto</p>
          <h2 className="mx-auto mt-6 max-w-4xl text-headline font-semibold text-balance">¿Tienes una pregunta sobre el sitio o nuestro contenido?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">Escríbenos para información general. No ofrecemos consultas médicas, ventas ni pedidos.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <WhatsAppCta label="Contáctanos" location="home" />
            <Link href="/contacto" className="btn btn-ghost">Página de contacto</Link>
          </div>
        </div>
      </section>
    </>
  );
}
