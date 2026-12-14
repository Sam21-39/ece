'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { allSubjects } from '@/content/catalog';
import Icon from './Icon';

const iconFor = (href: string) => allSubjects.find((s) => href.startsWith(`/sem-${s.sem}/${s.key}`))?.icon ?? 'book';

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
      <form role="search" className="search-page-box" onSubmit={(e) => { e.preventDefault(); router.replace(`/search?q=${encodeURIComponent(q)}`); }}>
        <Icon name="search" size={18} className="search-icon" />
        <input type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search chapters, lessons and revision cards, e.g. transformer, eigenvalue, Nernst" aria-label="Search" />
      </form>
      {!items ? <ul className="hits" aria-hidden>{[0, 1, 2].map((i) => <li key={i}><span className="hit-skel skeleton" /></li>)}</ul> : q.trim() && !hits.length ? <p className="empty"><Icon name="search" size={28} />Nothing matches “{q}”. Try a shorter word.</p> : (
        <ul className="hits">{hits.map((h, i) => (
          <li key={i}><Link href={h.h} className={'s-' + (h.h.split('/')[2] ?? '')}>
            <span className="subject-icon" aria-hidden><Icon name={iconFor(h.h)} size={18} /></span>
            <span className="hit-text"><b>{h.t}</b><span className="muted small">{h.w}</span><span className="small">{h.x}</span></span>
            <Icon name="chevron-right" size={18} className="hit-go" />
          </Link></li>
        ))}</ul>
      )}
    </>
  );
}
