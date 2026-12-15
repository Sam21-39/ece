'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { doneCount, useOutlines, useProgress } from '@/lib/data';
import Icon, { Ring } from './Icon';

type Sub = { id: string; sem: number; key: string; name: string; code: string; blurb: string; icon: string; chapters: { id: string; title: string }[] };
type Sem = { n: number; subjects: Sub[]; upcoming?: string[]; note?: string };

export default function SemesterTabs({ semesters }: { semesters: Sem[] }) {
  const [tab, setTab] = useState(1);
  const { ready, access, canSeeProgress } = useAuth();
  // Rings only when her progress is shown; signed out, the chapter names instead of a blurb.
  const progress = useProgress();
  const ids = semesters.flatMap((x) => x.subjects.map((y) => y.id));
  const outlines = useOutlines(progress ? ids : []);
  useEffect(() => { const t = Number(localStorage.getItem('ece-sem-tab')); if (t) setTab(t); }, []);
  const choose = (n: number) => { setTab(n); localStorage.setItem('ece-sem-tab', String(n)); };
  const s = semesters.find((x) => x.n === tab)!;
  return (
    <>
      <div className="sem-tabs" role="tablist" aria-label="Semesters">
        {semesters.map((x) => (
          <button key={x.n} role="tab" aria-selected={tab === x.n} className={'sem-tab' + (tab === x.n ? ' active' : '') + (x.subjects.length ? '' : ' soon')} onClick={() => choose(x.n)}>
            <span>Sem</span><b>{x.n}</b>{!x.subjects.length && <Icon name="lock" size={12} className="sem-lock" />}
          </button>
        ))}
      </div>
      <div className="sem-panel" role="tabpanel" key={tab}>
        {access !== 'none' && !canSeeProgress && s.subjects.length > 0 && <p className="muted small"><Icon name="lock" size={13} /> Your progress is saved. The admin can show it to you.</p>}
        {s.subjects.length > 0 && (
          <ul className="subject-grid">
            {s.subjects.map((x) => {
              const done = doneCount(progress?.[x.id], outlines?.[x.id]);
              const pct = Math.round((done / Math.max(1, x.chapters.length)) * 100);
              const showRing = !!progress && !!outlines;
              return (
                <li key={x.key}>
                  <Link href={`/sem-${x.sem}/${x.key}`} className={'subject-card s-' + x.key}>
                    <span className="card-top">
                      <span className="subject-icon" aria-hidden><Icon name={x.icon} size={22} /></span>
                      {showRing && (
                        <Ring value={pct / 100} size={46} stroke={4} tone={pct === 100 ? 'ok' : 'accent'} label={`${pct}% of chapters done`}>
                          <span className="ring-pct">{pct}%</span>
                        </Ring>
                      )}
                    </span>
                    <span className="code">{x.code}</span>
                    <b className="card-title">{x.name}</b>
                    {ready && access !== 'none' ? <span className="muted card-blurb">{x.blurb}</span> : (
                      <ol className="chapter-names compact">{x.chapters.map((c) => <li key={c.id}>{c.title}</li>)}</ol>
                    )}
                    <span className="card-foot">
                      <span className="meta"><Icon name="layers" size={14} /> {x.chapters.length} chapters</span>
                      <span className="go" aria-hidden><Icon name="arrow-right" size={18} /></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
        {(s.upcoming?.length || s.note) && (
          <div className="soon-box">
            <span className="soon-head"><Icon name="sparkle" size={18} />{s.subjects.length > 0 ? <b>Coming to Semester {s.n}</b> : <b>Semester {s.n} is coming later</b>}</span>
            {s.note && <p className="muted">{s.note}</p>}
            {s.upcoming && <ul className="chips">{s.upcoming.map((u) => <li key={u}>{u}</li>)}</ul>}
          </div>
        )}
      </div>
    </>
  );
}
