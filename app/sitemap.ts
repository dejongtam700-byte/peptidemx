import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/env";
import { getIndexableRoutes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return getIndexableRoutes().map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
