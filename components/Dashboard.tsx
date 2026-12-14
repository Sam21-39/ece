'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { ChapterSummary } from '@/content/load';
import { LEVELS } from '@/content/types';
import { levelStats } from './SubjectHome';
import { useAuth } from '@/lib/auth';
import { emptySubject, exportCode, fmtTime, importCode, putSubject, useAll, type RunRecord } from '@/lib/store';

type Sub = { id: string; sem: number; name: string; icon: string; base: string; chapters: ChapterSummary[] };

export default function Dashboard({ subjects }: { subjects: Sub[] }) {
  const all = useAll();
  const { user, role, signIn } = useAuth();
  if (!all) return <main className="page"><h1>Dashboard</h1></main>;
  const started = subjects.filter((s) => all[s.id]?.updated);
  return (
    <main className="page wide">
      <h1>Your dashboard</h1>
      <p className="muted">
        {user && role ? 'Progress is saved online and on this device.' : user ? 'Progress is saved on this device. Online saving starts once the admin gives your account access.' : <>Progress is saved on this device. <button className="link" onClick={signIn}>Sign in</button> to keep it across phones and laptops.</>}
      </p>
      {!started.length && <p className="empty">Nothing yet. Open a chapter from the <Link href="/#semesters">semester list</Link> and your progress will show here.</p>}
      {subjects.map((s) => <SubjectBlock key={s.id} s={s} />)}
    </main>
  );
}

function SubjectBlock({ s }: { s: Sub }) {
  const all = useAll()!;
  const p = all[s.id];
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [tools, setTools] = useState(false);
  const results = Object.assign({}, ...Object.values(p?.chapters ?? {}).map((c) => c.results)) as Record<string, number>;
  const levels = Object.assign({}, ...s.chapters.map((c) => c.levels));
  const stats = levelStats(levels, results);
  const done = s.chapters.filter((c) => p?.chapters[c.id]?.done).length;
  const cards = s.chapters.reduce((a, c) => a + c.cards, 0);
  const known = Object.values(p?.chapters ?? {}).reduce((a, c) => a + Object.values(c.cards ?? {}).filter((v) => v === 1).length, 0);
  const runs: [string, RunRecord][] = Object.entries(p?.history ?? {}).flatMap(([k, list]) => list.map((r) => [k, r] as [string, RunRecord]));
  const recent = runs.slice(-6).reverse();
  const label = (k: string) => (k === 'daily' ? 'Daily test' : k === 'mock' ? 'Mock test' : `Test: ${s.chapters.find((c) => `test:${c.id}` === k)?.title ?? k}`);

  return (
    <section className="dash-block">
      <header className="dash-head">
        <h2><span aria-hidden>{s.icon}</span> <Link href={s.base}>{s.name}</Link> <span className="muted small">Semester {s.sem}</span></h2>
        <button className="small" onClick={() => setTools(!tools)}>{tools ? 'Hide' : 'Move or reset progress'}</button>
      </header>
      <div className="stat-grid">
        <div className="stat"><b>{done}<span>/{s.chapters.length}</span></b><span>chapters done</span><span className="bar"><span style={{ width: `${(done / Math.max(1, s.chapters.length)) * 100}%` }} /></span></div>
        {stats.map((x) => (
          <div key={x.key} className="stat">
            <b>{x.tried ? `${Math.round(x.score * 100)}%` : '–'}</b>
            <span><span className={'lvl ' + x.key}>{x.label}</span> {x.tried}/{x.total} tried</span>
            <span className={'bar ' + x.key}><span style={{ width: `${(x.tried / Math.max(1, x.total)) * 100}%` }} /></span>
          </div>
        ))}
        <div className="stat"><b>{known}<span>/{cards}</span></b><span>revision cards known</span><span className="bar"><span style={{ width: `${(known / Math.max(1, cards)) * 100}%` }} /></span></div>
      </div>
      {recent.length > 0 && (
        <table className="history">
          <thead><tr><th>Test</th><th>Date</th><th>Score</th><th>Time</th></tr></thead>
          <tbody>{recent.map(([k, r], i) => <tr key={i}><td>{label(k)}</td><td>{r.at}</td><td>{Math.round(r.score * 100)}%</td><td>{fmtTime(r.seconds)}</td></tr>)}</tbody>
        </table>
      )}
      {tools && (
        <div className="tools-box">
          <p className="small muted">Move progress to another device without signing in: copy this code there and paste it below. Codes from the old one-subject sites work here too.</p>
          <div className="row-btns">
            <button onClick={() => navigator.clipboard.writeText(exportCode(p ?? emptySubject())).then(() => setMsg('Code copied.'))}>Copy my progress code</button>
          </div>
          <textarea rows={3} value={code} onChange={(e) => setCode(e.target.value)} placeholder="Paste a progress code here" />
          <div className="row-btns">
            <button disabled={!code.trim()} onClick={() => {
              try { putSubject(s.id, importCode(code)); setCode(''); setMsg('Progress loaded.'); } catch { setMsg('That code could not be read. Check it was copied in full.'); }
            }}>Load this code</button>
            <button className="danger" onClick={() => { if (confirm(`Clear all progress in ${s.name} on this device${p ? ' and online' : ''}? This can't be undone.`)) { putSubject(s.id, { ...emptySubject(), updated: Date.now() }); setMsg('Progress cleared.'); } }}>Reset {s.name}</button>
          </div>
          {msg && <p className="small">{msg}</p>}
        </div>
      )}
      <p className="small muted">{LEVELS.length} levels: beginner questions check one idea, medium ones take a few steps, hard ones are exam length.</p>
    </section>
  );
}
