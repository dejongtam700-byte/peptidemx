import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { articleLd } from "@/lib/jsonld";
import { PageHero } from "@/components/ui/PageHero";
import { ReceptorVisualizer } from "@/components/interactive/ReceptorVisualizer";
import { FAQList } from "@/components/ui/FAQ";
import { References, InlineSources } from "@/components/ui/References";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { DateMeta } from "@/components/ui/DateMeta";
import { Toc } from "@/components/ui/Toc";
import { JsonLd } from "@/components/ui/JsonLd";

const D = "2026-11-27";
export const metadata = buildMetadata({
  title: "GLP-1: qué es, cómo funciona y agonistas en México",
  description: "Qué es GLP-1 (GLP1), la hormona intestinal y su receptor, el efecto incretina, cómo actúan los agonistas GLP-1, su relación con diabetes, obesidad y apetito, y su regulación en México.",
  path: "/glp-1",
  type: "article",
  publishedTime: D,
  modifiedTime: D,
  ogEyebrow: "Guía GLP-1",
});

const H2 = "scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight";

const timeline = [
  { y: "2005", t: "Primer agonista del receptor GLP-1 aprobado por la FDA (exenatida), de administración dos veces al día.", refs: ["fda-exenatide-2005"] },
  { y: "2010", t: "Liraglutida: análogo de GLP-1 humano de administración diaria.", refs: ["fda-liraglutide"] },
  { y: "2017", t: "Semaglutida inyectable semanal (Ozempic) para diabetes tipo 2.", refs: ["fda-dailymed-ozempic"] },
  { y: "2019", t: "Semaglutida oral (Rybelsus): primer AR GLP-1 en tableta.", refs: ["fda-dailymed-rybelsus"] },
  { y: "2021", t: "Semaglutida 2.4 mg (Wegovy) para control crónico del peso.", refs: ["step1", "fda-dailymed-wegovy"] },
  { y: "2022", t: "Tirzepatida (Mounjaro): primer agonista dual GIP/GLP-1.", refs: ["fda-dailymed-mounjaro"] },
  { y: "2025–26", t: "Formulaciones orales para control de peso (semaglutida 25 mg; orforglipron, molécula no peptídica) y fase 3 de agonistas triples.", refs: ["fda-wegovy-pill-2025", "fda-orforglipron-2026", "ctgov-retatrutide"] },
];

const faqs = [
  { q: "¿Qué significa GLP-1?", a: "Glucagon-like peptide-1, o péptido similar al glucagón tipo 1. Es una hormona producida en el intestino tras la ingesta de alimentos. También se escribe GLP1 o GLP 1." },
  { q: "¿Qué es un agonista GLP-1?", a: "Un medicamento o molécula que activa el receptor de GLP-1, imitando a la hormona natural pero con una duración mucho mayor. La semaglutida es un ejemplo." },
  { q: "¿El GLP-1 sirve para bajar de peso?", a: "Algunos agonistas del receptor de GLP-1 están aprobados para el control crónico del peso en personas que cumplen criterios clínicos definidos, siempre con prescripción y supervisión médica. No son productos de uso libre." },
  { q: "¿Qué relación tienen GLP-1 y la diabetes?", a: "El GLP-1 estimula la secreción de insulina cuando la glucosa está elevada y reduce el glucagón. Por eso los agonistas de su receptor se desarrollaron inicialmente para la diabetes tipo 2." },
  { q: "¿Qué diferencia hay entre GLP-1 y GIP?", a: "Ambas son incretinas, pero se producen en células intestinales distintas y actúan sobre receptores distintos. La tirzepatida activa ambos receptores." },
];

const refs = ["holst-2007", "drucker-2018", "nauck-2018", "fda-exenatide-2005", "fda-liraglutide", "fda-dailymed-ozempic", "fda-dailymed-rybelsus", "step1", "fda-dailymed-wegovy", "fda-dailymed-mounjaro", "fda-wegovy-pill-2025", "fda-orforglipron-2026", "ctgov-retatrutide", "cofepris-registros"];

