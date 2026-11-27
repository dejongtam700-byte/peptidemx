# SEO-REPORT — PeptideMX

Fecha del informe: 27 de noviembre de 2026 · Idioma/mercado: es-MX / México

> **Resumen.** 51 URLs canónicas indexables, todas generadas estáticamente (SSG) y renderizadas en el servidor.
> Arquitectura de clusters temáticos (GLP-1 · moléculas · marcas · comparativas · regulación · fundamentos),
> metadatos únicos por página, JSON-LD validado sintácticamente, sitemap dinámico y política de indexación
> por entorno. El sitio queda **noindex por defecto** hasta configurar el dominio de producción.

---

## 1. Arquitectura del sitio

```
/                                    Portada (12 secciones)
├── /glp-1                           Pilar GLP-1 / incretinas
├── /peptidos                        Pilar · catálogo (filtro por categoría + orden A–Z / evidencia)
│   ├── /semaglutida  /tirzepatida  /retatrutida
│   └── /bpc-157  /tb-500  /ghk-cu  /ipamorelina  /cjc-1295
├── /medicamentos                    Marcas ↔ principios activos
│   └── /ozempic  /wegovy  /rybelsus  /mounjaro  /zepbound
├── /comparativas
│   └── /semaglutida-vs-tirzepatida  /tirzepatida-vs-retatrutida  /ozempic-vs-mounjaro
│       /ozempic-vs-wegovy  /glp-1-gip-glucagon  /bpc-157-vs-tb-500  /cjc-1295-e-ipamorelina
├── /investigacion   /seguridad   /regulacion-mexico
├── /blog                            12 artículos publicados
│   └── /[slug]
├── /glosario
├── /nosotros  /contacto
├── /politica-editorial  /metodologia  /fuentes  /correcciones  /transparencia
├── /aviso-legal  /privacidad
└── /buscar                          (noindex, follow — búsqueda interna)
```

Profundidad máxima desde la portada: **2 clics** para todas las páginas (menú principal + mega menú + pie de página + enlaces contextuales).

## 2. Mapeo palabra clave → página

Tabla completa (una intención principal por URL, términos secundarios y riesgos de canibalización): **`docs/keyword-mapping.md`**.

Decisiones clave:

- **No hay páginas por variante ortográfica.** `GLP1`, `GLP 1`, `Semaglutide`, `BPC157`, `TB500`, `Ipamorelin`, etc. aparecen de forma natural en el texto, en “Nombres alternativos” y en el buscador; las URL variantes redirigen con **301** (`next.config.ts`).
- Los 30 temas del roadmap que coinciden con la intención de una página canónica (molécula, marca o comparativa) se **consolidan** con 301 en lugar de duplicarse.
- Las listas de palabras clave son candidatas de investigación, **no** volúmenes de búsqueda verificados.

## 3. Títulos, meta descriptions y canonicals

Generado a partir del build de producción con `NEXT_PUBLIC_SITE_URL=https://www.ejemplo.mx` (dominio de ejemplo; sustituir por el real).
Regenerar con `BASE=http://localhost:3000 node scripts/seo-inventory.mjs > docs/seo-inventory.md`.

