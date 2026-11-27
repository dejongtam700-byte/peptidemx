/**
 * Registro central de fuentes. Cada afirmación médica o regulatoria de las páginas
 * cita uno o más IDs de este archivo.
 *
 * Política de enlaces: para artículos de revistas se enlaza a una búsqueda exacta del título en PubMed
 * (estable y verificable) en lugar de un DOI escrito a mano, para no publicar identificadores erróneos.
 * Antes del lanzamiento cada entrada debe ser verificada por una persona (ver SEO-REPORT.md → Verificación pendiente).
 */
export type SourceType = "regulador-mx" | "regulador-intl" | "ensayo" | "revision" | "preclinico" | "base-datos" | "comunicado" | "norma";

export interface Reference {
  id: string;
  title: string;
  authors?: string;
  publisher: string;
  year?: number;
  url: string;
  type: SourceType;
  note?: string;
}

const pubmed = (title: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(`"${title}"[Title]`)}`;

export const sourceTypeLabel: Record<SourceType, string> = {
  "regulador-mx": "Autoridad sanitaria mexicana",
  "regulador-intl": "Agencia regulatoria internacional",
  ensayo: "Ensayo clínico en humanos",
  revision: "Revisión científica",
  preclinico: "Estudio preclínico",
  "base-datos": "Registro / base de datos",
  comunicado: "Comunicado o reporte secundario",
  norma: "Norma o ley mexicana",
};

const refs: Reference[] = [
  // ── Regulación México ─────────────────────────────────────────────
  { id: "cofepris", title: "Comisión Federal para la Protección contra Riesgos Sanitarios (COFEPRIS) — portal oficial", publisher: "Gobierno de México", url: "https://www.gob.mx/cofepris", type: "regulador-mx" },
  { id: "cofepris-registros", title: "Consulta pública de registros sanitarios de medicamentos", publisher: "COFEPRIS", url: "https://tramiteselectronicos02.cofepris.gob.mx/BuscadorPublicoRegistrosSanitarios/BusquedaRegistroSanitario.aspx", type: "base-datos", note: "La ruta del buscador puede cambiar; si el enlace falla, acceder desde gob.mx/cofepris." },
  { id: "cofepris-alertas", title: "Alertas sanitarias de COFEPRIS", publisher: "COFEPRIS", url: "https://www.gob.mx/cofepris/archivo/documentos", type: "regulador-mx", note: "Consultar las alertas vigentes por producto." },
  { id: "lgs", title: "Ley General de Salud (texto vigente)", publisher: "Cámara de Diputados del H. Congreso de la Unión", url: "https://www.diputados.gob.mx/LeyesBiblio/ref/lgs.htm", type: "norma" },
  { id: "nom-220", title: "NOM-220-SSA1-2016, Instalación y operación de la farmacovigilancia", publisher: "Diario Oficial de la Federación", year: 2017, url: "https://www.dof.gob.mx/nota_detalle.php?codigo=5490830&fecha=19/07/2017", type: "norma" },
  { id: "rlgs-publicidad", title: "Reglamento de la Ley General de Salud en Materia de Publicidad", publisher: "Cámara de Diputados", url: "https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LGS_MP.pdf", type: "norma" },
  { id: "ssa", title: "Secretaría de Salud — portal oficial", publisher: "Gobierno de México", url: "https://www.gob.mx/salud", type: "regulador-mx" },
  { id: "lilly-mx-tirzepatida-2026", title: "Cofepris alerta por venta ilegal de “tirzepatida” en México (incluye declaración de Eli Lilly como único titular del registro)", publisher: "Infobae México", year: 2026, url: "https://www.infobae.com/mexico/2026/02/19/cofepris-alerta-por-venta-ilegal-de-tirzepatida-en-mexico/", type: "comunicado", note: "Fuente periodística secundaria; contrastar con la alerta original de COFEPRIS." },
  { id: "novo-mx-wegovy-oral-2026", title: "Novo Nordisk obtiene en México la primera aprobación en América Latina para semaglutida oral 25 mg (Wegovy tabletas)", publisher: "PR Newswire / Novo Nordisk", year: 2026, url: "https://www.prnewswire.com/mx/comunicados-de-prensa/novo-nordisk-obtiene-en-mexico-la-primera-aprobacion-en-america-latina-para-semaglutida-oral-25-mg-wegovy-tabletas-marcando-una-nueva-era-en-el-manejo-oral-del-peso-302853426.html", type: "comunicado", note: "Comunicado del fabricante; no sustituye la consulta del registro en COFEPRIS." },
  { id: "expansion-wegovy-oral-2026", title: "México aprueba semaglutida oral de Novo Nordisk (Wegovy)", publisher: "Expansión", year: 2026, url: "https://expansion.mx/empresas/2026/08/17/mexico-aprueba-semaglutida-oral-novo-nordisk-wegovy", type: "comunicado" },

  // ── Reguladores internacionales ───────────────────────────────────
  { id: "fda-dailymed-ozempic", title: "Ozempic (semaglutide) — información de prescripción", publisher: "U.S. National Library of Medicine · DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=ozempic", type: "regulador-intl" },
  { id: "fda-dailymed-wegovy", title: "Wegovy (semaglutide) — información de prescripción", publisher: "U.S. National Library of Medicine · DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=wegovy", type: "regulador-intl" },
  { id: "fda-dailymed-rybelsus", title: "Rybelsus (semaglutide tablets) — información de prescripción", publisher: "U.S. National Library of Medicine · DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=rybelsus", type: "regulador-intl" },
  { id: "fda-dailymed-mounjaro", title: "Mounjaro (tirzepatide) — información de prescripción", publisher: "U.S. National Library of Medicine · DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=mounjaro", type: "regulador-intl" },
  { id: "fda-dailymed-zepbound", title: "Zepbound (tirzepatide) — información de prescripción", publisher: "U.S. National Library of Medicine · DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=zepbound", type: "regulador-intl" },
  { id: "ema-ozempic", title: "Ozempic — European public assessment report (EPAR)", publisher: "European Medicines Agency", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/ozempic", type: "regulador-intl" },
  { id: "ema-wegovy", title: "Wegovy — European public assessment report (EPAR)", publisher: "European Medicines Agency", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/wegovy", type: "regulador-intl" },
  { id: "ema-rybelsus", title: "Rybelsus — European public assessment report (EPAR)", publisher: "European Medicines Agency", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/rybelsus", type: "regulador-intl" },
  { id: "ema-mounjaro", title: "Mounjaro — European public assessment report (EPAR)", publisher: "European Medicines Agency", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/mounjaro", type: "regulador-intl" },
  { id: "fda-glp1-unapproved", title: "FDA’s Concerns with Unapproved GLP-1 Drugs Used for Weight Loss", publisher: "U.S. Food and Drug Administration", url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss", type: "regulador-intl" },
  { id: "fda-compounding-risks", title: "Certain Bulk Drug Substances for Use in Compounding that May Present Significant Safety Risks", publisher: "U.S. Food and Drug Administration", url: "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks", type: "regulador-intl", note: "Incluye BPC-157, ipamorelina, CJC-1295 y fragmentos de timosina β4 entre las sustancias evaluadas; revisar la versión vigente." },
  { id: "fda-wegovy-pill-2025", title: "FDA approves Wegovy pill as first oral GLP-1 for weight loss (cobertura de la aprobación del 22 de diciembre de 2025)", publisher: "Becker’s Hospital Review", year: 2025, url: "https://www.beckershospitalreview.com/pharmacy/fda-approves-wegovy-pill-as-1st-oral-glp-1-for-weight-loss", type: "comunicado" },
  { id: "fda-orforglipron-2026", title: "FDA approves Lilly’s oral GLP-1 orforglipron for obesity", publisher: "AJMC", year: 2026, url: "https://www.ajmc.com/view/fda-approves-lilly-s-oral-glp-1-orforglipron-for-obesity", type: "comunicado" },
  { id: "wada-list", title: "Lista de Prohibiciones de la Agencia Mundial Antidopaje", publisher: "World Anti-Doping Agency (WADA/AMA)", url: "https://www.wada-ama.org/en/prohibited-list", type: "regulador-intl" },

  // ── Registros de ensayos ──────────────────────────────────────────
  { id: "ctgov-retatrutide", title: "Estudios registrados de retatrutida (LY3437943)", publisher: "ClinicalTrials.gov", url: "https://clinicaltrials.gov/search?intr=retatrutide", type: "base-datos" },
  { id: "ctgov-triumph1", title: "A Study of Retatrutide (LY3437943) in Participants Who Have Obesity or Overweight (TRIUMPH-1) — NCT05929066", publisher: "ClinicalTrials.gov", url: "https://clinicaltrials.gov/study/NCT05929066", type: "base-datos" },
  { id: "ctgov-triumph2", title: "A Study of Retatrutide (LY3437943) in Participants With Type 2 Diabetes Mellitus Who Have Obesity or Overweight (TRIUMPH-2) — NCT05929079", publisher: "ClinicalTrials.gov", url: "https://clinicaltrials.gov/study/NCT05929079", type: "base-datos" },
  { id: "ctgov-about", title: "Learn About Clinical Studies", publisher: "ClinicalTrials.gov · NIH", url: "https://clinicaltrials.gov/study-basics/learn-about-studies", type: "base-datos" },

  // ── GLP-1 fisiología ──────────────────────────────────────────────
  { id: "drucker-2018", title: "Mechanisms of Action and Therapeutic Application of Glucagon-like Peptide-1", authors: "Drucker DJ", publisher: "Cell Metabolism", year: 2018, url: pubmed("Mechanisms of Action and Therapeutic Application of Glucagon-like Peptide-1"), type: "revision" },
  { id: "holst-2007", title: "The physiology of glucagon-like peptide 1", authors: "Holst JJ", publisher: "Physiological Reviews", year: 2007, url: pubmed("The physiology of glucagon-like peptide 1"), type: "revision" },
  { id: "nauck-2018", title: "Incretin hormones: Their role in health and disease", authors: "Nauck MA, Meier JJ", publisher: "Diabetes, Obesity and Metabolism", year: 2018, url: pubmed("Incretin hormones: Their role in health and disease"), type: "revision" },

  { id: "fda-exenatide-2005", title: "Byetta (exenatide) — historial de aprobación, Drugs@FDA", publisher: "U.S. Food and Drug Administration", year: 2005, url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=BasicSearch.process&searchterm=byetta", type: "regulador-intl" },
  { id: "fda-liraglutide", title: "Victoza (liraglutide) — historial de aprobación, Drugs@FDA", publisher: "U.S. Food and Drug Administration", year: 2010, url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=BasicSearch.process&searchterm=victoza", type: "regulador-intl" },

  // ── Semaglutida ───────────────────────────────────────────────────
  { id: "step1", title: "Once-Weekly Semaglutide in Adults with Overweight or Obesity", authors: "Wilding JPH, et al. (STEP 1)", publisher: "New England Journal of Medicine", year: 2021, url: pubmed("Once-Weekly Semaglutide in Adults with Overweight or Obesity"), type: "ensayo" },
  { id: "sustain6", title: "Semaglutide and Cardiovascular Outcomes in Patients with Type 2 Diabetes", authors: "Marso SP, et al. (SUSTAIN-6)", publisher: "New England Journal of Medicine", year: 2016, url: pubmed("Semaglutide and Cardiovascular Outcomes in Patients with Type 2 Diabetes"), type: "ensayo" },
  { id: "select", title: "Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes", authors: "Lincoff AM, et al. (SELECT)", publisher: "New England Journal of Medicine", year: 2023, url: pubmed("Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes"), type: "ensayo" },
  { id: "pioneer6", title: "Oral Semaglutide and Cardiovascular Outcomes in Patients with Type 2 Diabetes", authors: "Husain M, et al. (PIONEER 6)", publisher: "New England Journal of Medicine", year: 2019, url: pubmed("Oral Semaglutide and Cardiovascular Outcomes in Patients with Type 2 Diabetes"), type: "ensayo" },
  { id: "lau-2015", title: "Discovery of the Once-Weekly Glucagon-Like Peptide-1 (GLP-1) Analogue Semaglutide", authors: "Lau J, et al.", publisher: "Journal of Medicinal Chemistry", year: 2015, url: pubmed("Discovery of the Once-Weekly Glucagon-Like Peptide-1 (GLP-1) Analogue Semaglutide"), type: "revision" },

  // ── Tirzepatida ───────────────────────────────────────────────────
  { id: "surmount1", title: "Tirzepatide Once Weekly for the Treatment of Obesity", authors: "Jastreboff AM, et al. (SURMOUNT-1)", publisher: "New England Journal of Medicine", year: 2022, url: pubmed("Tirzepatide Once Weekly for the Treatment of Obesity"), type: "ensayo" },
  { id: "surpass2", title: "Tirzepatide versus Semaglutide Once Weekly in Patients with Type 2 Diabetes", authors: "Frías JP, et al. (SURPASS-2)", publisher: "New England Journal of Medicine", year: 2021, url: pubmed("Tirzepatide versus Semaglutide Once Weekly in Patients with Type 2 Diabetes"), type: "ensayo" },
  { id: "surmount5", title: "Tirzepatide as Compared with Semaglutide for the Treatment of Obesity", authors: "Aronne LJ, et al. (SURMOUNT-5)", publisher: "New England Journal of Medicine", year: 2025, url: pubmed("Tirzepatide as Compared with Semaglutide for the Treatment of Obesity"), type: "ensayo" },
  { id: "coskun-2018", title: "LY3298176, a novel dual GIP and GLP-1 receptor agonist for the treatment of type 2 diabetes mellitus: From discovery to clinical proof of concept", authors: "Coskun T, et al.", publisher: "Molecular Metabolism", year: 2018, url: pubmed("LY3298176, a novel dual GIP and GLP-1 receptor agonist for the treatment of type 2 diabetes mellitus"), type: "preclinico" },

  // ── Retatrutida ───────────────────────────────────────────────────
  { id: "retatrutide-ph2-obesity", title: "Triple-Hormone-Receptor Agonist Retatrutide for Obesity — A Phase 2 Trial", authors: "Jastreboff AM, et al.", publisher: "New England Journal of Medicine", year: 2023, url: pubmed("Triple-Hormone-Receptor Agonist Retatrutide for Obesity"), type: "ensayo" },
  { id: "retatrutide-ph2-t2d", title: "Retatrutide, a GIP, GLP-1 and glucagon receptor agonist, for people with type 2 diabetes: a randomised, double-blind, placebo and active-controlled, parallel-group, phase 2 trial conducted in the USA", authors: "Rosenstock J, et al.", publisher: "The Lancet", year: 2023, url: pubmed("Retatrutide, a GIP, GLP-1 and glucagon receptor agonist, for people with type 2 diabetes"), type: "ensayo" },
  { id: "coskun-2022", title: "LY3437943, a novel triple glucagon, GIP, and GLP-1 receptor agonist for glycemic control and weight loss: From discovery to clinical proof of concept", authors: "Coskun T, et al.", publisher: "Cell Metabolism", year: 2022, url: pubmed("LY3437943, a novel triple glucagon, GIP, and GLP-1 receptor agonist"), type: "preclinico" },
  { id: "retatrutide-triumph-topline", title: "Retatrutide in 2026: resultados principales del programa TRIUMPH reportados por el patrocinador", publisher: "Recopilación secundaria (TirzepatideReview)", year: 2026, url: "https://tirzepatidereview.com/articles/retatrutide-2026-triumph-results-approval-status", type: "comunicado", note: "Datos ‘topline’ comunicados por el patrocinador; no equivalen a una publicación revisada por pares. Contrastar con los comunicados de Eli Lilly and Company." },

  // ── BPC-157 ───────────────────────────────────────────────────────
  { id: "gwyer-2019", title: "Gastric pentadecapeptide body protection compound BPC 157 and its role in accelerating musculoskeletal soft tissue healing", authors: "Gwyer D, Wragg NM, Wilson SL", publisher: "Cell and Tissue Research", year: 2019, url: pubmed("Gastric pentadecapeptide body protection compound BPC 157 and its role in accelerating musculoskeletal soft tissue healing"), type: "revision" },
  { id: "bpc-pubmed", title: "Literatura indexada sobre BPC 157", publisher: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22BPC+157%22", type: "base-datos" },

  // ── Timosina β4 / TB-500 ──────────────────────────────────────────
  { id: "goldstein-2012", title: "Thymosin β4: a multi-functional regenerative peptide. Basic properties and clinical applications", authors: "Goldstein AL, Hannappel E, Sosne G, Kleinman HK", publisher: "Expert Opinion on Biological Therapy", year: 2012, url: pubmed("Thymosin β4: a multi-functional regenerative peptide"), type: "revision" },
  { id: "tb4-pubmed", title: "Literatura indexada sobre timosina beta-4", publisher: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/?term=%22thymosin+beta+4%22", type: "base-datos" },

  // ── GHK-Cu ────────────────────────────────────────────────────────
  { id: "pickart-2018", title: "Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of the New Gene Data", authors: "Pickart L, Margolina A", publisher: "International Journal of Molecular Sciences", year: 2018, url: pubmed("Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of the New Gene Data"), type: "revision" },
  { id: "pickart-2015", title: "GHK Peptide as a Natural Modulator of Multiple Cellular Pathways in Skin Regeneration", authors: "Pickart L, Vasquez-Soltero JM, Margolina A", publisher: "BioMed Research International", year: 2015, url: pubmed("GHK Peptide as a Natural Modulator of Multiple Cellular Pathways in Skin Regeneration"), type: "revision" },

  // ── Ipamorelina / CJC-1295 ────────────────────────────────────────
  { id: "raun-1998", title: "Ipamorelin, the first selective growth hormone secretagogue", authors: "Raun K, et al.", publisher: "European Journal of Endocrinology", year: 1998, url: pubmed("Ipamorelin, the first selective growth hormone secretagogue"), type: "preclinico" },
  { id: "teichman-2006", title: "Prolonged stimulation of growth hormone (GH) and insulin-like growth factor I secretion by CJC-1295, a long-acting analog of GH-releasing hormone, in healthy adults", authors: "Teichman SL, et al.", publisher: "Journal of Clinical Endocrinology & Metabolism", year: 2006, url: pubmed("Prolonged stimulation of growth hormone (GH) and insulin-like growth factor I secretion by CJC-1295"), type: "ensayo" },
  { id: "beck-2014", title: "Prospective, randomized, controlled, proof-of-concept study of the Ghrelin mimetic ipamorelin for the management of postoperative ileus in bowel resection patients", authors: "Beck DE, et al.", publisher: "International Journal of Colorectal Disease", year: 2014, url: pubmed("Prospective, randomized, controlled, proof-of-concept study of the Ghrelin mimetic ipamorelin"), type: "ensayo" },
  { id: "ipamorelin-pubmed", title: "Literatura indexada sobre ipamorelina", publisher: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/?term=ipamorelin", type: "base-datos" },

  // ── Metodología ───────────────────────────────────────────────────
  { id: "pubmed-home", title: "PubMed", publisher: "National Library of Medicine (NIH)", url: "https://pubmed.ncbi.nlm.nih.gov/", type: "base-datos" },
  { id: "ich-gcp", title: "ICH E6 Good Clinical Practice", publisher: "International Council for Harmonisation", url: "https://www.ich.org/page/efficacy-guidelines", type: "regulador-intl" },
];

export const references: Record<string, Reference> = Object.fromEntries(refs.map((r) => [r.id, r]));
export const allReferences = refs;

export function getRefs(ids: string[]): Reference[] {
  return ids.map((id) => {
    const r = references[id];
    if (!r) throw new Error(`Referencia desconocida: ${id}`);
    return r;
  });
}
