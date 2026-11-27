"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SearchDialog } from "@/components/search/SearchDialog";
import { mainNav, type NavItem } from "@/lib/site";
import { track } from "@/lib/analytics";

function MegaPanel({ item, open, id, onNavigate }: { item: NavItem; open: boolean; id: string; onNavigate: () => void }) {
  if (!item.mega) return null;
  const { heading, links, feature } = item.mega;
  return (
    <div id={id} className={`absolute left-1/2 top-full w-[min(56rem,calc(100vw-2rem))] -translate-x-1/2 pt-4 transition-all duration-300 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
      <div className="grid grid-cols-[1fr_17rem] overflow-hidden rounded-2xl border border-line-strong bg-deep shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <div className="p-6">
          <p className="eyebrow text-muted">{heading}</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1">
            {links.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} onClick={() => { onNavigate(); track("nav_click", { area: "mega" }); }} className="group block rounded-lg p-3 transition-colors hover:bg-deep-2">
                  <span className="flex items-center gap-1.5 font-medium text-ink group-hover:text-teal">{l.label}</span>
                  {l.description && <span className="mt-0.5 block text-sm leading-snug text-muted">{l.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {feature && (
          <Link href={feature.href} onClick={onNavigate} className="group relative flex flex-col justify-end overflow-hidden border-l border-line bg-abyss p-6">
            <div className="glow-teal absolute -right-10 -top-10 h-56 w-56" aria-hidden />
            <p className="eyebrow relative text-teal">Destacado</p>
            <p className="relative mt-2 text-xl font-semibold leading-tight tracking-tight">{feature.label}</p>
            <p className="relative mt-2 text-sm text-muted">{feature.description}</p>
            <ArrowUpRight className="relative mt-4 h-5 w-5 text-teal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        )}
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenMenu(null);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); }
      if (e.key === "Escape") { setOpenMenu(null); setDrawer(false); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => { document.body.style.overflow = prev; };
  }, [drawer]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const enter = (label: string) => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpenMenu(label); };
  const leave = () => { closeTimer.current = setTimeout(() => setOpenMenu(null), 140); };

  const solid = scrolled || drawer || openMenu;

  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-abyss">Saltar al contenido</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500 ${solid ? "border-b border-line bg-abyss/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}>
        <div className="container-x flex h-[4.25rem] items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Navegación principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const panelId = `mega-${item.label}`;
                const open = openMenu === item.label;
                return (
                  <li key={item.label} className="relative" onMouseEnter={() => item.mega && enter(item.label)} onMouseLeave={() => item.mega && leave()}>
                    {item.mega ? (
                      <div className="flex items-center">
                        <Link href={item.href} className={`rounded-full py-2 pl-3.5 pr-1 text-[0.92rem] transition-colors ${isActive(item.href) ? "text-teal" : "text-ink/85 hover:text-ink"}`}>{item.label}</Link>
                        <button
                          type="button" aria-expanded={open} aria-controls={panelId} aria-label={`Mostrar submenú de ${item.label}`}
                          onClick={() => setOpenMenu(open ? null : item.label)}
                          className="grid h-8 w-7 place-items-center rounded-full text-ink/70 hover:text-ink"
                        >
                          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                        </button>
                        <MegaPanel item={item} open={open} id={panelId} onNavigate={() => setOpenMenu(null)} />
                      </div>
                    ) : (
                      <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={`block rounded-full px-3.5 py-2 text-[0.92rem] transition-colors ${isActive(item.href) ? "text-teal" : "text-ink/85 hover:text-ink"}`}>{item.label}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setSearch(true)} className="group flex h-11 items-center gap-2 rounded-full border border-line-strong px-3.5 text-sm text-muted transition-colors hover:border-teal hover:text-ink" aria-label="Buscar (Ctrl + K)">
              <Search className="h-4 w-4" aria-hidden />
              <span className="hidden xl:inline">Buscar</span>
              <kbd className="hidden rounded border border-line-strong px-1.5 font-mono text-[0.65rem] xl:inline">⌘K</kbd>
            </button>
            <button onClick={() => setDrawer(true)} className="grid h-11 w-11 place-items-center rounded-full border border-line-strong lg:hidden" aria-label="Abrir menú" aria-expanded={drawer} aria-controls="mobile-drawer">
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer móvil */}
      <div id="mobile-drawer" ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menú" className={`fixed inset-0 z-[65] overflow-hidden lg:hidden ${drawer ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-abyss/70 backdrop-blur-sm transition-opacity duration-300 ${drawer ? "opacity-100" : "opacity-0"}`} onClick={() => setDrawer(false)} />
        <div className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto border-l border-line bg-abyss transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${drawer ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex h-[4.25rem] items-center justify-between px-5">
            <Logo />
            <button onClick={() => setDrawer(false)} className="grid h-11 w-11 place-items-center rounded-full border border-line-strong" aria-label="Cerrar menú"><X className="h-5 w-5" aria-hidden /></button>
          </div>
          <nav aria-label="Navegación móvil" className="px-5 pb-10">
            <ul className="border-t border-line">
              {mainNav.map((item, i) => (
                <li key={item.label} className="border-b border-line">
                  {item.mega ? (
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer items-center justify-between text-2xl font-medium tracking-tight">
                        <span className="flex items-baseline gap-3"><span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>{item.label}</span>
                        <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden />
                      </summary>
                      <ul className="pb-4 pl-8">
                        <li><Link href={item.href} className="flex min-h-11 items-center text-teal">Ver todo {item.label}</Link></li>
                        {item.mega.links.map((l) => <li key={l.href + l.label}><Link href={l.href} className="flex min-h-11 items-center text-ink/85">{l.label}</Link></li>)}
                      </ul>
                    </details>
                  ) : (
                    <Link href={item.href} className="flex min-h-14 items-baseline gap-3 py-3 text-2xl font-medium tracking-tight">
                      <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>{item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <button onClick={() => { setDrawer(false); setSearch(true); }} className="btn btn-ghost mt-8 w-full justify-center"><Search className="h-4 w-4" aria-hidden />Buscar en el sitio</button>
          </nav>
        </div>
      </div>

      <SearchDialog open={search} onClose={() => setSearch(false)} />
    </>
  );
}
