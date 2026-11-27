import { Plus } from "lucide-react";
import type { FAQ as F } from "@/content/types";

/** Acordeón nativo (<details>) — funciona sin JavaScript y es accesible por teclado. */
export function FAQList({ items, tone = "light" }: { items: F[]; tone?: "light" | "dark" }) {
  const line = tone === "light" ? "border-slate-ink/12" : "border-line";
  const muted = tone === "light" ? "text-slate-muted" : "text-muted";
  return (
    <div className={`border-b ${line}`}>
      {items.map((f) => (
        <details key={f.q} className={`group border-t ${line}`}>
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left text-lg font-medium leading-snug tracking-tight">
            <span>{f.q}</span>
            <Plus className="mt-1 h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden />
          </summary>
          <p className={`max-w-3xl pb-6 leading-relaxed ${muted}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
