export function Toc({ items, tone = "light" }: { items: { id: string; text: string; level?: 2 | 3 }[]; tone?: "light" | "dark" }) {
  const muted = tone === "light" ? "text-slate-muted hover:text-slate-ink" : "text-muted hover:text-ink";
  return (
    <nav aria-label="Contenido de la página">
      <p className={`eyebrow ${tone === "light" ? "text-slate-muted" : "text-muted"}`}>En esta página</p>
      <ol className={`mt-4 space-y-1 border-l ${tone === "light" ? "border-slate-ink/12" : "border-line"}`}>
        {items.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`} className={`-ml-px block border-l border-transparent py-1.5 text-sm transition-colors hover:border-current ${t.level === 3 ? "pl-7" : "pl-4"} ${muted}`}>{t.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