| URL | Título | Meta description | Canonical |
|---|---|---|---|
| `/` | Péptidos y GLP-1 en México \| PeptideMX | Conoce la ciencia de los péptidos, GLP-1, semaglutida, tirzepatida y retatrutida. Información científica y regulación sanitaria en México. | https://www.ejemplo.mx |
| `/glp-1` | GLP-1: qué es, cómo funciona y agonistas en México \| PeptideMX | Qué es GLP-1 (GLP1), la hormona intestinal y su receptor, el efecto incretina, cómo actúan los agonistas GLP-1, su relación con diabetes, obesidad y apetito, y su regulación en México. | https://www.ejemplo.mx/glp-1 |
| `/peptidos` | Péptidos: catálogo científico y niveles de evidencia \| PeptideMX | Catálogo educativo de péptidos en México: semaglutida, tirzepatida, retatrutida, BPC-157, TB-500, GHK-Cu, ipamorelina y CJC-1295, con su nivel de evidencia y estado regulatorio. | https://www.ejemplo.mx/peptidos |
| `/medicamentos` | Medicamentos GLP-1: marcas y principios activos \| PeptideMX | Relación entre marcas y principios activos: Ozempic, Wegovy y Rybelsus (semaglutida); Mounjaro y Zepbound (tirzepatida). Indicaciones, fabricantes y situación en México. | https://www.ejemplo.mx/medicamentos |
| `/comparativas` | Comparativas: semaglutida, tirzepatida y más \| PeptideMX | Comparaciones educativas y equilibradas: semaglutida vs. tirzepatida, tirzepatida vs. retatrutida, Ozempic vs. Mounjaro, Ozempic vs. Wegovy, GLP-1/GIP/glucagón, BPC-157 vs. TB-500 y más. | https://www.ejemplo.mx/comparativas |
| `/investigacion` | Investigación de péptidos y biotecnología \| PeptideMX | Cómo avanza la investigación de péptidos y biotecnología: investigación preclínica, endocrina y clínica, fases de los ensayos y estado actual de cada molécula del catálogo. | https://www.ejemplo.mx/investigacion |
| `/seguridad` | Seguridad de medicamentos GLP-1 y péptidos \| PeptideMX | Seguridad de medicamentos GLP-1, riesgos de productos falsificados y no autorizados, diferencias entre medicamentos y sustancias experimentales, y farmacovigilancia en México. | https://www.ejemplo.mx/seguridad |
| `/regulacion-mexico` | Regulación de péptidos y GLP-1 en México: COFEPRIS \| PeptideMX | Cómo se regulan los medicamentos y péptidos en México: COFEPRIS, registro sanitario, publicidad de medicamentos, ensayos clínicos y estado regulatorio de cada molécula del catálogo. | https://www.ejemplo.mx/regulacion-mexico |
| `/blog` | Blog científico sobre péptidos, GLP-1 y regulación \| PeptideMX | Artículos educativos con referencias sobre péptidos, agonistas GLP-1, ensayos clínicos, COFEPRIS, registros sanitarios y cómo evaluar información científica en México. | https://www.ejemplo.mx/blog |
| `/glosario` | Glosario de péptidos, GLP-1 y regulación \| PeptideMX | Definiciones claras de términos científicos y regulatorios: agonista, incretinas, GLP-1, GIP, DAC, vida media, registro sanitario, farmacovigilancia y más. | https://www.ejemplo.mx/glosario |
| `/nosotros` | Nosotros: quiénes somos y cómo trabajamos \| PeptideMX | PeptideMX es una plataforma independiente de información científica sobre péptidos y GLP-1 para México. Conoce nuestra misión, nuestro equipo editorial y nuestros límites. | https://www.ejemplo.mx/nosotros |
| `/contacto` | Contacto \| PeptideMX | Contacta a PeptideMX por WhatsApp (+52 414 123 8278) para información general sobre el sitio, correcciones o colaboraciones. No atendemos consultas médicas ni ventas. | https://www.ejemplo.mx/contacto |
| `/politica-editorial` | Política editorial \| PeptideMX | Principios editoriales de PeptideMX: independencia, verificación de fuentes, separación entre información y promoción, y criterios para publicar contenido de salud. | https://www.ejemplo.mx/politica-editorial |
| `/metodologia` | Metodología científica \| PeptideMX | Cómo PeptideMX evalúa la evidencia científica: jerarquía de fuentes, niveles de evidencia, tratamiento de resultados preliminares y criterios regulatorios. | https://www.ejemplo.mx/metodologia |
| `/fuentes` | Fuentes y referencias \| PeptideMX | Todas las fuentes que cita PeptideMX: COFEPRIS, Secretaría de Salud, FDA, EMA, ClinicalTrials.gov y artículos científicos revisados por pares. | https://www.ejemplo.mx/fuentes |
| `/correcciones` | Política de correcciones \| PeptideMX | Cómo reportar un error en PeptideMX y cómo corregimos y registramos los cambios en contenidos científicos y regulatorios. | https://www.ejemplo.mx/correcciones |
| `/transparencia` | Transparencia \| PeptideMX | Qué es y qué no es PeptideMX: financiamiento, ausencia de venta, uso de inteligencia artificial en la redacción, revisión médica y limitaciones conocidas. | https://www.ejemplo.mx/transparencia |
| `/aviso-legal` | Aviso legal \| PeptideMX | Condiciones de uso del sitio PeptideMX: naturaleza informativa del contenido, marcas de terceros, responsabilidad y enlaces externos. | https://www.ejemplo.mx/aviso-legal |
| `/privacidad` | Aviso de privacidad \| PeptideMX | Aviso de privacidad de PeptideMX: qué datos se recopilan, analítica opcional con consentimiento, ausencia de datos de salud y derechos ARCO. | https://www.ejemplo.mx/privacidad |
| `/peptidos/semaglutida` | Semaglutida: qué es, mecanismo y seguridad \| PeptideMX | Qué es la semaglutida, cómo actúa sobre el receptor GLP-1, qué demostraron los ensayos STEP, SUSTAIN y SELECT, sus efectos secundarios y su situación regulatoria en México. | https://www.ejemplo.mx/peptidos/semaglutida |
| `/peptidos/tirzepatida` | Tirzepatida: qué es, investigación y seguridad \| PeptideMX | Tirzepatida explicada: agonista dual GIP/GLP-1, resultados de SURPASS y SURMOUNT, efectos secundarios, diferencias con semaglutida y situación de Mounjaro en México. | https://www.ejemplo.mx/peptidos/tirzepatida |
| `/peptidos/retatrutida` | Retatrutida: qué es y estado de los estudios clínicos \| PeptideMX | Retatrutida (LY3437943), agonista triple GIP/GLP-1/glucagón: qué es, resultados de fase 2, programa TRIUMPH de fase 3, efectos adversos investigados y por qué no está aprobada en México. | https://www.ejemplo.mx/peptidos/retatrutida |
| `/peptidos/bpc-157` | BPC-157: qué es, evidencia científica y seguridad \| PeptideMX | Qué es BPC-157, qué se ha estudiado en modelos animales, por qué la evidencia en humanos es insuficiente, consideraciones de seguridad y su situación regulatoria en México. | https://www.ejemplo.mx/peptidos/bpc-157 |
| `/peptidos/tb-500` | TB-500 y timosina beta-4: qué son y evidencia \| PeptideMX | Qué es TB-500, su relación con la timosina beta-4, por qué no son intercambiables, qué se ha investigado sobre reparación tisular y su situación regulatoria en México. | https://www.ejemplo.mx/peptidos/tb-500 |
| `/peptidos/ghk-cu` | GHK-Cu (péptido de cobre): qué es e investigación \| PeptideMX | GHK-Cu o tripéptido de cobre: qué es, qué estudió la investigación dermatológica y cosmética, límites de la evidencia y diferencia entre un cosmético tópico y un medicamento. | https://www.ejemplo.mx/peptidos/ghk-cu |
| `/peptidos/ipamorelina` | Ipamorelina: qué es, receptor de grelina y evidencia \| PeptideMX | Qué es la ipamorelina, cómo actúa sobre el receptor de grelina y la hormona del crecimiento, qué mostró su investigación clínica y por qué no es un medicamento aprobado. | https://www.ejemplo.mx/peptidos/ipamorelina |
| `/peptidos/cjc-1295` | CJC-1295 con y sin DAC: qué es e investigación \| PeptideMX | Qué es CJC-1295, qué significa DAC, por qué “CJC-1295 sin DAC” es en realidad otra molécula (Mod GRF 1-29), qué mostraron los estudios en humanos y su situación regulatoria. | https://www.ejemplo.mx/peptidos/cjc-1295 |
| `/medicamentos/ozempic` | Ozempic: qué es, principio activo y regulación \| PeptideMX | Qué es Ozempic, por qué su principio activo es la semaglutida, para qué está aprobado, en qué se diferencia de Wegovy y cómo verificar un producto auténtico en México. | https://www.ejemplo.mx/medicamentos/ozempic |
| `/medicamentos/wegovy` | Wegovy: qué es, semaglutida y situación en México \| PeptideMX | Qué es Wegovy, su relación con la semaglutida y Ozempic, sus indicaciones aprobadas, la presentación oral y lo que se sabe de su autorización en México. | https://www.ejemplo.mx/medicamentos/wegovy |
| `/medicamentos/rybelsus` | Rybelsus: semaglutida oral, qué es y diferencias \| PeptideMX | Qué es Rybelsus, cómo funciona la semaglutida oral, en qué se diferencia de Ozempic y de Wegovy en tableta, y qué considerar sobre su regulación en México. | https://www.ejemplo.mx/medicamentos/rybelsus |
| `/medicamentos/mounjaro` | Mounjaro y tirzepatida: diferencias e información \| PeptideMX | Qué es Mounjaro, por qué su principio activo es la tirzepatida, cómo se clasifica como agonista dual GIP/GLP-1, sus indicaciones y su situación en México. | https://www.ejemplo.mx/medicamentos/mounjaro |
| `/medicamentos/zepbound` | Zepbound: qué es y diferencias con Mounjaro \| PeptideMX | Qué es Zepbound, por qué contiene el mismo principio activo que Mounjaro, cuáles son sus indicaciones aprobadas por la FDA y qué se sabe de su disponibilidad en México. | https://www.ejemplo.mx/medicamentos/zepbound |
| `/comparativas/semaglutida-vs-tirzepatida` | Semaglutida vs. tirzepatida: diferencias y estudios \| PeptideMX | Comparación educativa entre semaglutida y tirzepatida: receptores, estructura, ensayos de comparación directa SURPASS-2 y SURMOUNT-5, seguridad y marcas en México. | https://www.ejemplo.mx/comparativas/semaglutida-vs-tirzepatida |
| `/comparativas/tirzepatida-vs-retatrutida` | Tirzepatida vs. retatrutida: diferencias científicas \| PeptideMX | Diferencias entre tirzepatida (agonista dual GIP/GLP-1, aprobada) y retatrutida (agonista triple GIP/GLP-1/glucagón, en fase 3): receptores, evidencia y estado regulatorio. | https://www.ejemplo.mx/comparativas/tirzepatida-vs-retatrutida |
| `/comparativas/ozempic-vs-mounjaro` | Ozempic vs. Mounjaro: diferencias explicadas \| PeptideMX | Diferencias entre Ozempic (semaglutida) y Mounjaro (tirzepatida): principio activo, receptores, fabricante, indicaciones y lo que muestran los estudios de comparación. | https://www.ejemplo.mx/comparativas/ozempic-vs-mounjaro |
| `/comparativas/ozempic-vs-wegovy` | Diferencias entre Ozempic y Wegovy \| PeptideMX | Ozempic y Wegovy contienen semaglutida, pero difieren en dosis, indicaciones aprobadas y presentaciones. Comparación educativa con fuentes regulatorias. | https://www.ejemplo.mx/comparativas/ozempic-vs-wegovy |
| `/comparativas/glp-1-gip-glucagon` | GLP-1, GIP y glucagón: diferencias científicas \| PeptideMX | Qué son el GLP-1, el GIP y el glucagón, qué hacen sus receptores y cómo se relacionan con los agonistas simples, duales y triples en la investigación metabólica. | https://www.ejemplo.mx/comparativas/glp-1-gip-glucagon |
| `/comparativas/bpc-157-vs-tb-500` | BPC-157 vs. TB-500: diferencias y evidencia \| PeptideMX | Diferencias científicas entre BPC-157 y TB-500: origen, estructura, mecanismos propuestos, calidad de la evidencia y situación regulatoria. Sin recomendaciones de uso. | https://www.ejemplo.mx/comparativas/bpc-157-vs-tb-500 |
| `/comparativas/cjc-1295-e-ipamorelina` | CJC-1295 e ipamorelina: diferencias científicas \| PeptideMX | CJC-1295 (análogo de GHRH) e ipamorelina (agonista del receptor de grelina): mecanismos distintos sobre la hormona del crecimiento, evidencia disponible y estado regulatorio. | https://www.ejemplo.mx/comparativas/cjc-1295-e-ipamorelina |
| `/blog/que-es-cofepris` | Qué es COFEPRIS: funciones y qué regula en México \| PeptideMX | Qué es la COFEPRIS, qué productos regula, qué es un registro sanitario, cómo emite alertas sanitarias y cómo puedes reportar un producto o un efecto adverso en México. | https://www.ejemplo.mx/blog/que-es-cofepris |
| `/blog/que-significa-dac` | Qué significa DAC en péptidos (Drug Affinity Complex) \| PeptideMX | Qué es el DAC o Drug Affinity Complex, cómo prolonga la vida media de un péptido mediante la albúmina, por qué CJC-1295 con y sin DAC son moléculas distintas y cómo se compara con otras estrategias. | https://www.ejemplo.mx/blog/que-significa-dac |
| `/blog/que-son-los-agonistas-duales` | Agonistas duales GIP/GLP-1: qué son y cómo actúan \| PeptideMX | Qué es un agonista dual, por qué combinar los receptores de GIP y GLP-1, qué demostró la tirzepatida en sus ensayos y qué preguntas científicas siguen abiertas. | https://www.ejemplo.mx/blog/que-son-los-agonistas-duales |
| `/blog/que-son-los-agonistas-triples` | Agonistas triples GLP-1/GIP/glucagón: qué son \| PeptideMX | Qué es un agonista triple, por qué se incluye el receptor de glucagón, en qué fase está la retatrutida y por qué los resultados preliminares no equivalen a una aprobación. | https://www.ejemplo.mx/blog/que-son-los-agonistas-triples |
| `/blog/que-son-los-peptidos` | Qué son los péptidos: definición, tipos y ejemplos \| PeptideMX | Qué son los péptidos, cómo se forman a partir de aminoácidos, en qué se diferencian de las proteínas, cómo se clasifican y por qué son tan relevantes en la investigación biomédica. | https://www.ejemplo.mx/blog/que-son-los-peptidos |
| `/blog/como-funcionan-los-ensayos-clinicos` | Cómo funcionan los ensayos clínicos: fases y etapas \| PeptideMX | Qué es un ensayo clínico, qué se evalúa en cada fase, qué significa aleatorizado y doble ciego, qué es un resultado topline y por qué la aprobación en un país no implica la de otro. | https://www.ejemplo.mx/blog/como-funcionan-los-ensayos-clinicos |
| `/blog/como-identificar-informacion-cientifica-confiable` | Cómo identificar información científica confiable \| PeptideMX | Criterios prácticos para evaluar información sobre medicamentos y péptidos: fuentes, tipo de estudio, conflictos de interés, señales de alerta en redes sociales y cómo usar PubMed. | https://www.ejemplo.mx/blog/como-identificar-informacion-cientifica-confiable |
| `/blog/como-verificar-registro-sanitario` | Cómo verificar un registro sanitario en México \| PeptideMX | Guía paso a paso para verificar el registro sanitario de un medicamento en COFEPRIS, qué datos comparar en el empaque y qué señales indican un producto falsificado o no autorizado. | https://www.ejemplo.mx/blog/como-verificar-registro-sanitario |
| `/blog/diferencias-estudios-animales-humanos` | Estudios en animales vs. en humanos: diferencias \| PeptideMX | Por qué los resultados de estudios en animales y en células no garantizan eficacia ni seguridad en personas, cómo se clasifica la evidencia y cómo aplicar este criterio a péptidos como BPC-157 o TB-500. | https://www.ejemplo.mx/blog/diferencias-estudios-animales-humanos |
| `/blog/peptidos-proteinas-aminoacidos` | Péptidos, proteínas y aminoácidos: diferencias \| PeptideMX | Diferencias claras entre aminoácidos, péptidos y proteínas: tamaño, estructura, función y ejemplos. Incluye por qué un suplemento de aminoácidos no equivale a un péptido farmacológico. | https://www.ejemplo.mx/blog/peptidos-proteinas-aminoacidos |
| `/blog/peptidos-de-cobre-investigacion-cosmetica` | Péptidos de cobre en cosmética: evidencia y etiquetas \| PeptideMX | Qué son los péptidos de cobre y el Copper Tripeptide-1, qué estudió la investigación cosmética, cómo interpretar las afirmaciones de una crema y qué distingue a un cosmético de un medicamento en México. | https://www.ejemplo.mx/blog/peptidos-de-cobre-investigacion-cosmetica |
| `/blog/riesgos-medicamentos-no-autorizados` | Riesgos de medicamentos no autorizados y falsificados \| PeptideMX | Qué riesgos implican los medicamentos falsificados, los productos ‘para investigación’ y las sustancias experimentales vendidas en línea, con ejemplos de alertas sobre GLP-1 en México. | https://www.ejemplo.mx/blog/riesgos-medicamentos-no-autorizados |

