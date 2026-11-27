import { siteConfig } from "./site";
import { absoluteUrl, getSiteUrl } from "./env";

type Crumb = { name: string; path: string };

const orgId = () => `${getSiteUrl()}/#organization`;
const siteId = () => `${getSiteUrl()}/#website`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId(),
    name: siteConfig.name,
    url: getSiteUrl(),
    logo: absoluteUrl("/icon.svg"),
    description: "Plataforma independiente de información científica sobre péptidos, GLP-1 e investigación molecular para México.",
    areaServed: { "@type": "Country", name: "México" },
    contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", telephone: "+52-414-123-8278", availableLanguage: ["es-MX"], areaServed: "MX" }],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": siteId(),
    name: siteConfig.name,
    url: getSiteUrl(),
    inLanguage: "es-MX",
    publisher: { "@id": orgId() },
  };
}

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  };
}

export function articleLd(opts: { type?: "Article" | "BlogPosting"; title: string; description: string; path: string; publishedAt: string; updatedAt: string; image?: string; section?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "Article",
    headline: opts.title.slice(0, 110),
    description: opts.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(opts.path) },
    url: absoluteUrl(opts.path),
    datePublished: opts.publishedAt,
    dateModified: opts.updatedAt,
    inLanguage: "es-MX",
    image: opts.image ? [absoluteUrl(opts.image)] : undefined,
    articleSection: opts.section,
    // Autoría institucional real: no se inventan personas.
    author: { "@type": "Organization", name: siteConfig.editorialTeam.name, url: absoluteUrl(siteConfig.editorialTeam.url) },
    publisher: { "@id": orgId(), "@type": "Organization", name: siteConfig.name, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") } },
  };
}
