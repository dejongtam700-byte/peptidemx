import Link from "next/link";
import { PageHero } from "./PageHero";
import { DateMeta } from "./DateMeta";
import { References, InlineSources } from "./References";
import { Toc } from "./Toc";
import { slugify } from "@/lib/blog-slug";
import type { Crumb } from "./Breadcrumbs";

export interface ContentSection { heading: string; body: (string | { list: string[] } | { links: { label: string; href: string }[] })[]; refs?: string[] }

/** Plantilla para páginas institucionales y pilares de texto (fondo claro, TOC lateral). */
export function ContentPage({ crumbs, eyebrow, title, intro, sections, references, updated = "2026-11-27", children }: { crumbs: Crumb[]; eyebrow: string; title: string; intro: string; sections: ContentSection[]; references?: string[]; updated?: string; children?: React.ReactNode }) {
  const toc = sections.map((s) => ({ id: slugify(s.heading), text: s.heading }));
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={eyebrow} title={title} intro={<p>{intro}</p>}>
        <div className="mt-8"><DateMeta publishedAt={updated} reviewedAt={updated} label="Última actualización" /></div>
      </PageHero>
      {children}
      <div className="on-paper bg-paper text-slate-ink">
        <div className="container-x grid gap-14 py-20 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,46rem)_1fr]">
          <aside className="hidden lg:block"><div className="sticky top-28"><Toc items={toc} /></div></aside>
          <article className="min-w-0 space-y-14">
            {sections.map((s) => (
              <section key={s.heading} aria-labelledby={slugify(s.heading)}>
                <h2 id={slugify(s.heading)} className="scroll-mt-28 text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-semibold tracking-tight">{s.heading}</h2>
                <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-slate-ink/85">
                  {s.body.map((b, i) =>
                    typeof b === "string" ? <p key={i}>{b}</p>
                    : "list" in b ? <ul key={i} className="space-y-2">{b.list.map((x) => <li key={x} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-ink" aria-hidden />{x}</li>)}</ul>
                    : <ul key={i} className="flex flex-wrap gap-2">{b.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-flex min-h-10 items-center rounded-full border border-slate-ink/15 bg-white px-4 text-sm hover:border-teal-ink hover:text-teal-ink">{l.label}</Link></li>)}</ul>,
                  )}
                </div>
                <InlineSources ids={s.refs} />
              </section>
            ))}
            {references && references.length > 0 && <References ids={references} />}
          </article>
        </div>
      </div>
    </>
  );
}
