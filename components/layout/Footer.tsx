import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";
import { footerNav, siteConfig, whatsappUrl } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-abyss">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-9 w-9" />
              <span className="text-2xl font-semibold tracking-[-0.04em]">Peptide<span className="font-mono text-xl text-teal">MX</span></span>
            </div>
            <p className="mt-6 max-w-sm text-muted leading-relaxed">
              Plataforma independiente de información científica sobre péptidos, GLP-1 e investigación molecular, escrita para México.
            </p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-mono text-sm text-ink hover:text-teal">
              WhatsApp {siteConfig.whatsapp.display}<span className="sr-only"> (abre en una pestaña nueva)</span>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {footerNav.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <p className="eyebrow text-muted">{col.heading}</p>
                <ul className="mt-5 space-y-1">
                  {col.links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="inline-flex min-h-9 items-center text-[0.95rem] text-ink/80 transition-colors hover:text-teal">{l.label}</Link></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-20 select-none text-[clamp(4rem,15vw,15rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-ink/[0.04]" aria-hidden>PeptideMX</div>

        <div className="mt-6 grid gap-6 border-t border-line pt-8 text-sm text-muted md:grid-cols-[2fr_1fr]">
          <p className="max-w-3xl leading-relaxed">
            PeptideMX es un sitio educativo. No vende, fabrica, distribuye ni promociona medicamentos o sustancias, y no está afiliado a Novo Nordisk, Eli Lilly and Company ni a ninguna otra empresa farmacéutica. Las marcas mencionadas pertenecen a sus respectivos titulares y se citan con fines informativos. La información no sustituye la consulta con un profesional de la salud.
          </p>
          <p className="md:text-right">© {year} {siteConfig.name}. Contenido en español de México.</p>
        </div>
      </div>
    </footer>
  );
}
