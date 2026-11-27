const fmt = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const formatDate = (d: string) => fmt.format(new Date(`${d}T12:00:00Z`));

export function DateMeta({ publishedAt, reviewedAt, tone = "dark", label = "Última revisión editorial" }: { publishedAt: string; reviewedAt: string; tone?: "dark" | "light"; label?: string }) {
  const c = tone === "dark" ? "text-muted" : "text-slate-muted";
  return (
    <dl className={`eyebrow flex flex-wrap gap-x-6 gap-y-1 ${c}`}>
      <div className="flex gap-2"><dt>Publicado</dt><dd><time dateTime={publishedAt}>{formatDate(publishedAt)}</time></dd></div>
      <div className="flex gap-2"><dt>{label}</dt><dd><time dateTime={reviewedAt}>{formatDate(reviewedAt)}</time></dd></div>
    </dl>
  );
}
