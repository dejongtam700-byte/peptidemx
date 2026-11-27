import Link from "next/link";
import { MoleculeGlyph } from "@/components/illustrations/MoleculeGlyph";

export const metadata = { title: "Página no encontrada", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-36 pb-28">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-teal">Error 404 · secuencia no encontrada</p>
          <h1 className="mt-6 text-headline font-semibold">Esta página no existe o cambió de dirección.</h1>
          <p className="mt-6 max-w-lg text-lg text-muted">Puede que la URL esté mal escrita o que el contenido se haya consolidado en otra página.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">Volver al inicio</Link>
            <Link href="/peptidos" className="btn btn-ghost">Catálogo de péptidos</Link>
            <Link href="/glosario" className="btn btn-ghost">Glosario</Link>
          </div>
        </div>
        <MoleculeGlyph id="404" residues={4} mod="ninguna" accent="mixed" className="mx-auto w-full max-w-md opacity-80" showLabels={false} title="Cadena peptídica incompleta" />
      </div>
    </section>
  );
}
