import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { slugify } from "./blog-slug";
export { slugify };

const DIR = path.join(process.cwd(), "content", "blog");

export type Illustration = "chain" | "receptor" | "copper" | "albumin" | "trial" | "shield" | "lens";

export interface ArticleMeta {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  status: "published" | "draft";
  category: string;
  tags: string[];
  illustration: Illustration;
  publishedAt: string;
  updatedAt: string;
  keyFindings: string[];
  references: string[];
  /** Revisor médico: sólo se completa con una persona real y verificada. */
  reviewer: { name: string; credentials: string; url?: string } | null;
  readingMinutes: number;
}

export interface Article extends ArticleMeta {
  content: string;
  toc: { id: string; text: string; level: 2 | 3 }[];
}


function parse(file: string): Article {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.mdx$/, "");
  const words = content.split(/\s+/).filter(Boolean).length;
  const toc = [...content.matchAll(/^(##|###)\s+(.+)$/gm)].map((m) => ({
    level: (m[1].length === 2 ? 2 : 3) as 2 | 3,
    text: m[2].trim(),
    id: slugify(m[2]),
  }));
  return {
    slug,
    title: data.title,
    seoTitle: data.seoTitle ?? data.title,
    description: data.description,
    status: data.status === "published" ? "published" : "draft",
    category: data.category,
    tags: data.tags ?? [],
    illustration: data.illustration ?? "chain",
    publishedAt: data.publishedAt,
    updatedAt: data.updatedAt ?? data.publishedAt,
    keyFindings: data.keyFindings ?? [],
    references: data.references ?? [],
    reviewer: data.reviewer ?? null,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    content,
    toc,
  };
}

let cache: Article[] | null = null;
function all(): Article[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(parse)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : a.title.localeCompare(b.title, "es")));
  return cache;
}

/** Los borradores sólo son visibles en desarrollo local. */
export const showDrafts = () => process.env.NODE_ENV === "development";

export function getPublishedArticles(): ArticleMeta[] {
  return all().filter((a) => a.status === "published");
}

export function getArticle(slug: string): Article | undefined {
  const a = all().find((x) => x.slug === slug);
  if (!a) return undefined;
  if (a.status !== "published" && !showDrafts()) return undefined;
  return a;
}

export function getArticleSlugs(): string[] {
  return all().filter((a) => a.status === "published" || showDrafts()).map((a) => a.slug);
}

export function getArticlesBySlugs(slugs: string[]): ArticleMeta[] {
  const pub = getPublishedArticles();
  return slugs.map((s) => pub.find((a) => a.slug === s)).filter(Boolean) as ArticleMeta[];
}

/** Recomendaciones por etiquetas compartidas. */
export function getRelatedArticles(slug: string, tags: string[], limit = 3): ArticleMeta[] {
  return getPublishedArticles()
    .filter((a) => a.slug !== slug)
    .map((a) => ({ a, score: a.tags.filter((t) => tags.includes(t)).length }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => x.a);
}

export function getArticlesByTag(tag: string, limit = 3) {
  return getPublishedArticles().filter((a) => a.tags.includes(tag)).slice(0, limit);
}
