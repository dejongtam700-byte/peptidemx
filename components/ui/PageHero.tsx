import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({ crumbs, eyebrow, title, intro, children, aside }: { crumbs: Crumb[]; eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="grid-bg absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="glow-teal absolute -right-40 -top-40 -z-10 h-[40rem] w-[40rem]" aria-hidden />
      <div className={`container-x grid gap-12 ${aside ? "lg:grid-cols-[1.25fr_1fr] lg:items-center" : ""}`}>
        <div>
          <Breadcrumbs items={crumbs} />
          {eyebrow && <p className="eyebrow mt-10 text-teal">{eyebrow}</p>}
          <h1 className="mt-5 max-w-5xl text-headline font-semibold text-balance md:text-[clamp(2.5rem,1.4rem+3.6vw,4.75rem)]">{title}</h1>
          {intro && <div className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{intro}</div>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
