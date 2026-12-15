'use client';
import { useMemo, useState } from 'react';
import type { AnyQuestion } from '@/content/types';
import RunView, { startRun, useRun, type Slot } from './Run';
import Gate from './Gate';
import Icon from './Icon';
import { refKey, useAttempts, useChapters, useProgress } from '@/lib/data';
import { pick, PASS, rng } from '@/lib/store';

type Ch = { id: string; title: string };
const slot: Slot = { kind: 'mock', ref: 'mock', chapter: '' };

// 10 multiple choice + 5 short answer from the chosen chapters, 30 minutes, mixed levels.
export default function MockTest({ subject, name, chapters }: { subject: string; name: string; chapters: Ch[] }) {
  return (
    <main className="page">
      <h1 className="page-title"><span className="title-icon"><Icon name="timer" size={24} /></span>Mock test <span className="muted">· {name}</span></h1>
      <Gate subject={subject}><Mock subject={subject} chapters={chapters} /></Gate>
    </main>
  );
}

function Mock({ subject, chapters }: { subject: string; chapters: Ch[] }) {
  const counts = useAttempts(subject);
  const { loaded, run } = useRun(subject, slot, counts ? counts[refKey('mock', 'mock')] ?? 0 : null);
  const progress = useProgress();
  const { data: list, error } = useChapters(subject, chapters.map((c) => c.id));
  const [chosen, setChosen] = useState<string[]>(chapters.map((c) => c.id));
  const [setup, setSetup] = useState(false);
  const pool = useMemo(() => new Map((list ?? []).flatMap((c) => c.questions.map((q) => [q.id, q as AnyQuestion] as const))), [list]);
  if (error) return <p className="error">Could not load the questions: {error}</p>;
  if (!loaded || !counts || !list) return <div className="intro-card skeleton" aria-hidden />;
  const tries = counts[refKey('mock', 'mock')] ?? 0;
  const past = progress?.[subject]?.runs.filter((r) => r.kind === 'mock') ?? [];
  const begin = () => {
    const r = rng(`${subject}:mock:${tries}:${Math.floor(Date.now() / 6e4)}`);
    const qs: AnyQuestion[] = list.filter((c) => chosen.includes(c.id)).flatMap((c): AnyQuestion[] => c.questions);
    const take = (t: AnyQuestion['type'], n: number) => pick(qs.filter((q) => q.type === t), n, r).map((q) => q.id);
    startRun(subject, slot, [...take('mcq', 10), ...take('short', 5)], tries + 1, 30 * 60);
    setSetup(false);
  };
  if (!run || setup) return (
    <div className="intro-card start-card">
      <p>15 questions from across the subject (10 multiple choice, 5 short answer) with a 30-minute clock, like the objective part of the exam. A new set each time.</p>
      <fieldset className="pick-chapters">
        <legend>Chapters to include</legend>
        {chapters.map((c) => (
          <label key={c.id}><input type="checkbox" checked={chosen.includes(c.id)} onChange={(e) => setChosen(e.target.checked ? [...chosen, c.id] : chosen.filter((x) => x !== c.id))} /> {c.title}</label>
        ))}
      </fieldset>
      {past.length > 0 && <p className="past-scores"><span className="muted small">Past mock tests</span>{past.slice(-6).map((h) => <span key={h.id || h.at} className={'score-pill' + (h.score !== null && h.score >= PASS ? ' ok' : '') + (h.redo ? ' redo' : '')} title={h.redo ? `Redo, attempt ${h.n}` : 'First try'}>{h.score === null ? 'waiting' : `${Math.round(h.score * 100)}%`}</span>)}</p>}
      <button className="primary" disabled={!chosen.length} onClick={begin}><Icon name={tries ? 'refresh' : 'play'} size={16} /> {tries ? `Redo the mock test (attempt ${tries + 1})` : 'Start the mock test'}</button>
    </div>
  );
  return <RunView subject={subject} slot={slot} pool={pool} onAgain={() => setSetup(true)} againLabel={`New mock test (attempt ${tries + 1})`} />;
}
