'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

type Item = { t: string; w: string; h: string; x: string };
let cache: Promise<Item[]> | null = null;
const load = () => (cache ??= fetch('/search-index.json').then((r) => r.json()));

export default function Search() {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [items, setItems] = useState<Item[] | null>(null);
  useEffect(() => { load().then(setItems).catch(() => setItems([])); }, []);
  useEffect(() => { setQ(params.get('q') ?? ''); }, [params]);
  const hits = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!items || !words.length) return [];
    return items
      .map((it) => { const t = it.t.toLowerCase(), all = `${t} ${it.w.toLowerCase()} ${it.x.toLowerCase()}`; return { it, ok: words.every((w) => all.includes(w)), rank: words.filter((w) => t.includes(w)).length }; })
      .filter((r) => r.ok).sort((a, b) => b.rank - a.rank).slice(0, 40).map((r) => r.it);
  }, [items, q]);
  return (
    <>
      <form role="search" onSubmit={(e) => { e.preventDefault(); router.replace(`/search?q=${encodeURIComponent(q)}`); }}>
        <input type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chapters, lessons and revision cards, e.g. transformer, eigenvalue, Nernst" aria-label="Search" />
      </form>
      {!items ? <p className="muted">Loading…</p> : q.trim() && !hits.length ? <p className="empty">Nothing matches “{q}”. Try a shorter word.</p> : (
        <ul className="hits">{hits.map((h, i) => <li key={i}><Link href={h.h}><b>{h.t}</b><span className="muted small">{h.w}</span><span className="small">{h.x}</span></Link></li>)}</ul>
      )}
    </>
  );
}
