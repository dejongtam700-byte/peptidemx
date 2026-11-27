"use client";

import Script from "next/script";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONSENT_KEY, getConsent, sectionOf } from "@/lib/analytics";

const GA = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const PLAUSIBLE = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

export function Analytics() {
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  const [asked, setAsked] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const c = getConsent();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(c);
    setAsked(c !== null);
  }, []);

  useEffect(() => {
    if (consent === "granted" && window.gtag) {
      window.gtag("event", "page_view", { page_path: sectionOf(pathname), page_location: location.origin + sectionOf(pathname), content_group: sectionOf(pathname) });
    }
  }, [pathname, consent]);

  const decide = (v: "granted" | "denied") => {
    try { localStorage.setItem(CONSENT_KEY, v); } catch { /* almacenamiento no disponible */ }
    setConsent(v);
    setAsked(true);
  };

  return (
    <>
      {PLAUSIBLE && <Script defer data-domain={PLAUSIBLE} src="https://plausible.io/js/script.js" strategy="afterInteractive" />}
      {GA && consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
            gtag('js', new Date());
            gtag('config', '${GA}', { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
          `}</Script>
        </>
      )}
      {GA && !asked && (
        <div role="dialog" aria-live="polite" aria-label="Preferencias de privacidad" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-line-strong bg-deep/95 p-5 shadow-2xl backdrop-blur md:left-6 md:right-auto">
          <p className="text-sm leading-relaxed text-muted">
            Usamos analítica opcional para entender qué secciones se consultan. No enviamos búsquedas ni temas de salud que consultes, y no usamos publicidad. <Link href="/privacidad" className="text-teal underline">Aviso de privacidad</Link>.
          </p>
          <div className="mt-4 flex gap-3">
            <button onClick={() => decide("granted")} className="btn btn-primary !min-h-11 !px-5 !text-sm">Aceptar analítica</button>
            <button onClick={() => decide("denied")} className="btn btn-ghost !min-h-11 !px-5 !text-sm">Rechazar</button>
          </div>
        </div>
      )}
    </>
  );
}
