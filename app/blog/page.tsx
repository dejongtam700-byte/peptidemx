import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPublishedArticles } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { ArticleArt } from "@/components/illustrations/ArticleArt";
import { formatDate } from "@/components/ui/DateMeta";

export const metadata = buildMetadata({
  title: "Blog científico sobre péptidos, GLP-1 y regulación",
  description: "Artículos educativos con referencias sobre péptidos, agonistas GLP-1, ensayos clínicos, COFEPRIS, registros sanitarios y cómo evaluar información científica en México.",
  path: "/blog",
  ogEyebrow: "Biblioteca editorial",
});

export default function BlogPage() {
  const articles = getPublishedArticles();
  const cats = [...new Set(articles.map((a) => a.category))];
  const [lead, ...rest] = articles;
  return (
    <>
      <PageHero crumbs={[{ name: "Blog", path: "/blog" }]} eyebrow="Biblioteca editorial" title="Ciencia explicada, con sus fuentes a la vista." intro={<p>Artículos originales y referenciados. Publicamos sólo cuando un tema tiene información suficiente y verificada; las moléculas y marcas tienen su propia página de referencia.</p>} />
      <section className="pb-12">
        <div className="container-x">
          <Link href={`/blog/${lead.slug}`} className="group grid gap-10 rounded-3xl border border-line bg-deep/50 p-6 md:grid-cols-[1fr_1.1fr] md:p-10">
            <ArticleArt kind={lead.illustration} id="blog-lead" className="w-full" />
            <div className="self-center">
              <p className="eyebrow text-teal">{lead.category} · {lead.readingMinutes} min</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight group-hover:text-teal">{lead.title}</h2>
              <p className="mt-4 text-muted">{lead.description}</p>
            </div>
          </Link>
        </div>
      </section>
      <section className="pb-28">
        <div className="container-x space-y-16">
          {cats.map((c) => {
            const list = rest.filter((a) => a.category === c);
            if (!list.length) return null;
            return (
              <div key={c} className="grid gap-8 lg:grid-cols-[16rem_1fr]">
                <h2 className="eyebrow pt-2 text-muted">{c}</h2>
                <ol className="border-t border-line">
                  {list.map((a) => (
                    <li key={a.slug} className="border-b border-line">
                      <Link href={`/blog/${a.slug}`} className="group grid gap-3 py-7 md:grid-cols-[1fr_auto] md:gap-8">
                        <div>
                          <h3 className="text-2xl font-semibold leading-snug tracking-tight group-hover:text-teal">{a.title}</h3>
                          <p className="mt-2 max-w-3xl text-muted">{a.description}</p>
                        </div>
                        <div className="flex items-start gap-4 font-mono text-xs text-muted">
                          <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time><span>{a.readingMinutes} min</span><ArrowUpRight className="h-4 w-4 group-hover:text-teal" aria-hidden />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
