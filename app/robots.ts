import type { MetadataRoute } from "next";
import { getSiteUrl, isIndexable } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) {
    // Preview, staging y desarrollo: no indexar nada.
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/search-index.json"] }],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
    host: getSiteUrl(),
  };
}
