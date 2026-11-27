import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { SearchPageClient } from "@/components/search/SearchPageClient";

// Resultados de búsqueda interna: nunca indexables.
export const metadata = buildMetadata({ title: "Buscar", description: "Busca moléculas, medicamentos, comparativas, artículos y términos en PeptideMX.", path: "/buscar", noindex: true });

export default function BuscarPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Buscar", path: "/buscar" }]} eyebrow="Búsqueda" title="Buscar en PeptideMX" />
      <section className="pb-28"><div className="container-x max-w-3xl"><Suspense><SearchPageClient /></Suspense></div></section>
    </>
  );
}
