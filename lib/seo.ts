import type { Metadata } from "next";
import { siteConfig } from "./site";
import { absoluteUrl, isIndexable } from "./env";

interface BuildMeta {
  title: string;
  description: string;
  path: string;
  /** Forzar noindex (borradores, búsqueda interna). */
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  ogEyebrow?: string;
  /** Si es true, el título no recibe el sufijo de marca (p. ej. la portada ya lo incluye). */
  absoluteTitle?: boolean;
}

export function ogImageUrl(title: string, eyebrow = "PeptideMX") {
  const p = new URLSearchParams({ title, eyebrow });
  return `/og?${p.toString()}`;
}

export function buildMetadata({ title, description, path, noindex, type = "website", publishedTime, modifiedTime, ogEyebrow, absoluteTitle }: BuildMeta): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const index = isIndexable() && !noindex;
  const image = ogImageUrl(title, ogEyebrow);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: !noindex ? false : true },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.ogLocale,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
