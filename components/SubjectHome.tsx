'use client';
import Link from 'next/link';
import { LEVELS, type Level } from '@/content/types';
import type { ChapterSummary } from '@/content/load';
import { avg, PASS, runScore, today, useSubject } from '@/lib/store';

type S = { id: string; sem: number; name: string; code: string; blurb: string; icon: string; base: string; papers: number };

// Share of a chapter's questions at one level answered fully correct.
export function levelStats(levels: Record<string, Level>, results: Record<string, number>) {
  return LEVELS.map(({ key, label }) => {
    const ids = Object.keys(levels).filter((q) => levels[q] === key);
    const tried = ids.filter((q) => results[q] !== undefined);
    return { key, label, total: ids.length, tried: tried.length, score: avg(tried.map((q) => results[q])) };
  });
}

export default function SubjectHome({ subject, chapters }: { subject: S; chapters: ChapterSummary[] }) {
  const p = useSubject(subject.id);
  const done = p ? chapters.filter((c) => p.chapters[c.id]?.done).length : 0;
  const daily = p?.daily[today()];
  const lastMock = p?.history.mock?.at(-1);
  const next = p ? chapters.find((c) => !p.chapters[c.id]?.done) : chapters[0];
  return (
    <main className="page">
      <header className="subject-hero">
        <span className="subject-icon big" aria-hidden>{subject.icon}</span>
        <div>
          <p className="eyebrow">Semester {subject.sem} · {subject.code}</p>
          <h1>{subject.name}</h1>
          <p className="lead">{subject.blurb}</p>
          {p && <p className="muted">{done} of {chapters.length} chapters done{next ? <> · next up: <Link href={`${subject.base}/${next.id}`}>{next.title}</Link></> : ' · every chapter done'}</p>}
        </div>
      </header>

      <section className="tool-row">
        <Link href={`${subject.base}/daily`} className="tool-card">
          <b>☀ Daily test</b>
          <span className="muted">12 questions from chapters you have finished, new every day.</span>
          <span className="meta">{!p ? ' ' : daily?.finished ? `Done today: ${Math.round(runScore(daily) * 100)}%` : daily ? 'In progress' : done ? 'Ready' : 'Opens after your first chapter'}</span>
        </Link>
        <Link href={`${subject.base}/mock`} className="tool-card">
          <b>⏱ Mock test</b>
          <span className="muted">15 questions from the whole subject in 30 minutes.</span>
          <span className="meta">{lastMock ? `Last: ${Math.round(lastMock.score * 100)}%` : ' '}</span>
        </Link>
        <Link href={`${subject.base}/papers`} className="tool-card">
          <b>📄 70-mark papers</b>
          <span className="muted">{subject.papers} full papers in the MAKAUT pattern, to write on paper.</span>
          <span className="meta">Opened by your teacher</span>
        </Link>
      </section>

      <h2>Chapters</h2>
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
                <span className="ch-num">{cp?.done ? '✓' : i + 1}</span>
                <b>{c.title}</b>
                <span className="muted">{c.blurb}</span>
                <span className="meta">{c.lessons} lessons · {total} questions · {c.cards} cards · {c.exam} exam questions</span>
                <span className="lvl-bars" aria-label="Practice by level">
                  {stats.map((s) => (
                    <span key={s.key} className={'lvl-bar ' + s.key} title={`${s.label}: ${s.tried} of ${s.total} tried, ${Math.round(s.score * 100)}% right`}>
                      <span style={{ width: `${(s.tried / Math.max(1, s.total)) * 100}%` }} />
                    </span>
                  ))}
                </span>
                <span className="meta">{!p ? ' ' : cp?.done ? 'Done' : Object.keys(results).length ? `${Math.round(score * 100)}% of the chapter's marks so far (done at ${PASS * 100}%)` : cp ? 'Started' : 'Not started'}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
