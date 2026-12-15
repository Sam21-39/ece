'use client';
import Link from 'next/link';
import { useMemo } from 'react';
import type { AnyQuestion } from '@/content/types';
import RunView, { startRun, useRun, type Slot } from './Run';
import Gate from './Gate';
import Icon from './Icon';
import { refKey, useAttempts, useChapters, useProgress } from '@/lib/data';
import { dailyStreak, pick, rng, today } from '@/lib/store';

type Ch = { id: string; title: string };

export default function DailyTest({ subject, name, base, chapters }: { subject: string; name: string; base: string; chapters: Ch[] }) {
  return (
    <main className="page">
      <h1 className="page-title"><span className="title-icon"><Icon name="sun" size={24} /></span>Daily test <span className="muted">· {name}</span></h1>
      <Gate subject={subject}><Daily subject={subject} base={base} chapters={chapters} /></Gate>
    </main>
  );
}

function Daily({ subject, base, chapters }: { subject: string; base: string; chapters: Ch[] }) {
  const date = today();
  const slot: Slot = { kind: 'daily', ref: `daily:${date}`, chapter: '' };
  const counts = useAttempts(subject);
  const { loaded, run } = useRun(subject, slot, counts ? counts[refKey('daily', slot.ref)] ?? 0 : null);
  const progress = useProgress();
  const { data: list, error } = useChapters(subject, chapters.map((c) => c.id));
  const pool = useMemo(() => new Map((list ?? []).flatMap((c) => c.questions.map((q) => [q.id, q as AnyQuestion] as const))), [list]);
  if (error) return <p className="error">Could not load the questions: {error}</p>;
  if (!loaded || !counts || !list) return <div className="intro-card skeleton" aria-hidden />;
  // Chapters she has practised: at least half of their questions answered once.
  const ready = list.filter((c) => c.questions.filter((q) => counts[refKey('q', q.id)]).length * 2 >= c.questions.length);
  const tries = counts[refKey('daily', slot.ref)] ?? 0;
  const days = new Set((progress?.[subject]?.runs ?? []).filter((r) => r.kind === 'daily').map((r) => r.ref.slice(6)));
  const streak = progress ? dailyStreak(days) : 0;
  const begin = () => {
    // Same seed all day, so a redo of today's test asks the same questions.
    const r = rng(subject + date);
    const qs: AnyQuestion[] = ready.flatMap((c): AnyQuestion[] => c.questions);
    const take = (t: AnyQuestion['type'], n: number) => pick(qs.filter((q) => q.type === t), n, r).map((q) => q.id);
    startRun(subject, slot, [...take('mcq', 5), ...take('short', 5), ...take('long', 2)], tries + 1);
  };
  const again = `Redo today's test (attempt ${tries + 1})`;

  if (!ready.length) {
    // The chapter closest to unlocking it, and how many more answers that needs. A chapter she
    // has already started comes first, so the hint points to where she is working, not a shorter chapter.
    const near = list.map((c) => {
      const answered = c.questions.filter((q) => counts[refKey('q', q.id)]).length;
      return { id: c.id, title: chapters.find((x) => x.id === c.id)?.title ?? c.title, answered, left: Math.max(1, Math.ceil(c.questions.length / 2) - answered) };
    }).sort((a, b) => Number(b.answered > 0) - Number(a.answered > 0) || a.left - b.left)[0];
    return (
      <div className="intro-card start-card">
        <span className="start-icon"><Icon name="lock" size={26} /></span>
        <p>The daily test uses questions from chapters you have practised (at least half of a chapter&apos;s practice questions answered).</p>
        {near && <p><b>{near.left} more practice answer{near.left === 1 ? '' : 's'}</b> in {near.title} unlock{near.left === 1 ? 's' : ''} it.</p>}
        <Link className="button primary" href={`${base}/${near?.id ?? chapters[0]?.id}#practice`}><Icon name="play" size={16} /> Practise {near?.title ?? chapters[0]?.title}</Link>
      </div>
    );
  }
  if (!run) return (
    <div className="intro-card start-card">
      <span className="start-icon"><Icon name="calendar" size={26} /></span>
      <p><b>{date}</b> · 12 questions from {ready.map((c) => c.title).join(', ')}.</p>
      <p>5 multiple choice, 5 short answer and 2 long answer, a fresh set every day. There is no time limit; the clock just shows how long you took. You can pause, and your place is saved.</p>
      {streak > 0 && <p className="streak-badge"><Icon name="flame" size={18} /> {streak} {streak === 1 ? 'day' : 'days'} of daily tests in a row · keep it going today</p>}
      <button className="primary" onClick={begin}><Icon name={tries ? 'refresh' : 'play'} size={16} /> {tries ? again : "Start today's test"}</button>
    </div>
  );
  return <RunView subject={subject} slot={slot} pool={pool} onAgain={begin} againLabel={again} />;
}
