import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Clock, UserRound, Stethoscope } from "lucide-react";
import { getArticle, getArticleSlugs, getRelatedArticles } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { articleLd } from "@/lib/jsonld";
import { mdxComponents } from "@/components/mdx/MdxComponents";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArticleArt } from "@/components/illustrations/ArticleArt";
import { DateMeta } from "@/components/ui/DateMeta";
import { Toc } from "@/components/ui/Toc";
import { References } from "@/components/ui/References";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { JsonLd } from "@/components/ui/JsonLd";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => getArticleSlugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return buildMetadata({ title: a.seoTitle, description: a.description, path: `/blog/${a.slug}`, type: "article", publishedTime: a.publishedAt, modifiedTime: a.updatedAt, noindex: a.status !== "published", ogEyebrow: a.category });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const path = `/blog/${a.slug}`;
  const related = getRelatedArticles(a.slug, a.tags, 3);
  return (
    <>
      {a.status === "published" && <JsonLd data={articleLd({ type: "BlogPosting", title: a.title, description: a.description, path, publishedAt: a.publishedAt, updatedAt: a.updatedAt, section: a.category })} />}
      <section className="relative isolate overflow-hidden pt-32 pb-14 md:pt-40">
        <div className="grid-bg absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: a.title.length > 48 ? `${a.title.slice(0, 46)}…` : a.title, path }]} />
            {a.status !== "published" && <p className="mt-8 inline-block rounded-full bg-amber px-3 py-1 text-sm font-semibold text-abyss">Borrador · no indexable · sólo visible en desarrollo</p>}
            <p className="eyebrow mt-10 text-teal">{a.category}</p>
            <h1 className="mt-5 text-headline font-semibold text-balance">{a.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{a.description}</p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
              <li className="flex items-center gap-2"><UserRound className="h-4 w-4" aria-hidden />Autoría: <Link href={siteConfig.editorialTeam.url} className="text-ink underline-offset-4 hover:underline">{siteConfig.editorialTeam.name}</Link></li>
              <li className="flex items-center gap-2"><Stethoscope className="h-4 w-4" aria-hidden />
                {a.reviewer ? <>Revisión médica: {a.reviewer.name}, {a.reviewer.credentials}</> : <>Revisión médica: <Link href="/transparencia" className="underline-offset-4 hover:underline">pendiente de asignar</Link></>}
              </li>
              <li className="flex items-center gap-2"><Clock className="h-4 w-4" aria-hidden />{a.readingMinutes} min de lectura</li>
            </ul>
            <div className="mt-5"><DateMeta publishedAt={a.publishedAt} reviewedAt={a.updatedAt} label="Última actualización" /></div>
          </div>
          <div className="rounded-3xl border border-line bg-deep/50 p-6"><ArticleArt kind={a.illustration} id={`art-${a.slug}`} className="w-full" /></div>
        </div>
      </section>

      <div className="on-paper bg-paper text-slate-ink">
        <div className="container-x grid gap-14 py-16 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,44rem)_1fr]">
          <aside className="hidden lg:block"><div className="sticky top-28"><Toc items={a.toc} /></div></aside>
          <article className="min-w-0">
            {a.keyFindings.length > 0 && (
              <section aria-labelledby="hallazgos" className="rounded-3xl bg-abyss p-7 text-ink md:p-9">
                <h2 id="hallazgos" className="eyebrow text-teal">Puntos clave</h2>
                <ul className="mt-5 space-y-3">
                  {a.keyFindings.map((k, i) => <li key={k} className="grid grid-cols-[2rem_1fr] leading-relaxed"><span className="font-mono text-sm text-teal">{i + 1}</span>{k}</li>)}
                </ul>
              </section>
            )}
            <details className="mt-8 rounded-2xl border border-slate-ink/12 bg-white p-5 lg:hidden">
              <summary className="cursor-pointer font-semibold">Tabla de contenido</summary>
              <div className="mt-4"><Toc items={a.toc} /></div>
            </details>
            <div className="prose-mx mt-10">
              <MDXRemote source={a.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
            </div>
            <div className="mt-14 space-y-14">
              <Disclaimer />
              {a.references.length > 0 && <References ids={a.references} />}
              <RelatedLinks articles={related} />
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
