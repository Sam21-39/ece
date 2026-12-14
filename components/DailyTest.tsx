'use client';
import Link from 'next/link';
import { useMemo } from 'react';
import type { Question } from '@/content/types';
import RunView, { startRun, useRun } from './Run';
import { pick, PASS, rng, today } from '@/lib/store';

type Ch = { id: string; title: string; questions: Question[] };

export default function DailyTest({ subject, name, base, chapters }: { subject: string; name: string; base: string; chapters: Ch[] }) {
  const date = today();
  const slot = { kind: 'daily' as const, key: date };
  const { p, run } = useRun(subject, slot);
  const pool = useMemo(() => new Map(chapters.flatMap((c) => c.questions.map((q) => [q.id, q] as const))), [chapters]);
  if (!p) return null;
  const done = chapters.filter((c) => p.chapters[c.id]?.done);
  const streak = (() => { let n = 0; const d = new Date(); for (;;) { const k = d.toLocaleDateString('en-CA'); if (!p.daily[k]?.finished) break; n++; d.setDate(d.getDate() - 1); } return n; })();

  return (
    <main className="page">
      <h1>Daily test <span className="muted">· {name}</span></h1>
      {!done.length ? (
        <div className="intro-card">
          <p>The daily test uses questions from chapters you have finished. Finish your first chapter (score {PASS * 100}% in its practice, or mark it done) and come back.</p>
          <Link className="button primary" href={`${base}/${chapters[0]?.id}`}>Open {chapters[0]?.title}</Link>
        </div>
      ) : !run ? (
        <div className="intro-card">
          <p><b>{date}</b> · 12 questions from {done.map((c) => c.title).join(', ')}.</p>
          <p>5 multiple choice, 5 short answer and 2 long answer, a fresh set every day. There is no time limit; the clock just shows how long you took. You can pause, and your place is saved.</p>
          {streak > 0 && <p className="badge ok">🔥 {streak}-day streak</p>}
          <button className="primary" onClick={() => {
            const r = rng(subject + date);
            const qs = done.flatMap((c) => c.questions);
            const take = (t: Question['type'], n: number) => pick(qs.filter((q) => q.type === t), n, r).map((q) => q.id);
            startRun(subject, slot, [...take('mcq', 5), ...take('short', 5), ...take('long', 2)]);
          }}>Start today&apos;s test</button>
        </div>
      ) : <RunView subject={subject} slot={slot} pool={pool} />}
    </main>
  );
}