Verificado por `scripts/check-links.mjs`: 0 títulos duplicados, 0 descripciones duplicadas, todos los títulos ≤ 65 caracteres, canonical autorreferente en las 51 URLs, exactamente un H1 por página, `og:image` en todas.

## 4. Estrategia de enlazado interno

- **Pilar → cluster:** `/glp-1` enlaza a semaglutida, tirzepatida, retatrutida, agonistas duales/triples, comparativa GLP-1/GIP/glucagón, las 5 marcas, regulación y seguridad.
- **Molécula ↔ marca:** cada molécula enlaza a sus marcas y viceversa (`relatedLinks`, “Marca → principio activo”).
- **Molécula → comparativas, seguridad, artículos:** bloque “Sigue explorando” con artículos (sólo publicados) y páginas relacionadas.
- **Artículos:** enlaces contextuales con anclas descriptivas dentro del MDX + recomendaciones automáticas por etiquetas compartidas (`getRelatedArticles`).
- **Fuentes:** cada bloque cita sus referencias con anclas `#ref-…` hacia la lista completa de la página.
- **Navegación rastreable:** el mega menú se renderiza en el HTML (oculto con CSS), pie de página con 4 columnas y migas de pan en todas las páginas internas.
- **Sin páginas huérfanas:** el rastreador de QA parte de `/` y alcanza las 51 URLs del sitemap.

