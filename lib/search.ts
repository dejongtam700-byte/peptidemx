export const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[-_]/g, " ").replace(/\s+/g, " ").trim();

export interface Searchable { title: string; text: string; keywords: string }

/** Búsqueda local tolerante a acentos, guiones y variantes (GLP1 / GLP-1 / GLP 1). */
export function searchItems<T extends Searchable>(items: T[], q: string, limit = 12): T[] {
  const nq = normalize(q);
  if (!nq) return [];
  const compact = nq.replace(/\s/g, "");
  const terms = nq.split(" ");
  return items
    .map((it) => {
      const t = normalize(it.title), k = normalize(it.keywords), x = normalize(it.text);
      const all = `${t} ${k} ${x}`;
      const allC = all.replace(/\s/g, "");
      let s = 0;
      if (t === nq || t.replace(/\s/g, "") === compact) s += 100;
      if (t.startsWith(nq)) s += 40;
      if (t.includes(nq)) s += 25;
      if (allC.includes(compact)) s += 15;
      for (const term of terms) {
        if (t.includes(term)) s += 8;
        else if (k.includes(term)) s += 6;
        else if (x.includes(term)) s += 3;
        else s -= 4;
      }
      return { it, s };
    })
    .filter((r) => r.s > 10)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((r) => r.it);
}
