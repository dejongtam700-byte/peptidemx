import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";
import { getSiteUrl, isIndexable } from "@/lib/env";
import { siteConfig } from "@/lib/site";

const GeistSans = localFont({ src: "./fonts/Geist-Variable.woff2", variable: "--font-geist-sans", display: "swap", weight: "100 900", preload: true });
// La fuente monoespaciada es decorativa (etiquetas): no se precarga para no competir con el LCP.
const GeistMono = localFont({ src: "./fonts/GeistMono-Regular.woff2", variable: "--font-geist-mono", display: "swap", weight: "400", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: "Péptidos y GLP-1 en México | PeptideMX", template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  openGraph: { locale: siteConfig.ogLocale, siteName: siteConfig.name, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#070D17",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