## 5. Datos estructurados implementados

| Tipo | Dónde | Notas |
|---|---|---|
| `Organization` | Todas las páginas | Sin calificaciones, premios ni credenciales. `contactPoint` con el WhatsApp. |
| `WebSite` | Todas las páginas | Sin `SearchAction` (la búsqueda interna es noindex). |
| `BreadcrumbList` | Todas las páginas internas | Coincide con las migas visibles. |
| `Article` | Moléculas, marcas, comparativas, `/glp-1` | Autoría institucional (`Organization`), sin personas inventadas. |
| `BlogPosting` | Artículos publicados | `datePublished` / `dateModified` reales. |
| `FAQPage` | **No implementado (decisión deliberada)** | Desde 2023 Google limita los resultados enriquecidos de FAQ a sitios gubernamentales y de salud de autoridad reconocida. Las FAQs son visibles en HTML; activar el marcado sólo si cambia la elegibilidad. |
| `Product` / `Offer` / `Review` / `MedicalOrganization` | **No implementado** | Prohibido por la política del proyecto. |

Todos los bloques JSON-LD se validan como JSON en el QA. **Pendiente:** pasar 1 URL de cada tipo por el Rich Results Test y el Schema Markup Validator tras publicar en el dominio real.

## 6. Checklist técnico SEO

