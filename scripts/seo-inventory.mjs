// Genera una tabla Markdown (URL · título · descripción · canonical) a partir del sitemap.
// Uso: BASE=http://localhost:3000 node scripts/seo-inventory.mjs > docs/seo-inventory.md
const BASE = process.env.BASE || "http://localhost:3000";
const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const esc = (s = "") => s.replace(/\|/g, "\\|").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
const rows = [];
for (const p of urls) {
  const html = await (await fetch(BASE + p)).text();
  const g = (re) => esc((html.match(re) || [])[1]);
  rows.push(`| \`${p}\` | ${g(/<title>([^<]*)<\/title>/)} | ${g(/<meta name="description" content="([^"]*)"/)} | ${g(/<link rel="canonical" href="([^"]*)"/)} |`);
}
console.log(`| URL | Título | Meta description | Canonical |\n|---|---|---|---|\n${rows.join("\n")}`);
