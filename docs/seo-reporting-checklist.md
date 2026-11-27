# Checklist de reporte SEO técnico (mensual)

| Métrica | Fuente | Frecuencia | Umbral / acción |
|---|---|---|---|
| Páginas indexadas vs. sitemap (51) | Search Console → Páginas | Semanal (primeros 3 meses) | Investigar “Rastreada, no indexada” |
| Impresiones orgánicas | Search Console → Rendimiento | Mensual | Tendencia por cluster (GLP-1, moléculas, regulación) |
| Clics orgánicos | Search Console | Mensual | — |
| CTR por página | Search Console | Mensual | CTR bajo + posición alta → reescribir title/description |
| Posición media por consulta | Search Console | Mensual | Detectar canibalización (2 URLs para la misma consulta) |
| Errores de rastreo / 404 / 5xx | Search Console + Bing Webmaster Tools | Semanal | Corregir o redirigir con 301 |
| Core Web Vitals (campo) | Search Console → Experiencia | Mensual | LCP < 2.5 s, INP < 200 ms, CLS < 0.1 |
| Enlaces rotos | `npm run check:links` | Cada despliegue | 0 |
| Metadatos duplicados | `npm run check:links` | Cada despliegue | 0 |
| Datos estructurados | Search Console → Mejoras; Rich Results Test | Mensual | 0 errores |
| Contenido que requiere actualización | `reviewedAt` en `content/*.ts` y `updatedAt` en MDX | Trimestral | Páginas regulatorias > 90 días sin revisión |
| Estado regulatorio | COFEPRIS, FDA, EMA, ClinicalTrials.gov | Mensual | Actualizar retatrutida, Wegovy oral, Mounjaro |
