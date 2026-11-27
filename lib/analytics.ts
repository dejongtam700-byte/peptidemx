"use client";

/**
 * Analítica respetuosa de la privacidad.
 * - GA4 se carga sólo con consentimiento explícito, sin señales publicitarias.
 * - Nunca se envían términos de búsqueda, moléculas consultadas ni datos de salud a GA4:
 *   las rutas se generalizan por sección (p. ej. /peptidos/semaglutida → /peptidos/*).
 */
export type EventName = "nav_click" | "search_open" | "search_used" | "contact_click" | "article_engaged" | "catalog_filter";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, opts?: { props?: Record<string, string | number> }) => void;
  }
}

export const CONSENT_KEY = "pmx-consent-v1";

export function getConsent(): "granted" | "denied" | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function sectionOf(pathname: string) {
  const seg = pathname.split("/").filter(Boolean);
  if (seg.length <= 1) return `/${seg[0] ?? ""}`;
  return `/${seg[0]}/*`;
}

/** Sólo parámetros no sensibles (sección, tipo de acción). */
export function track(event: EventName, params: Record<string, string | number> = {}) {
  const safe: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(params)) {
    if (["query", "q", "term", "molecule"].includes(k)) continue;
    safe[k] = v;
  }
  try {
    if (getConsent() === "granted") window.gtag?.("event", event, safe);
    window.plausible?.(event, { props: safe });
  } catch {
    /* sin analítica */
  }
}
