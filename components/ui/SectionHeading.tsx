export function SectionHeading({ index, eyebrow, title, intro, tone = "dark", className = "" }: { index?: string; eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; tone?: "dark" | "light"; className?: string }) {
  const muted = tone === "dark" ? "text-muted" : "text-slate-muted";
  const acc = tone === "dark" ? "text-teal" : "text-teal-ink";
  return (
    <div className={className}>
      <p className={`eyebrow flex items-center gap-3 ${acc}`}>
        {index && <span className={muted}>{index}</span>}
        {index && <span className={`h-px w-8 ${tone === "dark" ? "bg-line-strong" : "bg-slate-ink/20"}`} aria-hidden />}
        {eyebrow}
      </p>
      <h2 className="mt-5 text-headline font-semibold text-balance">{title}</h2>
      {intro && <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${muted}`}>{intro}</p>}
    </div>
  );
}
