import { notFound } from "next/navigation";
import { Check, X as XIcon, AlertTriangle } from "lucide-react";
import { getMolecule, molecules } from "@/content/molecules";
import { buildMetadata } from "@/lib/seo";
import { articleLd } from "@/lib/jsonld";
import { getArticlesBySlugs } from "@/lib/blog";
import { PageHero } from "@/components/ui/PageHero";
import { MoleculeGlyph } from "@/components/illustrations/MoleculeGlyph";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import { DateMeta } from "@/components/ui/DateMeta";
import { Toc } from "@/components/ui/Toc";
import { FAQList } from "@/components/ui/FAQ";
import { References, InlineSources } from "@/components/ui/References";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { JsonLd } from "@/components/ui/JsonLd";
import type { Block } from "@/content/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return molecules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMolecule(slug);
  if (!m) return {};
  return buildMetadata({ title: m.seo.title, description: m.seo.description, path: `/peptidos/${m.slug}`, type: "article", publishedTime: m.publishedAt, modifiedTime: m.reviewedAt, ogEyebrow: m.category });
}

function Prose({ block, id }: { block: Block; id: string }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-tight">{block.heading}</h2>
      <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-slate-ink/85">{block.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      <InlineSources ids={block.refs} />
    </section>
  );
}

export default async function MoleculePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMolecule(slug);
  if (!m) notFound();
  const path = `/peptidos/${m.slug}`;
  const related = getArticlesBySlugs(m.relatedArticles);

  const toc = [
    { id: "resumen", text: "Resumen ejecutivo" },
    { id: "clasificacion", text: "Clasificación molecular" },
    ...(m.nomenclature ? [{ id: "nomenclatura", text: m.nomenclature.heading }] : []),
    { id: "mecanismo", text: "Mecanismo de acción" },
    { id: "investigacion", text: "Investigación científica" },
    { id: "evidencia", text: "Nivel de evidencia" },
    { id: "limitaciones", text: "Limitaciones de la evidencia" },
    { id: "seguridad", text: "Seguridad" },
    { id: "mexico", text: "Regulación en México" },
    { id: "faq", text: "Preguntas frecuentes" },
    { id: "referencias", text: "Referencias" },
  ];

  const tiers = [
    { k: "Formulaciones farmacéuticas aprobadas", v: m.evidence.approved },
    { k: "Usos médicos establecidos", v: m.evidence.established },
    { k: "Investigación clínica en humanos", v: m.evidence.clinical },
    { k: "Evidencia preclínica", v: m.evidence.preclinical },
  ];

  return (
    <>
      <JsonLd data={articleLd({ title: m.h1, description: m.seo.description, path, publishedAt: m.publishedAt, updatedAt: m.reviewedAt, section: m.category, image: `/og?title=${encodeURIComponent(m.seo.title)}` })} />
      <PageHero
        crumbs={[{ name: "Péptidos", path: "/peptidos" }, { name: m.name, path }]}
        eyebrow={m.category}
        title={m.h1}
        intro={<p>{m.short}</p>}
        aside={
          <div className="relative rounded-3xl border border-line bg-deep/50 p-4 backdrop-blur">
            <MoleculeGlyph id={`hero-${m.slug}`} residues={m.illustration.residues} mod={m.illustration.mod} accent={m.illustration.accent} modAt={m.slug === "tirzepatida" ? 0.5 : 0.82} className="w-full" title={`Ilustración científica simplificada de ${m.name}: ${m.illustration.residues} aminoácidos`} />
          </div>
        }
      >
        <div className="mt-8 flex flex-wrap items-center gap-4"><EvidenceBadge level={m.evidenceLevel} /></div>
        <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {m.keyFacts.map((f) => (
            <div key={f.label} className="bg-abyss p-4"><dt className="eyebrow !text-[0.6rem] text-muted">{f.label}</dt><dd className="mt-2 font-medium">{f.value}</dd></div>
          ))}
        </dl>
        <div className="mt-8"><DateMeta publishedAt={m.publishedAt} reviewedAt={m.reviewedAt} /></div>
      </PageHero>

      <div className="on-paper bg-paper text-slate-ink">
        <div className="container-x grid gap-14 py-20 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,46rem)_1fr]">
          <aside className="hidden lg:block"><div className="sticky top-28"><Toc items={toc} /></div></aside>
          <article className="min-w-0 space-y-16">
            <section aria-labelledby="resumen">
              <h2 id="resumen" className="scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight">Resumen ejecutivo</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-ink/85">{m.summary.map((p, i) => <p key={i}>{p}</p>)}</div>
            </section>

            <section aria-labelledby="clasificacion">
              <h2 id="clasificacion" className="scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight">Clasificación molecular</h2>
              <dl className="mt-6 divide-y divide-slate-ink/10 border-y border-slate-ink/10">
                {m.classification.map((c) => (
                  <div key={c.label} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6"><dt className="eyebrow !text-[0.65rem] pt-1 text-slate-muted">{c.label}</dt><dd>{c.value}</dd></div>
                ))}
              </dl>
              <h3 className="mt-10 text-lg font-semibold">Nombres alternativos</h3>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Nombres alternativos">
                {m.aliases.map((a) => <li key={a} className="rounded-full border border-slate-ink/15 bg-white px-3.5 py-1.5 font-mono text-sm">{a}</li>)}
              </ul>
            </section>

            {m.nomenclature && <Prose block={m.nomenclature} id="nomenclatura" />}
            <Prose block={m.mechanism} id="mecanismo" />

            <section aria-labelledby="investigacion">
              <h2 id="investigacion" className="scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight">Investigación científica</h2>
              <div className="mt-6 space-y-3">
                {m.research.map((r, i) => (
                  <details key={r.heading} open={i === 0} className="group rounded-2xl border border-slate-ink/10 bg-white">
                    <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-6 py-4">
                      <h3 className="text-lg font-semibold">{r.heading}</h3>
                      <span className="font-mono text-xs text-slate-muted group-open:hidden">Expandir</span>
                      <span className="hidden font-mono text-xs text-slate-muted group-open:inline">Contraer</span>
                    </summary>
                    <div className="space-y-4 px-6 pb-6 leading-relaxed text-slate-ink/85">
                      {r.body.map((p, j) => <p key={j}>{p}</p>)}
                      <InlineSources ids={r.refs} />
                    </div>
                  </details>
                ))}
              </div>
            </section>

            <section aria-labelledby="evidencia">
              <h2 id="evidencia" className="scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight">Nivel de evidencia</h2>
              <p className="mt-4 text-slate-muted">Distinguimos explícitamente entre lo aprobado, lo investigado en personas, lo observado en laboratorio y lo que circula sin respaldo.</p>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-slate-ink/10 bg-slate-ink/10 sm:grid-cols-2">
                {tiers.map((t) => (
                  <li key={t.k} className="bg-white p-5">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      {t.v ? <Check className="h-4 w-4 text-teal-ink" aria-hidden /> : <XIcon className="h-4 w-4 text-slate-muted" aria-hidden />}
                      {t.k}
                    </p>
                    <p className={`mt-2 text-sm leading-relaxed ${t.v ? "text-slate-ink/85" : "text-slate-muted"}`}>{t.v ?? "No existe."}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-2xl border border-amber/50 bg-amber/10 p-5">
                <p className="flex items-center gap-2 text-sm font-semibold"><AlertTriangle className="h-4 w-4 text-[#9a5b00]" aria-hidden />Afirmaciones no verificadas que circulan</p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-ink/85">
                  {m.evidence.unverified.map((u) => <li key={u} className="flex gap-2"><span aria-hidden>—</span>{u}</li>)}
                </ul>
              </div>
            </section>

            <section aria-labelledby="limitaciones">
              <h2 id="limitaciones" className="scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight">Limitaciones de la evidencia</h2>
              <ul className="mt-6 space-y-3">
                {m.limitations.map((l, i) => (
                  <li key={l} className="grid grid-cols-[2.5rem_1fr] gap-2 leading-relaxed text-slate-ink/85"><span className="font-mono text-sm text-teal-ink">{String(i + 1).padStart(2, "0")}</span>{l}</li>
                ))}
              </ul>
            </section>

            <div id="seguridad" className="scroll-mt-28"><Prose block={m.safety} id="seguridad-h" /></div>
            <div id="mexico" className="scroll-mt-28 rounded-3xl bg-abyss p-8 text-ink md:p-10">
              <p className="eyebrow text-teal">México · COFEPRIS</p>
              <h2 className="mt-3 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight">Regulación sanitaria en México</h2>
              <div className="mt-5 space-y-4 leading-relaxed text-ink/85">{m.mexico.body.map((p, i) => <p key={i}>{p}</p>)}</div>
              <InlineSources ids={m.mexico.refs} tone="dark" />
            </div>

            <section aria-labelledby="faq">
              <h2 id="faq" className="scroll-mt-28 text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-semibold tracking-tight">Preguntas frecuentes sobre {m.name.toLowerCase().startsWith("bpc") || m.name.startsWith("TB") || m.name.startsWith("GHK") || m.name.startsWith("CJC") ? m.name : m.name.toLowerCase()}</h2>
              <div className="mt-6"><FAQList items={m.faqs} /></div>
            </section>

            <Disclaimer />
            <References ids={m.references} />
            <RelatedLinks articles={related} links={m.relatedLinks} />
            <DateMeta publishedAt={m.publishedAt} reviewedAt={m.reviewedAt} tone="light" />
          </article>
        </div>
      </div>
    </>
  );
}
