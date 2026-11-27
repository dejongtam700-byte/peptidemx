import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ArticleMeta } from "@/lib/blog";
import type { LinkRef } from "@/content/types";

export function RelatedLinks({ articles = [], links: rawLinks = [], heading = "Sigue explorando" }: { articles?: ArticleMeta[]; links?: LinkRef[]; heading?: string }) {
  const links = rawLinks.filter((l, i, arr) => arr.findIndex((x) => x.href === l.href) === i);
  if (!articles.length && !links.length) return null;
  return (
    <section aria-labelledby="relacionado" className="border-t border-slate-ink/12 pt-12">
      <h2 id="relacionado" className="text-2xl font-semibold tracking-tight">{heading}</h2>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        {articles.length > 0 && (
          <div>
            <p className="eyebrow text-slate-muted">Artículos relacionados</p>
            <ul className="mt-3">
              {articles.map((a) => (
                <li key={a.slug} className="border-b border-slate-ink/10">
                  <Link href={`/blog/${a.slug}`} className="group flex items-start justify-between gap-4 py-4">
                    <span className="font-medium leading-snug group-hover:text-teal-ink">{a.title}</span>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-muted" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {links.length > 0 && (
          <div>
            <p className="eyebrow text-slate-muted">Páginas relacionadas</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {links.map((l) => (
                <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 items-center rounded-full border border-slate-ink/15 px-4 text-sm hover:border-teal-ink hover:text-teal-ink">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
