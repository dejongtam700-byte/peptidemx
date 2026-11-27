/** Resolución de URL y política de indexación. Nunca se codifica un dominio no verificado. */
function normalize(url: string) {
  const withProto = /^https?:\/\//.test(url) ? url : `https://${url}`;
  return withProto.replace(/\/+$/, "");
}

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return normalize(process.env.NEXT_PUBLIC_SITE_URL);
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return normalize(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (process.env.VERCEL_URL) return normalize(process.env.VERCEL_URL);
  return "http://localhost:3000";
}

/**
 * Se indexa sólo si: (a) el despliegue es de producción y (b) NEXT_PUBLIC_ALLOW_INDEXING === "true".
 * Los despliegues preview/development de Vercel siempre quedan en noindex.
 */
export function isIndexable(): boolean {
  const vercelEnv = process.env.VERCEL_ENV;
  const isProd = vercelEnv ? vercelEnv === "production" : process.env.NODE_ENV === "production";
  return isProd && process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
}

export function absoluteUrl(path = "/") {
  return `${getSiteUrl()}${path === "/" ? "" : path}`;
}
