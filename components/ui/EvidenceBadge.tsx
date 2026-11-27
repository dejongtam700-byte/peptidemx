import type { EvidenceLevel } from "@/content/types";
import { evidenceLabels } from "@/content/molecules";

const tone: Record<EvidenceLevel, string> = {
  aprobado: "border-teal/40 text-teal",
  "fase-3": "border-azure/50 text-azure",
  "clinico-temprano": "border-amber/40 text-amber",
  preclinico: "border-amber/40 text-amber",
  cosmetico: "border-line-strong text-muted",
};

export function EvidenceBadge({ level, short = false }: { level: EvidenceLevel; short?: boolean }) {
  const label = short ? evidenceLabels[level].split(" · ")[0] : evidenceLabels[level];
  return (
    <span className={`eyebrow inline-flex items-center gap-2 rounded-full border px-3 py-1 !text-[0.62rem] ${tone[level]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {label}
    </span>
  );
}