| Requisito | Estado | Implementación |
|---|---|---|
| sitemap.xml dinámico | ✅ | `app/sitemap.ts` ← `lib/routes.ts` (51 URLs, `lastModified` real) |
| robots.txt | ✅ | Producción: `Allow: /`, sitemap y host. Preview/dev: `Disallow: /` |
| Noindex en preview/staging | ✅ | Meta robots + `X-Robots-Tag` + robots.txt, controlado por `VERCEL_ENV` y `NEXT_PUBLIC_ALLOW_INDEXING` |
| Noindex en borradores y búsqueda interna | ✅ | Borradores no se generan en producción; `/buscar` → `noindex, follow` |
| Códigos HTTP correctos / 404 personalizado | ✅ | `app/not-found.tsx`, `dynamicParams = false` en rutas dinámicas |
| Redirecciones 301 | ✅ | 23 variantes + 17 consolidaciones del blog; sin cadenas ni bucles (verificado) |
| Canonical consistente | ✅ | Autorreferente, sin barra final (`trailingSlash: false`) |
| HTTPS + host preferido | ⚙️ | Vercel (HTTPS automático, HSTS en cabeceras); host preferido en Vercel Domains + `NEXT_PUBLIC_SITE_URL` |
| Sin dominio codificado | ✅ | `lib/env.ts` |
| HTML lang / og:locale | ✅ | `lang="es-MX"`, `og:locale=es_MX` |
| Hreflang | ➖ | No aplica: no existen versiones alternativas de idioma/región |
| Imagen social por página | ✅ | `/og?title=…` (1200×630) |
| Contenido principal renderizado en servidor | ✅ | SSG; WebGL decorativo con fallback SVG |
| Enlaces internos rotos | ✅ 0 | `npm run check:links` |
| Verificación Search Console / Bing | ⚙️ | Variables de entorno |
| Páginas falsas por ciudad | ✅ Ninguna | — |

