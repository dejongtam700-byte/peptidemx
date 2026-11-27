import Link from "next/link";
import { notFound } from "next/navigation";
import { comparisons, getComparison } from "@/content/comparisons";
import { buildMetadata } from "@/lib/seo";
import { articleLd } from "@/lib/jsonld";
import { PageHero } from "@/components/ui/PageHero";
import { DateMeta } from "@/components/ui/DateMeta";
import { FAQList } from "@/components/ui/FAQ";
import { References, InlineSources } from "@/components/ui/References";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { JsonLd } from "@/components/ui/JsonLd";
import { ReceptorVisualizer } from "@/components/interactive/ReceptorVisualizer";

export const dynamicParams = false;
export const generateStaticParams = () => comparisons.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = getComparison((await params).slug);
  if (!c) return {};
  return buildMetadata({ title: c.seo.title, description: c.seo.description, path: `/comparativas/${c.slug}`, type: "article", publishedTime: c.publishedAt, modifiedTime: c.reviewedAt, ogEyebrow: "Comparativa" });
}

const H2 = "text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight";

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getComparison((await params).slug);
  if (!c) notFound();
  const path = `/comparativas/${c.slug}`;
  const showReceptors = ["glp-1-gip-glucagon", "tirzepatida-vs-retatrutida", "semaglutida-vs-tirzepatida"].includes(c.slug);
  return (
    <>
      <JsonLd data={articleLd({ title: c.h1, description: c.seo.description, path, publishedAt: c.publishedAt, updatedAt: c.reviewedAt, section: "Comparativas" })} />
      <PageHero crumbs={[{ name: "Comparativas", path: "/comparativas" }, { name: c.title, path }]} eyebrow="Comparativa educativa" title={c.h1} intro={<p>{c.intro[0]}</p>}>
        <div className="mt-8"><DateMeta publishedAt={c.publishedAt} reviewedAt={c.reviewedAt} /></div>
      </PageHero>

      <section className="pb-20">
        <div className="container-x">
          <div className="overflow-x-auto rounded-3xl border border-line">
            <table className="w-full min-w-[36rem] text-left">
              <caption className="sr-only">Tabla comparativa: {c.title}</caption>
              <thead className="bg-deep">
                <tr>
                  <th scope="col" className="eyebrow w-1/4 p-5 font-normal text-muted">Atributo</th>
                  <th scope="col" className="p-5"><Link href={c.a.href} className="text-xl font-semibold text-teal hover:underline">{c.a.name}</Link></th>
                  <th scope="col" className="p-5"><Link href={c.b.href} className="text-xl font-semibold text-azure hover:underline">{c.b.name}</Link></th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.attribute} className="border-t border-line">
                    <th scope="row" className="p-5 align-top font-normal text-muted">{r.attribute}</th>
                    <td className="p-5 align-top">{r.a}</td>
                    <td className="p-5 align-top">{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {showReceptors && (
            <div className="mt-16 rounded-3xl border border-line bg-deep/40 p-5 md:p-10">
              <p className="eyebrow mb-6 text-teal">Visualización de receptores</p>
              <ReceptorVisualizer />
            </div>
          )}
        </div>
      </section>

      <div className="on-paper bg-paper text-slate-ink">
        <div className="container-x max-w-4xl space-y-14 py-20">
          {c.intro.slice(1).map((p, i) => <p key={i} className="text-lg leading-relaxed text-slate-ink/85">{p}</p>)}
          {c.sections.map((s, i) => (
            <section key={s.heading} aria-labelledby={`s-${i}`}>
              <h2 id={`s-${i}`} className={H2}>{s.heading}</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-ink/85">{s.body.map((p, j) => <p key={j}>{p}</p>)}</div>
              <InlineSources ids={s.refs} />
            </section>
          ))}
          <section aria-labelledby="no-dice" className="rounded-3xl border border-slate-ink/12 bg-white p-8">
            <h2 id="no-dice" className="text-2xl font-semibold tracking-tight">Lo que esta comparación no dice</h2>
            <ul className="mt-5 space-y-3">{c.caveats.map((x) => <li key={x} className="flex gap-3 leading-relaxed"><span className="font-mono text-teal-ink" aria-hidden>—</span>{x}</li>)}</ul>
          </section>
          <section aria-labelledby="faq">
            <h2 id="faq" className={H2}>Preguntas frecuentes</h2>
            <div className="mt-6"><FAQList items={c.faqs} /></div>
          </section>
          <Disclaimer />
          <References ids={c.references} />
          <RelatedLinks links={[c.a, c.b, ...c.related].map((l) => ("label" in l ? l : { label: l.name, href: l.href }))} />
        </div>
      </div>
    </>
  );
}
