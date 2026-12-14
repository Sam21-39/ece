'use client';
import Link from 'next/link';
import { useMemo } from 'react';
import type { Question } from '@/content/types';
import RunView, { startRun, useRun } from './Run';
import { dailyStreak, pick, PASS, rng, today } from '@/lib/store';
import Icon from './Icon';

type Ch = { id: string; title: string; questions: Question[] };

export default function DailyTest({ subject, name, base, chapters }: { subject: string; name: string; base: string; chapters: Ch[] }) {
  const date = today();
  const slot = { kind: 'daily' as const, key: date };
  const { p, run } = useRun(subject, slot);
  const pool = useMemo(() => new Map(chapters.flatMap((c) => c.questions.map((q) => [q.id, q] as const))), [chapters]);
  if (!p) return <main className="page"><div className="intro-card skeleton" aria-hidden /></main>;
  const done = chapters.filter((c) => p.chapters[c.id]?.done);
  const streak = dailyStreak([p]);

  return (
    <main className="page">
      <h1 className="page-title"><span className="title-icon"><Icon name="sun" size={24} /></span>Daily test <span className="muted">· {name}</span></h1>
      {!done.length ? (
        <div className="intro-card start-card">
          <span className="start-icon"><Icon name="lock" size={26} /></span>
          <p>The daily test uses questions from chapters you have finished. Finish your first chapter (score {PASS * 100}% in its practice, or mark it done) and come back.</p>
          <Link className="button primary" href={`${base}/${chapters[0]?.id}`}><Icon name="play" size={16} /> Open {chapters[0]?.title}</Link>
        </div>
      ) : !run ? (
        <div className="intro-card start-card">
          <span className="start-icon"><Icon name="calendar" size={26} /></span>
          <p><b>{date}</b> · 12 questions from {done.map((c) => c.title).join(', ')}.</p>
          <p>5 multiple choice, 5 short answer and 2 long answer, a fresh set every day. There is no time limit; the clock just shows how long you took. You can pause, and your place is saved.</p>
          {streak > 0 && <p className="streak-badge"><Icon name="flame" size={18} /> {streak}-day streak · keep it going today</p>}
          <button className="primary" onClick={() => {
            const r = rng(subject + date);
            const qs = done.flatMap((c) => c.questions);
            const take = (t: Question['type'], n: number) => pick(qs.filter((q) => q.type === t), n, r).map((q) => q.id);
            startRun(subject, slot, [...take('mcq', 5), ...take('short', 5), ...take('long', 2)]);
          }}><Icon name="play" size={16} /> Start today&apos;s test</button>
        </div>
      ) : <RunView subject={subject} slot={slot} pool={pool} />}
    </main>
  );
}