### Resultados de QA (27/11/2026, build local)

- `next build`: OK, 60 rutas generadas. `tsc --noEmit`: 0 errores. `eslint .`: 0 errores, 0 advertencias.
- Rastreador interno: 51 páginas, 0 problemas.
- Sin desbordamiento horizontal a 390 px ni a 1440 px (páginas probadas: portada, catálogo, molécula, marca, comparativas, artículo, contacto, glosario, GLP-1).
- Mega menú, cajón móvil, búsqueda (incl. “glp1” → GLP-1, Enter → navegación), filtro del catálogo y enlace de WhatsApp probados con Playwright.
- Lighthouse 12.6 (móvil, simulado, servidor local sin CDN):

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO* | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 91 | 100 | 100 | 100 | 3.4 s | 0 | 80 ms |
| `/peptidos/tirzepatida` | 93 | 100 | 100 | 100 | 3.1 s | 0 | 130 ms |
| `/glp-1` | 92 | 100 | 100 | — | 3.3 s | 0 | 100 ms |
| `/blog/que-es-cofepris` | 95 | 100 | 100 | — | 2.9 s | 0 | 80 ms |

\* SEO medido en el build indexable (en modo noindex Lighthouse da 66 por diseño).
**LCP de laboratorio aún por encima de 2.5 s** con la simulación de 4G lenta en local (el elemento LCP es texto; el retraso es de renderizado). Medir en Vercel (CDN + HTTP/2 + Brotli) y con datos de campo de CrUX/Search Console; si persiste, considerar CSS crítico en línea o reducir el CSS global.

## 7. Roadmap de contenido (30 temas)

