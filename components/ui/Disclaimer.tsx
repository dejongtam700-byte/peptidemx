import { Info } from "lucide-react";

export function Disclaimer({ tone = "light", children }: { tone?: "light" | "dark"; children?: React.ReactNode }) {
  const c = tone === "light" ? "border-slate-ink/12 bg-white/60 text-slate-muted" : "border-line bg-deep/60 text-muted";
  return (
    <aside className={`flex gap-3 rounded-lg border p-4 text-sm leading-relaxed ${c}`} role="note">
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <p>
        {children ?? (
          <>Contenido educativo e informativo. No sustituye la consulta con un profesional de la salud ni constituye una recomendación de uso, compra o administración de ninguna sustancia.</>
        )}
      </p>
    </aside>
  );
}
