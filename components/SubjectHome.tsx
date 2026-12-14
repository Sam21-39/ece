'use client';
import Link from 'next/link';
import { LEVELS, type Level } from '@/content/types';
import type { ChapterSummary } from '@/content/load';
import { avg, PASS, runScore, today, useSubject } from '@/lib/store';
import Icon, { Ring } from './Icon';

type S = { id: string; sem: number; name: string; code: string; blurb: string; icon: string; base: string; papers: number };

// Share of a chapter's questions at one level answered fully correct.
export function levelStats(levels: Record<string, Level>, results: Record<string, number>) {
  return LEVELS.map(({ key, label }) => {
    const ids = Object.keys(levels).filter((q) => levels[q] === key);
    const tried = ids.filter((q) => results[q] !== undefined);
    return { key, label, total: ids.length, tried: tried.length, score: avg(tried.map((q) => results[q])) };
  });
}

// Three small bars, one per level: how much of it has been tried.
export function LevelBars({ stats }: { stats: ReturnType<typeof levelStats> }) {
  return (
    <span className="lvl-bars" aria-label="Practice by level">
      {stats.map((s) => (
        <span key={s.key} className={'lvl-col ' + s.key} title={`${s.label}: ${s.tried} of ${s.total} tried, ${Math.round(s.score * 100)}% right`}>
          <span className="lvl-bar-label">{s.label}<span>{s.tried}/{s.total}</span></span>
          <span className="lvl-bar"><span style={{ width: `${(s.tried / Math.max(1, s.total)) * 100}%` }} /></span>
        </span>
      ))}
    </span>
  );
}

export default function SubjectHome({ subject, chapters }: { subject: S; chapters: ChapterSummary[] }) {
  const p = useSubject(subject.id);
  const done = p ? chapters.filter((c) => p.chapters[c.id]?.done).length : 0;
  const daily = p?.daily[today()];
  const lastMock = p?.history.mock?.at(-1);
  const next = p ? chapters.find((c) => !p.chapters[c.id]?.done) : chapters[0];
  return (
    <main className={'page s-' + subject.base.split('/').pop()}>
      <header className="subject-hero">
        <span className="subject-icon big" aria-hidden><Icon name={subject.icon} size={34} stroke={1.8} /></span>
        <div className="subject-hero-text">
          <p className="eyebrow">Semester {subject.sem} · {subject.code}</p>
          <h1>{subject.name}</h1>
          <p className="lead">{subject.blurb}</p>
          {next && <Link className="button primary" href={`${subject.base}/${next.id}`}><Icon name={p && p.chapters[next.id] ? 'arrow-right' : 'play'} size={16} />{p && p.chapters[next.id] ? 'Continue' : 'Start'}: {next.title}</Link>}
        </div>
        {p && (
          <Ring value={done / Math.max(1, chapters.length)} size={92} stroke={8} tone={done === chapters.length ? 'ok' : 'accent'} label={`${done} of ${chapters.length} chapters done`}>
            <span className="ring-big"><b>{done}</b><small>of {chapters.length}</small></span>
          </Ring>
        )}
      </header>

      <section className="tool-row">
        <Link href={`${subject.base}/daily`} className="tool-card t-daily">
          <span className="tool-icon"><Icon name="sun" size={22} /></span>
          <b>Daily test</b>
          <span className="muted">12 questions from chapters you have finished, new every day.</span>
          <span className={'meta' + (daily?.finished ? ' ok-text' : '')}>{!p ? ' ' : daily?.finished ? <><Icon name="check" size={14} /> Done today: {Math.round(runScore(daily) * 100)}%</> : daily ? 'In progress' : done ? 'Ready for today' : 'Opens after your first chapter'}</span>
        </Link>
        <Link href={`${subject.base}/mock`} className="tool-card t-mock">
          <span className="tool-icon"><Icon name="timer" size={22} /></span>
          <b>Mock test</b>
          <span className="muted">15 questions from the whole subject in 30 minutes.</span>
          <span className="meta">{lastMock ? `Last: ${Math.round(lastMock.score * 100)}%` : ' '}</span>
        </Link>
        {subject.papers > 0 && (
          <Link href={`${subject.base}/papers`} className="tool-card t-papers">
            <span className="tool-icon"><Icon name="file" size={22} /></span>
            <b>70-mark papers</b>
            <span className="muted">{subject.papers} full papers in the MAKAUT pattern, to write on paper.</span>
            <span className="meta"><Icon name="lock" size={14} /> Opened by your teacher</span>
          </Link>
        )}
      </section>

      <h2 className="section-title"><Icon name="layers" size={20} /> Chapters</h2>
      <ol className="chapter-grid">
        {chapters.map((c, i) => {
          const cp = p?.chapters[c.id];
          const results = cp?.results ?? {};
          const total = Object.keys(c.levels).length;
          const score = total ? Object.values(results).reduce((a, b) => a + b, 0) / total : 0;
          const stats = levelStats(c.levels, results);
          return (
            <li key={c.id}>
              <Link href={`${subject.base}/${c.id}`} className={'chapter-card' + (cp?.done ? ' done' : '')}>
                <span className="ch-num">
                  <Ring value={cp?.done ? 1 : score / PASS} size={40} stroke={3.5} tone={cp?.done ? 'ok' : 'accent'} label={cp?.done ? 'Done' : `${Math.round(score * 100)}% of marks`}>
                    {cp?.done ? <Icon name="check" size={18} stroke={3} /> : <b>{i + 1}</b>}
                  </Ring>
                </span>
                <b className="card-title">{c.title}</b>
                <span className="muted card-blurb">{c.blurb}</span>
                <span className="ch-meta">
                  <span title="Lessons"><Icon name="book" size={14} />{c.lessons}</span>
                  <span title="Practice questions"><Icon name="target" size={14} />{total}</span>
                  {c.cards > 0 && <span title="Revision cards"><Icon name="cards" size={14} />{c.cards}</span>}
                  {c.exam > 0 && <span title="Exam questions"><Icon name="pen" size={14} />{c.exam}</span>}
                </span>
                <LevelBars stats={stats} />
                <span className="meta">{!p ? ' ' : cp?.done ? 'Done' : Object.keys(results).length ? `${Math.round(score * 100)}% of marks so far · done at ${PASS * 100}%` : cp ? 'Started' : 'Not started'}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
