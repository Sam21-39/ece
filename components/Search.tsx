'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { allSubjects, subjectId } from '@/content/catalog';
import { useAuth } from '@/lib/auth';
import { loadBody, loadOutline } from '@/lib/data';
import Icon from './Icon';

const iconFor = (href: string) => allSubjects.find((s) => href.startsWith(`/sem-${s.sem}/${s.key}`))?.icon ?? 'book';

type Item = { t: string; w: string; h: string; x?: string };
let titles: Promise<Item[]> | null = null;
const loadTitles = () => (titles ??= fetch('/search-index.json').then((r) => r.json()));
const plain = (s: string) => s.replace(/\$\$?[^$]*\$\$?/g, ' ').replace(/\\[a-z]+/gi, ' ').replace(/[{}_^*#]/g, ' ').replace(/\s+/g, ' ').trim();

// Lessons and revision cards of every subject, from Firestore (cached by lib/data.ts). Signed in with access only.
let deep: Promise<Item[]> | null = null;
const loadDeep = () => (deep ??= Promise.all(allSubjects.map(async (s) => {
  const id = subjectId(s), where = `Sem ${s.sem} · ${s.short}`;
  const o = await loadOutline(id);
  const bodies = await Promise.all((o?.chapters ?? []).map((c) => loadBody(id, c.id)));
  return bodies.flatMap((c) => {
    if (!c) return [];
    const href = `/sem-${s.sem}/${s.key}/${c.id}`;
    return [
      { t: c.title, w: where, h: href, x: plain(c.blurb) },
      ...c.lessons.map((l) => ({ t: l.title, w: `${where} · ${c.title}`, h: href, x: plain(l.steps.map((st) => st.text).join(' ')) })),
      ...(c.revision ?? []).map((r) => ({ t: plain(r.front).slice(0, 90), w: `${where} · ${c.title} · card`, h: `${href}#revise`, x: plain(r.back) })),
    ];
  });
})).then((x) => x.flat()).catch((e) => { deep = null; throw e; }));

export default function Search() {
  const params = useSearchParams();
  const router = useRouter();
  const { access } = useAuth();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [items, setItems] = useState<Item[] | null>(null);
  useEffect(() => {
    // Signed out: chapter titles. With access: lessons and cards too.
    (access === 'none' ? loadTitles() : loadDeep().catch(() => loadTitles())).then(setItems).catch(() => setItems([]));
  }, [access]);
  useEffect(() => { setQ(params.get('q') ?? ''); }, [params]);
  const hits = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!items || !words.length) return [];
    return items
      .map((it) => { const t = it.t.toLowerCase(), all = `${t} ${it.w.toLowerCase()} ${(it.x ?? '').toLowerCase()}`; return { it, ok: words.every((w) => all.includes(w)), rank: words.filter((w) => t.includes(w)).length }; })
      .filter((r) => r.ok).sort((a, b) => b.rank - a.rank).slice(0, 40).map((r) => r.it);
  }, [items, q]);
  // Show a few words around the first match, not the whole lesson.
  const snippet = (x?: string) => {
    if (!x) return '';
    const w = q.toLowerCase().split(/\s+/).find((w) => w && x.toLowerCase().includes(w));
    const i = w ? Math.max(0, x.toLowerCase().indexOf(w) - 50) : 0;
    return (i ? '…' : '') + x.slice(i, i + 160) + (x.length > i + 160 ? '…' : '');
  };
  return (
    <>
      <form role="search" className="search-page-box" onSubmit={(e) => { e.preventDefault(); router.replace(`/search?q=${encodeURIComponent(q)}`); }}>
        <Icon name="search" size={18} className="search-icon" />
        <input type="search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={access === 'none' ? 'Search chapter names, e.g. transformer, matrices' : 'Search chapters, lessons and revision cards, e.g. transformer, eigenvalue, Nernst'} aria-label="Search" />
      </form>
      {access === 'none' && <p className="muted small">Signed out, search looks through chapter names only. Sign in to search inside lessons and revision cards.</p>}
      {!items ? <ul className="hits" aria-hidden>{[0, 1, 2].map((i) => <li key={i}><span className="hit-skel skeleton" /></li>)}</ul> : q.trim() && !hits.length ? <p className="empty"><Icon name="search" size={28} />Nothing matches “{q}”. Try a shorter word.</p> : (
        <ul className="hits">{hits.map((h, i) => (
          <li key={i}><Link href={h.h} className={'s-' + (h.h.split('/')[2] ?? '')}>
            <span className="subject-icon" aria-hidden><Icon name={iconFor(h.h)} size={18} /></span>
            <span className="hit-text"><b>{h.t}</b><span className="muted small">{h.w}</span>{h.x && <span className="small">{snippet(h.x)}</span>}</span>
            <Icon name="chevron-right" size={18} className="hit-go" />
          </Link></li>
        ))}</ul>
      )}
    </>
  );
}
