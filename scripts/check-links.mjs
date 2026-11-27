// Rastreador de QA: enlaces internos, códigos HTTP, metadatos y JSON-LD.
// Uso: BASE=http://localhost:3000 node scripts/check-links.mjs
const BASE = process.env.BASE || "http://localhost:3000";
const seen = new Map();
const queue = ["/"];
const problems = [];
const titles = new Map();
const descs = new Map();

const pick = (html, re) => (html.match(re) || [])[1];

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  const res = await fetch(BASE + path, { redirect: "manual" });
  seen.set(path, res.status);
  if (res.status >= 300 && res.status < 400) { problems.push(`REDIRECCIÓN interna enlazada: ${path} → ${res.headers.get("location")}`); continue; }
  if (res.status !== 200) { problems.push(`HTTP ${res.status}: ${path}`); continue; }
  if (!(res.headers.get("content-type") || "").includes("text/html")) continue;
  const html = await res.text();
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`H1 x${h1s}: ${path}`);
  const title = pick(html, /<title>([^<]*)<\/title>/);
  const desc = pick(html, /<meta name="description" content="([^"]*)"/);
  const canon = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const og = pick(html, /<meta property="og:image" content="([^"]*)"/);
  if (!title) problems.push(`Sin <title>: ${path}`);
  if (!desc) problems.push(`Sin meta description: ${path}`);
  if (!canon) problems.push(`Sin canonical: ${path}`);
  else if (new URL(canon).pathname.replace(/\/$/, "") !== path.replace(/\/$/, "")) problems.push(`Canonical no autorreferente: ${path} → ${canon}`);
  if (!og) problems.push(`Sin og:image: ${path}`);
  if (!/<html lang="es-MX"/.test(html)) problems.push(`lang incorrecto: ${path}`);
  if (title) titles.set(title, [...(titles.get(title) || []), path]);
  if (desc) descs.set(desc, [...(descs.get(desc) || []), path]);
  if (title && title.length > 65) problems.push(`Título largo (${title.length}): ${path}`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(`JSON-LD inválido: ${path}`); }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) problems.push(`<img> sin alt: ${path}`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const href = m[1];
    if (/^\/(_next|og|icon|manifest|search-index)/.test(href)) continue;
    if (!seen.has(href) && !queue.includes(href)) queue.push(href);
  }
}
for (const [t, p] of titles) if (p.length > 1) problems.push(`Título duplicado "${t}": ${p.join(", ")}`);
for (const [d, p] of descs) if (p.length > 1) problems.push(`Descripción duplicada: ${p.join(", ")}`);

console.log(`Páginas rastreadas: ${seen.size}`);
console.log(problems.length ? problems.join("\n") : "Sin problemas detectados.");
process.exit(problems.length ? 1 : 0);
