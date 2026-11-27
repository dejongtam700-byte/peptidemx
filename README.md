# PeptideMX

Plataforma educativa de información científica sobre péptidos, GLP-1 e investigación molecular para México (es-MX).
Sitio **exclusivamente informativo**: sin tienda, carrito, pagos ni pedidos (ver `docs/COMMERCE-POLICY.md`).

## Stack

Next.js 16 (App Router, Server Components, SSG) · TypeScript · Tailwind CSS 4 · Framer Motion · React Three Fiber + Drei · Lucide · MDX (`next-mdx-remote/rsc` + `remark-gfm`) · Metadata API · `next/og`.

## Inicio rápido

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
BASE=http://localhost:3000 npm run check:links   # QA: enlaces, H1, title, description, canonical, og:image, JSON-LD
```

## Estructura

```
app/                      Rutas (App Router). Todo el contenido principal se renderiza en el servidor.
  peptidos/[slug]         8 perfiles moleculares (SSG)
  medicamentos/[slug]     5 páginas de referencia de marca (SSG)
  comparativas/[slug]     7 comparativas (SSG)
  blog/[slug]             Artículos MDX publicados (SSG). Borradores sólo en `npm run dev`.
  og/route.tsx            Imagen social dinámica 1200×630
  sitemap.ts, robots.ts   Generados desde lib/routes.ts y lib/env.ts
  search-index.json       Índice estático para el buscador (carga diferida)
components/
  three/                  Escena 3D (cargada en diferido, sólo en escritorio capaz) + fallback SVG
  interactive/            Visualizador de receptores, explorador comparativo, catálogo filtrable, mapa de evidencia
  layout/ ui/ search/ analytics/ illustrations/ mdx/
content/                  ← Fuente única de contenido editable
  molecules.ts            Base de datos de moléculas
  medications.ts          Marcas comerciales
  comparisons.ts          Comparativas
  references.ts           Registro central de fuentes (cada página cita IDs)
  glossary.ts             Glosario
  blog/*.mdx              Artículos (frontmatter: status, keyFindings, references, reviewer…)
  blog-roadmap.ts         Hoja de ruta de 30 temas y redirecciones de consolidación
lib/
  site.ts                 Configuración central (marca, WhatsApp, navegación)
  env.ts                  URL del sitio y política de indexación
  seo.ts jsonld.ts        Helpers de metadatos y datos estructurados
  routes.ts               Lista de URLs indexables (sitemap + QA)
docs/                     Mapeo de keywords, inventario SEO, política comercial, checklist de reporte
```

### Integrar un CMS en el futuro

Las páginas consumen funciones (`getMolecule`, `getPublishedArticles`, `getRefs`…) y tipos (`content/types.ts`), no archivos.
Para migrar a un CMS headless basta con reimplementar esas funciones para leer de la API manteniendo los mismos tipos;
las rutas, metadatos, sitemap y JSON-LD no cambian.

### Publicar un artículo

1. Crea `content/blog/mi-slug.mdx` con `status: draft`.
2. Cita fuentes con IDs de `content/references.ts` (añádelas allí si son nuevas).
3. Comprueba que la intención de búsqueda no la cubra ya otra página (`docs/keyword-mapping.md`).
4. Si hay revisión médica real, añade `reviewer: { name, credentials, url }` — nunca datos ficticios.
5. Cambia a `status: published`, actualiza `updatedAt` y ejecuta `npm run build` + `check:links`.

## Variables de entorno

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Dominio canónico (sin barra final). **No hay dominio codificado.** Fallback: `VERCEL_PROJECT_PRODUCTION_URL`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` sólo en producción con dominio verificado. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `524141238278` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Meta de verificación de Search Console |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Meta `msvalidate.01` de Bing Webmaster Tools |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 (sólo se carga tras consentimiento) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Analítica sin cookies (opcional) |

### Indexación

El sitio es **noindex por defecto**. Sólo se indexa cuando `NEXT_PUBLIC_ALLOW_INDEXING=true` **y** el despliegue es de producción
(`VERCEL_ENV=production`). En previews y staging: `robots.txt` con `Disallow: /`, `<meta name="robots" content="noindex, nofollow">`
y cabecera `X-Robots-Tag: noindex, nofollow`. La búsqueda interna (`/buscar`) es siempre `noindex, follow`.

## Despliegue en Vercel

1. Importa el repositorio en Vercel (framework detectado: Next.js).
2. En *Settings → Environment Variables*, entorno **Production**: `NEXT_PUBLIC_SITE_URL=https://<dominio-verificado>`, `NEXT_PUBLIC_ALLOW_INDEXING=true`, IDs de verificación y analítica.
3. En **Preview**: no definas `NEXT_PUBLIC_ALLOW_INDEXING` (quedan en noindex).
4. *Settings → Domains*: añade el dominio, elige el host preferido (p. ej. `www`) y configura la redirección del otro (Vercel aplica 308/301 y HTTPS automáticamente). Usa el mismo host en `NEXT_PUBLIC_SITE_URL`.
5. Tras el primer despliegue: verifica en Search Console y Bing, envía `https://<dominio>/sitemap.xml`.

## Privacidad y analítica

GA4 sólo se carga tras consentimiento, sin señales publicitarias, y recibe rutas generalizadas por sección (`/peptidos/*`), nunca la molécula consultada ni términos de búsqueda. Eventos: `nav_click`, `search_open`, `search_used`, `contact_click`, `catalog_filter`.

## Rendimiento y accesibilidad

- Contenido 100 % renderizado en servidor; la escena WebGL es decorativa, diferida (`requestIdleCallback`), limitada a pantallas ≥1024 px con hardware suficiente y pausada fuera de pantalla. Móviles y `Save-Data` reciben un SVG estático.
- Animaciones de aparición con CSS *scroll-driven* (sin JS) y soporte de `prefers-reduced-motion`.
- Fuentes Geist auto-alojadas (`next/font/local`); la monoespaciada no se precarga.
- Navegación por teclado, enlace “Saltar al contenido”, acordeones nativos `<details>`, objetivos táctiles ≥44 px.
