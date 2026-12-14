'use client';
import { useMemo, useState } from 'react';
import type { Question } from '@/content/types';
import RunView, { startRun, useRun } from './Run';
import { pick, PASS, rng } from '@/lib/store';
import Icon from './Icon';

type Ch = { id: string; title: string; questions: Question[] };

// 10 multiple choice + 5 short answer from the chosen chapters, 30 minutes, mixed levels.
export default function MockTest({ subject, name, chapters }: { subject: string; name: string; chapters: Ch[] }) {
  const slot = { kind: 'run' as const, key: 'mock' };
  const { p, run } = useRun(subject, slot);
  const [chosen, setChosen] = useState<string[]>(chapters.map((c) => c.id));
  const [setup, setSetup] = useState(false);
  const pool = useMemo(() => new Map(chapters.flatMap((c) => c.questions.map((q) => [q.id, q] as const))), [chapters]);
  if (!p) return <main className="page"><div className="intro-card skeleton" aria-hidden /></main>;
  const past = p.history.mock ?? [];
  const begin = () => {
    const r = rng(`${subject}:mock:${past.length}:${Math.floor(Date.now() / 6e4)}`);
    const qs = chapters.filter((c) => chosen.includes(c.id)).flatMap((c) => c.questions);
    const take = (t: Question['type'], n: number) => pick(qs.filter((q) => q.type === t), n, r).map((q) => q.id);
    startRun(subject, slot, [...take('mcq', 10), ...take('short', 5)], 30 * 60);
    setSetup(false);
  };
  return (
    <main className="page">
      <h1 className="page-title"><span className="title-icon"><Icon name="timer" size={24} /></span>Mock test <span className="muted">· {name}</span></h1>
      {!run || setup ? (
        <div className="intro-card start-card">
          <p>15 questions from across the subject (10 multiple choice, 5 short answer) with a 30-minute clock, like the objective part of the exam. A new set each time.</p>
          <fieldset className="pick-chapters">
            <legend>Chapters to include</legend>
            {chapters.map((c) => (
              <label key={c.id}><input type="checkbox" checked={chosen.includes(c.id)} onChange={(e) => setChosen(e.target.checked ? [...chosen, c.id] : chosen.filter((x) => x !== c.id))} /> {c.title}</label>
            ))}
          </fieldset>
          {past.length > 0 && <p className="past-scores"><span className="muted small">Past mock tests</span>{past.slice(-6).map((h, i) => <span key={i} className={'score-pill' + (h.score >= PASS ? ' ok' : '')}>{Math.round(h.score * 100)}%</span>)}</p>}
          <button className="primary" disabled={!chosen.length} onClick={begin}><Icon name="play" size={16} /> Start the mock test</button>
        </div>
      ) : <RunView subject={subject} slot={slot} pool={pool} onAgain={() => setSetup(true)} againLabel="New mock test" />}
    </main>
  );
}
