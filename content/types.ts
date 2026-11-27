export type CategoryKey = "metabolica" | "clinica" | "preclinica" | "celular" | "dermatologica" | "endocrina";

export type EvidenceLevel = "aprobado" | "fase-3" | "clinico-temprano" | "preclinico" | "cosmetico";

export interface FAQ { q: string; a: string }
export interface Block { heading: string; body: string[]; refs?: string[] }
export interface LinkRef { label: string; href: string }

export interface EvidenceTier {
  /** Formulaciones farmacéuticas aprobadas (por quién y para qué) */
  approved: string | null;
  /** Usos médicos establecidos */
  established: string | null;
  /** Investigación clínica en humanos */
  clinical: string | null;
  /** Evidencia preclínica (animal / in vitro) */
  preclinical: string | null;
  /** Afirmaciones que circulan sin respaldo suficiente */
  unverified: string[];
}

export interface Molecule {
  slug: string;
  name: string;
  h1: string;
  aliases: string[];
  category: string;
  categoryKey: CategoryKey;
  short: string;
  evidenceLevel: EvidenceLevel;
  researchStatus: string;
  regulatoryStatus: string;
  illustration: { residues: number; mod: "acido-graso" | "cobre" | "dac" | "acetil" | "ninguna"; accent: "teal" | "blue" | "mixed" };
  seo: { title: string; description: string };
  summary: string[];
  keyFacts: { label: string; value: string }[];
  classification: { label: string; value: string }[];
  nomenclature?: Block;
  mechanism: Block;
  research: Block[];
  evidence: EvidenceTier;
  limitations: string[];
  safety: Block;
  mexico: Block;
  faqs: FAQ[];
  references: string[];
  relatedArticles: string[];
  relatedLinks: LinkRef[];
  publishedAt: string;
  reviewedAt: string;
}