export default function Glp1Page() {
  const toc = [
    { id: "que-es", text: "Qué es GLP-1" }, { id: "receptor", text: "El receptor y sus efectos" }, { id: "incretinas", text: "Incretinas y DPP-4" },
    { id: "agonistas", text: "Agonistas: simples, duales y triples" }, { id: "metabolismo", text: "Diabetes, obesidad y apetito" }, { id: "historia", text: "Cronología" },
    { id: "medicamentos", text: "Medicamentos y principios activos" }, { id: "mexico", text: "Regulación en México" }, { id: "faq", text: "Preguntas frecuentes" },
  ];
  return (
    <>
      <JsonLd data={articleLd({ title: "GLP-1: qué es y cómo funciona", description: "Guía científica sobre la hormona GLP-1, su receptor y los agonistas.", path: "/glp-1", publishedAt: D, updatedAt: D, section: "GLP-1" })} />
      <PageHero crumbs={[{ name: "GLP-1", path: "/glp-1" }]} eyebrow="Guía GLP-1 · incretinas" title="GLP-1: la hormona intestinal que transformó la investigación metabólica." intro={<p>Qué es el GLP-1, cómo actúa su receptor y por qué de él derivan algunos de los medicamentos más estudiados de la última década.</p>}>
        <div className="mt-8"><DateMeta publishedAt={D} reviewedAt={D} /></div>
      </PageHero>

      <section className="pb-24">
        <div className="container-x">
          <div className="rounded-3xl border border-line bg-deep/40 p-5 md:p-10"><ReceptorVisualizer /></div>
        </div>
      </section>

      <div className="on-paper bg-paper text-slate-ink">
        <div className="container-x grid gap-14 py-20 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,46rem)_1fr]">
          <aside className="hidden lg:block"><div className="sticky top-28"><Toc items={toc} /></div></aside>
          <article className="min-w-0 space-y-16 text-[1.0625rem] leading-relaxed text-slate-ink/85">
            <section aria-labelledby="que-es">
              <h2 id="que-es" className={`${H2} text-slate-ink`}>Qué es GLP-1</h2>
              <p className="mt-5">El <strong>péptido similar al glucagón tipo 1</strong> (GLP-1, por sus siglas en inglés; también escrito GLP1 o GLP 1) es una hormona peptídica producida principalmente por las células L del intestino delgado distal y del colon. Se libera en respuesta a la ingesta de alimentos y actúa como una señal que informa al páncreas, al estómago y al cerebro de que hay nutrientes en camino.</p>
              <p className="mt-4">Se produce a partir del proglucagón, el mismo precursor del que deriva el glucagón en el páncreas. Su forma activa principal tiene 30 aminoácidos.</p>
              <InlineSources ids={["holst-2007", "drucker-2018"]} />
            </section>
            <section aria-labelledby="receptor">
              <h2 id="receptor" className={`${H2} text-slate-ink`}>El receptor GLP-1 y sus efectos</h2>
              <p className="mt-5">El GLP-1 actúa sobre el <strong>receptor de GLP-1</strong> (GLP-1R), un receptor acoplado a proteínas G presente en las células beta del páncreas, el tracto gastrointestinal, el corazón, el riñón y regiones del cerebro.</p>
              <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-slate-ink/10 bg-slate-ink/10 sm:grid-cols-2">
                {[["Páncreas", "Estimula la insulina de forma dependiente de la glucosa y reduce el glucagón."], ["Estómago", "Retrasa el vaciamiento gástrico."], ["Cerebro", "Actúa sobre circuitos de saciedad y regulación del apetito."], ["Otros tejidos", "Efectos cardiovasculares y renales en estudio y, en algunos casos, demostrados en ensayos de desenlaces."]].map(([k, v]) => (
                  <li key={k} className="bg-white p-5"><p className="font-semibold text-slate-ink">{k}</p><p className="mt-1 text-sm">{v}</p></li>
                ))}
              </ul>
              <InlineSources ids={["drucker-2018"]} />
            </section>
            <section aria-labelledby="incretinas">
              <h2 id="incretinas" className={`${H2} text-slate-ink`}>Incretinas, efecto incretina y DPP-4</h2>
              <p className="mt-5">GLP-1 y GIP forman las <strong>incretinas</strong>, hormonas intestinales responsables del “efecto incretina”: la glucosa ingerida por vía oral provoca más secreción de insulina que la misma cantidad administrada por vía intravenosa.</p>
              <p className="mt-4">El GLP-1 natural dura sólo unos minutos en circulación porque la enzima <strong>DPP-4</strong> lo degrada. Existen dos estrategias farmacológicas derivadas: inhibir la DPP-4 (las “gliptinas”) o diseñar análogos resistentes a ella, los agonistas del receptor de GLP-1.</p>
              <InlineSources ids={["nauck-2018", "holst-2007"]} />
            </section>
            <section aria-labelledby="agonistas">
              <h2 id="agonistas" className={`${H2} text-slate-ink`}>Agonistas GLP-1: simples, duales y triples</h2>
              <ol className="mt-6 divide-y divide-slate-ink/10 border-y border-slate-ink/10">
                {[
                  ["Agonista GLP-1", "Activa sólo el receptor de GLP-1.", "/peptidos/semaglutida", "Semaglutida"],
                  ["Agonista dual GIP / GLP-1", "Activa los receptores de GIP y GLP-1.", "/peptidos/tirzepatida", "Tirzepatida"],
                  ["Agonista triple GIP / GLP-1 / glucagón", "Añade el receptor de glucagón. Experimental.", "/peptidos/retatrutida", "Retatrutida"],
                ].map(([k, d, h, n], i) => (
                  <li key={k} className="grid gap-2 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline">
                    <span className="font-mono text-sm text-teal-ink">0{i + 1}</span>
                    <div><p className="font-semibold text-slate-ink">{k}</p><p className="text-sm">{d}</p></div>
                    <Link href={h} className="text-sm font-semibold text-teal-ink underline">{n}</Link>
                  </li>
                ))}
              </ol>
              <p className="mt-5">Profundiza en <Link href="/blog/que-son-los-agonistas-duales" className="text-teal-ink underline">qué son los agonistas duales</Link>, <Link href="/blog/que-son-los-agonistas-triples" className="text-teal-ink underline">qué son los agonistas triples</Link> y la comparativa <Link href="/comparativas/glp-1-gip-glucagon" className="text-teal-ink underline">GLP-1, GIP y glucagón</Link>.</p>
            </section>
            <section aria-labelledby="metabolismo">
              <h2 id="metabolismo" className={`${H2} text-slate-ink`}>GLP-1 y metabolismo: diabetes, obesidad y apetito</h2>
              <h3 className="mt-6 text-xl font-semibold text-slate-ink">GLP-1 y diabetes</h3>
              <p className="mt-3">Por su efecto sobre la insulina dependiente de glucosa y el glucagón, los agonistas del receptor de GLP-1 se desarrollaron primero para la diabetes tipo 2. Algunos han demostrado además reducir eventos cardiovasculares en ensayos de desenlaces.</p>
              <h3 className="mt-6 text-xl font-semibold text-slate-ink">GLP-1 y obesidad</h3>
              <p className="mt-3">A dosis y con formulaciones específicas, ciertos agonistas están aprobados para el control crónico del peso en personas con obesidad o con sobrepeso y comorbilidades. Su uso requiere prescripción y seguimiento médico, y los efectos adversos gastrointestinales son frecuentes.</p>
              <h3 className="mt-6 text-xl font-semibold text-slate-ink">GLP-1 y regulación del apetito</h3>
              <p className="mt-3">El efecto sobre el peso se relaciona sobre todo con una menor ingesta de alimentos mediada por acciones en el sistema nervioso central y por el retraso del vaciamiento gástrico.</p>
              <InlineSources ids={["drucker-2018", "step1"]} />
            </section>
            <section aria-labelledby="historia">
              <h2 id="historia" className={`${H2} text-slate-ink`}>Cronología de los agonistas GLP-1</h2>
              <ol className="relative mt-8 border-l border-slate-ink/15 pl-8">
                {timeline.map((t) => (
                  <li key={t.y} className="relative pb-8 last:pb-0">
                    <span className="absolute -left-[2.3rem] top-1.5 h-3 w-3 rounded-full border-2 border-teal-ink bg-paper" aria-hidden />
                    <p className="font-mono text-sm text-teal-ink">{t.y}</p>
                    <p className="mt-1">{t.t}</p>
                    <InlineSources ids={t.refs} />
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-slate-muted">Fechas de aprobación de la FDA de Estados Unidos, usadas como referencia histórica. No corresponden a las fechas de autorización en México.</p>
            </section>
            <section aria-labelledby="medicamentos">
              <h2 id="medicamentos" className={`${H2} text-slate-ink`}>Medicamentos y principios activos</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[["Semaglutida", "/peptidos/semaglutida", [["Ozempic", "/medicamentos/ozempic"], ["Wegovy", "/medicamentos/wegovy"], ["Rybelsus", "/medicamentos/rybelsus"]]], ["Tirzepatida", "/peptidos/tirzepatida", [["Mounjaro", "/medicamentos/mounjaro"], ["Zepbound", "/medicamentos/zepbound"]]]].map(([n, h, brands]) => (
                  <div key={n as string} className="rounded-2xl border border-slate-ink/10 bg-white p-6">
                    <Link href={h as string} className="text-xl font-semibold text-slate-ink hover:text-teal-ink">{n as string}</Link>
                    <ul className="mt-3 flex flex-wrap gap-2">{(brands as string[][]).map(([b, bh]) => <li key={b}><Link href={bh} className="inline-flex min-h-10 items-center rounded-full border border-slate-ink/15 px-3.5 text-sm hover:border-teal-ink">{b}</Link></li>)}</ul>
                  </div>
                ))}
              </div>
            </section>
            <section aria-labelledby="mexico" className="rounded-3xl bg-abyss p-8 text-ink md:p-10">
              <p className="eyebrow text-teal">GLP-1 · COFEPRIS</p>
              <h2 id="mexico" className="mt-3 scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight">Regulación de los medicamentos GLP-1 en México</h2>
              <p className="mt-5 text-ink/85">Los medicamentos GLP-1 son de prescripción y requieren registro sanitario de COFEPRIS. La autoridad ha alertado sobre productos falsificados y sobre la venta ilegal de supuestos principios activos sin registro.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/regulacion-mexico" className="btn btn-primary">Regulación en México</Link>
                <Link href="/seguridad" className="btn btn-ghost">Seguridad <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              </div>
            </section>
            <section aria-labelledby="faq">
              <h2 id="faq" className={`${H2} text-slate-ink`}>Preguntas frecuentes sobre GLP-1</h2>
              <div className="mt-6"><FAQList items={faqs} /></div>
            </section>
            <Disclaimer />
            <References ids={refs} />
          </article>
        </div>
      </div>
    </>
  );
}
