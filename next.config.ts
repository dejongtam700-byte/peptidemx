import type { NextConfig } from "next";
import { consolidatedRedirects } from "./content/blog-roadmap";

const isProdDeploy = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";
const indexable = isProdDeploy && process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

/** Variantes ortográficas → URL canónica (301). No se crean páginas por variante. */
const variantRedirects = [
  ["/glp1", "/glp-1"], ["/glp-1-mexico", "/glp-1"], ["/peptides", "/peptidos"], ["/p%C3%A9ptidos", "/peptidos"],
  ["/peptidos/semaglutide", "/peptidos/semaglutida"], ["/peptidos/tirzepatide", "/peptidos/tirzepatida"], ["/peptidos/retatrutide", "/peptidos/retatrutida"],
  ["/peptidos/bpc157", "/peptidos/bpc-157"], ["/peptidos/tb500", "/peptidos/tb-500"], ["/peptidos/ghkcu", "/peptidos/ghk-cu"], ["/peptidos/ghk-copper", "/peptidos/ghk-cu"],
  ["/peptidos/ipamorelin", "/peptidos/ipamorelina"], ["/peptidos/cjc1295", "/peptidos/cjc-1295"],
  ["/medicamentos/semaglutida", "/peptidos/semaglutida"], ["/medicamentos/tirzepatida", "/peptidos/tirzepatida"],
  ["/comparativas/tirzepatida-vs-semaglutida", "/comparativas/semaglutida-vs-tirzepatida"], ["/comparativas/mounjaro-vs-ozempic", "/comparativas/ozempic-vs-mounjaro"],
  ["/comparativas/wegovy-vs-ozempic", "/comparativas/ozempic-vs-wegovy"], ["/comparativas/retatrutida-vs-tirzepatida", "/comparativas/tirzepatida-vs-retatrutida"],
  ["/regulacion", "/regulacion-mexico"], ["/cofepris", "/blog/que-es-cofepris"], ["/about", "/nosotros"], ["/contact", "/contacto"],
].map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: { formats: ["image/avif", "image/webp"] },
  experimental: { optimizePackageImports: ["lucide-react", "@react-three/drei"] },
  async redirects() {
    return [...variantRedirects, ...consolidatedRedirects.map(({ source, destination }) => ({ source, destination, statusCode: 301 as const }))];
  },
  async headers() {
    return [
      { source: "/:path*", headers: [...securityHeaders, ...(indexable ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }])] },
      { source: "/buscar", headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }] },
      { source: "/og", headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }] },
    ];
  },
};

export default nextConfig;
