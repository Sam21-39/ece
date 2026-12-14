'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAll } from '@/lib/store';

type Sub = { id: string; sem: number; key: string; name: string; code: string; blurb: string; icon: string; chapters: { id: string; title: string; questions: number }[]; questions: number };
type Sem = { n: number; subjects: Sub[]; upcoming?: string[]; note?: string };

export default function SemesterTabs({ semesters }: { semesters: Sem[] }) {
  const [tab, setTab] = useState(1);
  const all = useAll();
  useEffect(() => { const t = Number(localStorage.getItem('ece-sem-tab')); if (t) setTab(t); }, []);
  const choose = (n: number) => { setTab(n); localStorage.setItem('ece-sem-tab', String(n)); };
  const s = semesters.find((x) => x.n === tab)!;
  return (
    <>
      <div className="sem-tabs" role="tablist" aria-label="Semesters">
        {semesters.map((x) => (
          <button key={x.n} role="tab" aria-selected={tab === x.n} className={'sem-tab' + (tab === x.n ? ' active' : '') + (x.subjects.length ? '' : ' soon')} onClick={() => choose(x.n)}>
            <span>Semester</span><b>{x.n}</b>
          </button>
        ))}
      </div>
      <div className="sem-panel" role="tabpanel">
        {s.subjects.length > 0 && (
          <ul className="subject-grid">
            {s.subjects.map((x) => {
              const p = all?.[x.id];
              const done = p ? x.chapters.filter((c) => p.chapters[c.id]?.done).length : 0;
              const pct = Math.round((done / Math.max(1, x.chapters.length)) * 100);
              return (
                <li key={x.key}>
                  <Link href={`/sem-${x.sem}/${x.key}`} className="subject-card">
                    <span className="subject-icon" aria-hidden>{x.icon}</span>
                    <span className="code">{x.code}</span>
                    <b>{x.name}</b>
                    <span className="muted">{x.blurb}</span>
                    <span className="meta">{x.chapters.length} chapters · {x.questions} questions</span>
                    <span className="bar" aria-label={`${pct}% of chapters done`}><span style={{ width: `${pct}%` }} /></span>
                    <span className="meta">{all ? (done ? `${done} of ${x.chapters.length} chapters done` : 'Not started') : ' '}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
        {(s.upcoming?.length || s.note) && (
          <div className="soon-box">
            {s.subjects.length > 0 ? <b>Coming to Semester {s.n}</b> : <b>Semester {s.n} is coming later</b>}
            {s.note && <p className="muted">{s.note}</p>}
            {s.upcoming && <ul className="chips">{s.upcoming.map((u) => <li key={u}>{u}</li>)}</ul>}
          </div>
        )}
      </div>
    </>
  );
}
