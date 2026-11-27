import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getMedication, medications } from "@/content/medications";
import { buildMetadata } from "@/lib/seo";
import { articleLd } from "@/lib/jsonld";
import { PageHero } from "@/components/ui/PageHero";
import { DateMeta } from "@/components/ui/DateMeta";
import { FAQList } from "@/components/ui/FAQ";
import { References, InlineSources } from "@/components/ui/References";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { JsonLd } from "@/components/ui/JsonLd";

export const dynamicParams = false;
export const generateStaticParams = () => medications.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMedication((await params).slug);
  if (!m) return {};
  return buildMetadata({ title: m.seo.title, description: m.seo.description, path: `/medicamentos/${m.slug}`, type: "article", publishedTime: m.publishedAt, modifiedTime: m.reviewedAt, ogEyebrow: `Principio activo: ${m.activeIngredient.name}` });
}

const H2 = "text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight";

export default async function MedicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const m = getMedication((await params).slug);
  if (!m) notFound();
  const path = `/medicamentos/${m.slug}`;
  return (
    <>
      <JsonLd data={articleLd({ title: m.h1, description: m.seo.description, path, publishedAt: m.publishedAt, updatedAt: m.reviewedAt, section: "Medicamentos" })} />
      <PageHero
        crumbs={[{ name: "Medicamentos", path: "/medicamentos" }, { name: m.brand, path }]}
        eyebrow="Referencia de marca · educativa"
        title={m.h1}
        intro={<p>{m.summary[0]}</p>}
        aside={
          <div className="rounded-3xl border border-line bg-deep/60 p-8">
            <p className="eyebrow text-muted">Marca → principio activo</p>
            <div className="mt-6 flex items-center gap-4">
              <span className="text-3xl font-semibold tracking-tight">{m.brand}</span>
              <ArrowRight className="h-5 w-5 text-teal" aria-hidden />
              <Link href={m.activeIngredient.href} className="text-3xl font-semibold tracking-tight text-teal underline-offset-4 hover:underline">{m.activeIngredient.name}</Link>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-6 text-sm">
              {m.facts.map((f) => <div key={f.label}><dt className="eyebrow !text-[0.6rem] text-muted">{f.label}</dt><dd className="mt-1.5 text-ink/90">{f.value}</dd></div>)}
            </dl>
          </div>
        }
      >
        <div className="mt-8"><DateMeta publishedAt={m.publishedAt} reviewedAt={m.reviewedAt} /></div>
      </PageHero>

      <div className="on-paper bg-paper text-slate-ink">
        <div className="container-x max-w-4xl space-y-16 py-20">
          <aside className="rounded-2xl border border-slate-ink/12 bg-white p-5 text-sm leading-relaxed text-slate-muted" role="note">
            PeptideMX no fabrica, distribuye ni está afiliado a {m.manufacturer}. {m.brand} es una marca registrada de su titular y se menciona exclusivamente con fines informativos.
          </aside>
          <section aria-labelledby="que-es">
            <h2 id="que-es" className={H2}>Qué es {m.brand}</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-ink/85">{m.summary.map((p, i) => <p key={i}>{p}</p>)}</div>
            <p className="mt-4">Vía de administración: <strong>{m.route}</strong>. Más detalle científico en el perfil de <Link href={m.activeIngredient.href} className="text-teal-ink underline">{m.activeIngredient.name.toLowerCase()}</Link>.</p>
          </section>
          <section aria-labelledby="indicaciones">
            <h2 id="indicaciones" className={H2}>Indicaciones aprobadas por agencia</h2>
            <p className="mt-4 text-slate-muted">Las indicaciones dependen de cada agencia regulatoria. Una aprobación en otro país no equivale a una autorización en México.</p>
            <ul className="mt-6 space-y-4">
              {m.indications.map((ind) => (
                <li key={ind.agency} className="rounded-2xl border border-slate-ink/10 bg-white p-6">
                  <h3 className="eyebrow text-teal-ink">{ind.agency}</h3>
                  <p className="mt-3 leading-relaxed">{ind.text}</p>
                  <InlineSources ids={ind.refs} />
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="mexico" className="rounded-3xl bg-abyss p-8 text-ink md:p-10">
            <p className="eyebrow text-teal">México · COFEPRIS</p>
            <h2 id="mexico" className={`mt-3 ${H2}`}>{m.brand} en México</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-ink/85">{m.mexico.body.map((p, i) => <p key={i}>{p}</p>)}</div>
            <InlineSources ids={m.mexico.refs} tone="dark" />
            <Link href="/blog/como-verificar-registro-sanitario" className="mt-6 inline-flex items-center gap-2 font-semibold text-teal">Cómo verificar un registro sanitario <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </section>
          <section aria-labelledby="diferencias">
            <h2 id="diferencias" className={H2}>Diferencias que conviene no confundir</h2>
            <ul className="mt-6 divide-y divide-slate-ink/10 border-y border-slate-ink/10">
              {m.distinctions.map((d) => <li key={d} className="py-4 leading-relaxed">{d}</li>)}
            </ul>
          </section>
          <section aria-labelledby="seguridad">
            <h2 id="seguridad" className={H2}>Seguridad</h2>
            <p className="mt-5 leading-relaxed text-slate-ink/85">{m.safetyNote} Consulta la información para prescribir vigente y a un profesional de la salud. Más contexto en <Link href="/seguridad" className="text-teal-ink underline">seguridad</Link>.</p>
          </section>
          <section aria-labelledby="faq">
            <h2 id="faq" className={H2}>Preguntas frecuentes</h2>
            <div className="mt-6"><FAQList items={m.faqs} /></div>
          </section>
          <Disclaimer />
          <References ids={m.references} />
          <RelatedLinks links={m.related} />
        </div>
      </div>
    </>
  );
}