| # | Tema | Estado | URL | Intención |
|---|---|---|---|---|
| 1 | ¿Qué son los péptidos? | Publicado | /blog/que-son-los-peptidos | Informativa: definición de péptidos |
| 2 | ¿Qué es GLP-1 y cómo funciona? | Consolidado (301) | /blog/que-es-glp-1 → /glp-1 | Informativa: qué es GLP-1 |
| 3 | ¿Qué es la semaglutida? | Consolidado (301) | /blog/que-es-la-semaglutida → /peptidos/semaglutida | Informativa: qué es semaglutida |
| 4 | ¿Qué es la tirzepatida? | Consolidado (301) | /blog/que-es-la-tirzepatida → /peptidos/tirzepatida | Informativa: qué es tirzepatida |
| 5 | ¿Qué es la retatrutida? | Consolidado (301) | /blog/que-es-la-retatrutida → /peptidos/retatrutida | Informativa: qué es retatrutida |
| 6 | ¿Qué es Ozempic y cuál es su principio activo? | Consolidado (301) | /blog/que-es-ozempic → /medicamentos/ozempic | Informativa de marca: Ozempic |
| 7 | ¿Qué es Mounjaro y cómo se clasifica? | Consolidado (301) | /blog/que-es-mounjaro → /medicamentos/mounjaro | Informativa de marca: Mounjaro |
| 8 | ¿Qué es Wegovy? | Consolidado (301) | /blog/que-es-wegovy → /medicamentos/wegovy | Informativa de marca: Wegovy |
| 9 | ¿Qué es Rybelsus? | Consolidado (301) | /blog/que-es-rybelsus → /medicamentos/rybelsus | Informativa de marca: Rybelsus |
| 10 | ¿Qué es Zepbound? | Consolidado (301) | /blog/que-es-zepbound → /medicamentos/zepbound | Informativa de marca: Zepbound |
| 11 | Diferencias entre semaglutida y tirzepatida | Consolidado (301) | /blog/diferencias-semaglutida-tirzepatida → /comparativas/semaglutida-vs-tirzepatida | Comparativa |
| 12 | Diferencias entre tirzepatida y retatrutida | Consolidado (301) | /blog/diferencias-tirzepatida-retatrutida → /comparativas/tirzepatida-vs-retatrutida | Comparativa |
| 13 | ¿Qué son los agonistas duales? | Publicado | /blog/que-son-los-agonistas-duales | Informativa: concepto farmacológico |
| 14 | ¿Qué son los agonistas triples? | Publicado | /blog/que-son-los-agonistas-triples | Informativa: concepto farmacológico |
| 15 | GLP-1, GIP y glucagón: diferencias científicas | Consolidado (301) | /blog/glp-1-gip-glucagon → /comparativas/glp-1-gip-glucagon | Comparativa conceptual |
| 16 | ¿Qué es BPC-157? | Consolidado (301) | /blog/que-es-bpc-157 → /peptidos/bpc-157 | Informativa: BPC-157 |
| 17 | ¿Qué es TB-500? | Consolidado (301) | /blog/que-es-tb-500 → /peptidos/tb-500 | Informativa: TB-500 |
| 18 | ¿Qué es la timosina beta-4? | Borrador | — (no indexable) | Informativa: proteína endógena (diferenciada de TB-500) |
| 19 | ¿Qué es GHK-Cu? | Consolidado (301) | /blog/que-es-ghk-cu → /peptidos/ghk-cu | Informativa: GHK-Cu |
| 20 | Péptidos de cobre en investigación cosmética | Publicado | /blog/peptidos-de-cobre-investigacion-cosmetica | Informativa: cosmética y etiquetado |
| 21 | ¿Qué es la ipamorelina? | Consolidado (301) | /blog/que-es-la-ipamorelina → /peptidos/ipamorelina | Informativa: ipamorelina |
| 22 | ¿Qué es CJC-1295? | Consolidado (301) | /blog/que-es-cjc-1295 → /peptidos/cjc-1295 | Informativa: CJC-1295 |
| 23 | ¿Qué significa DAC en la investigación de péptidos? | Publicado | /blog/que-significa-dac | Informativa: concepto técnico |
| 24 | Diferencias entre péptidos, proteínas y aminoácidos | Publicado | /blog/peptidos-proteinas-aminoacidos | Informativa: bioquímica básica |
| 25 | Cómo funcionan los ensayos clínicos | Publicado | /blog/como-funcionan-los-ensayos-clinicos | Informativa: metodología |
| 26 | Diferencias entre estudios animales y humanos | Publicado | /blog/diferencias-estudios-animales-humanos | Informativa: metodología |
| 27 | ¿Qué es COFEPRIS? | Publicado | /blog/que-es-cofepris | Informativa: institución reguladora |
| 28 | Cómo verificar un registro sanitario en México | Publicado | /blog/como-verificar-registro-sanitario | Transaccional-informativa: procedimiento |
| 29 | Riesgos de los medicamentos no autorizados | Publicado | /blog/riesgos-medicamentos-no-autorizados | Informativa: seguridad |
| 30 | Cómo identificar información científica confiable | Publicado | /blog/como-identificar-informacion-cientifica-confiable | Informativa: alfabetización científica |
Resumen: **12 publicados**, **17 consolidados** en páginas canónicas, **1 borrador** (“¿Qué es la timosina beta-4?”: pendiente de diferenciar su intención frente a `/peptidos/tb-500`).

