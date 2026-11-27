"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { searchItems } from "@/lib/search";
import { loadIndex } from "./SearchDialog";

type Item = Awaited<ReturnType<typeof loadIndex>>[number];

export function SearchPageClient() {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [items, setItems] = useState<Item[]>([]);
  useEffect(() => { loadIndex().then(setItems).catch(() => setItems([])); }, []);
  const results = searchItems(items, q, 40);
  return (
    <div>
      <form role="search" onSubmit={(e) => { e.preventDefault(); router.replace(`/buscar?q=${encodeURIComponent(q)}`); }}>
        <label htmlFor="q" className="sr-only">Término de búsqueda</label>
        <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="GLP-1, tirzepatida, COFEPRIS…" className="min-h-14 w-full rounded-2xl border border-line-strong bg-deep px-5 text-lg text-ink focus:border-teal focus:outline-none" />
      </form>
      <p className="mt-6 text-sm text-muted" aria-live="polite">{q ? `${results.length} resultado(s)` : "Escribe para buscar."}</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {results.map((r) => (
          <li key={r.href + r.title}><Link href={r.href} className="block py-5 hover:text-teal"><span className="eyebrow !text-[0.6rem] text-teal">{r.type}</span><span className="mt-1 block text-lg font-medium">{r.title}</span><span className="mt-1 block text-sm text-muted">{r.text}</span></Link></li>
        ))}
      </ul>
    </div>
  );
}