## 8. Verificaciones pendientes antes del lanzamiento

**Obligatorias (contenido de salud — YMYL):**

1. **Revisión médica real.** Ningún contenido tiene revisor médico asignado; así se indica en cada artículo y en `/transparencia`. Recomendado: médico/a o QFB con cédula profesional verificable en el Registro Nacional de Profesionistas. Añadir `reviewer` en el frontmatter sólo con datos reales.
2. **Verificar cada referencia** de `content/references.ts`. Los artículos de revistas enlazan a búsquedas exactas por título en PubMed (no se escribieron DOIs a mano para evitar errores); confirmar que cada búsqueda devuelve el artículo correcto y, opcionalmente, sustituir por DOI/PMID.
3. **Estado regulatorio en México** contra el buscador de COFEPRIS (no se publican números de registro):
   - Ozempic, Rybelsus, Wegovy inyectable y Wegovy tabletas 25 mg (aprobación comunicada por Novo Nordisk en agosto de 2026 — fuente de prensa/comunicado).
   - Mounjaro e indicaciones autorizadas en México (fuentes secundarias no coinciden en el año ni en las indicaciones; la página remite a la IPP aprobada).
   - Ausencia de registro de Zepbound en México.
4. **Retatrutida:** los resultados TRIUMPH citados proceden de recopilaciones secundarias de comunicados del patrocinador; sustituir por los comunicados oficiales de Eli Lilly o las publicaciones revisadas por pares. Revisar si ya hubo solicitud regulatoria (se reportaba prevista para el primer trimestre de 2027).
5. **Lista de FDA de sustancias con riesgos en preparaciones magistrales:** confirmar la versión vigente para BPC-157, ipamorelina, CJC-1295 y fragmentos de timosina β4.
6. **Lista de Prohibiciones de la AMA** vigente (categorías citadas: S0 para BPC-157; S2 para TB-500, GHS y análogos de GHRH).
7. **Regulación de cosméticos** (página GHK-Cu y artículo de péptidos de cobre): confirmar con la normativa vigente de COFEPRIS.
8. **Textos legales:** `/aviso-legal` y `/privacidad` son bases; completar responsable, domicilio, procedimiento ARCO y revisión por asesor legal (LFPDPPP).
9. **URLs de COFEPRIS:** el buscador público y la sección de alertas pueden cambiar de ruta; comprobar los enlaces.

**Técnicas:**

10. Configurar el dominio, `NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_ALLOW_INDEXING=true` sólo en Production.
11. Rich Results Test / Schema Validator en URLs reales.
12. Lighthouse y PageSpeed Insights en el dominio de producción (ver nota sobre LCP).
13. Probar en dispositivos reales iOS Safari y Android Chrome (la escena 3D sólo se activa en escritorio ≥1024 px).

## 9. Tareas SEO recomendadas tras el lanzamiento

1. Enviar el sitemap a Google Search Console y Bing Webmaster Tools; solicitar indexación de los pilares.
2. Semana 2–4: revisar el informe de Páginas (excluidas, “rastreada, no indexada”).
3. Mes 1–3: validar el mapeo de keywords con consultas reales de Search Console; ajustar títulos con CTR bajo.
4. Publicar el borrador de timosina β4 sólo si se define un ángulo diferenciado.
5. Ampliar el roadmap con temas detectados en Search Console (p. ej. orforglipron, farmacovigilancia práctica, cómo leer una ficha técnica).
6. Obtener enlaces de calidad: instituciones académicas, divulgación científica en español, medios de salud (sin compra de enlaces).
7. Revisión regulatoria mensual; actualizar `reviewedAt` sólo cuando haya cambios significativos.
8. Seguir el checklist de `docs/seo-reporting-checklist.md` (indexación, impresiones, clics, CTR, posiciones, errores de rastreo, CWV, enlaces rotos, metadatos duplicados, contenido por actualizar).
