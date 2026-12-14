'use client';
// Preparation sets inside a chapter: revision flip cards and the exam-style set.
import { useEffect, useMemo, useState } from 'react';
import type { Card, ExamQ } from '@/content/types';
import Tex from './Tex';
import Icon from './Icon';
import { chapterOf, update, useSubject } from '@/lib/store';

export function Revise({ subject, chapterId, cards }: { subject: string; chapterId: string; cards: Card[] }) {
  const p = useSubject(subject);
  const marks = p?.chapters[chapterId]?.cards ?? {};
  const [mode, setMode] = useState<'all' | 'again'>('all');
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const deck = useMemo(() => (mode === 'again' ? order.filter((i) => marks[i] !== 1) : order), [mode, order, marks]);
  const i = deck[Math.min(pos, deck.length - 1)];
  const known = Object.values(marks).filter((v) => v === 1).length;

  const mark = (v: 1 | 0) => {
    update(subject, (pr) => { const c = chapterOf(pr, chapterId); (c.cards ??= {})[i] = v; });
    setFlipped(false);
    // In "again" mode a known card leaves the deck, so the same position shows the next one.
    if (!(mode === 'again' && v === 1)) setPos((x) => (x + 1) % Math.max(1, deck.length));
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea,button')) return;
      if (e.key === ' ') { e.preventDefault(); setFlipped((f) => !f); }
      if (e.key === 'ArrowRight') { setFlipped(false); setPos((x) => (x + 1) % Math.max(1, deck.length)); }
      if (e.key === 'ArrowLeft') { setFlipped(false); setPos((x) => (x - 1 + deck.length) % Math.max(1, deck.length)); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [deck.length]);

  return (
    <div className="revise">
      <div className="ex-head">
        <div className="level-chips">
          <button className={'chip' + (mode === 'all' ? ' active' : '')} onClick={() => { setMode('all'); setPos(0); setFlipped(false); }}><Icon name="cards" size={15} />All <span className="count">{cards.length}</span></button>
          <button className={'chip' + (mode === 'again' ? ' active' : '')} onClick={() => { setMode('again'); setPos(0); setFlipped(false); }}><Icon name="refresh" size={15} />Still learning <span className="count">{cards.length - known}</span></button>
          <button className="chip" onClick={() => { setOrder([...order].sort(() => Math.random() - 0.5)); setPos(0); setFlipped(false); }}><Icon name="shuffle" size={15} />Shuffle</button>
        </div>
      </div>
      <div className="known-line">
        <span className="bar"><span style={{ width: `${(known / Math.max(1, cards.length)) * 100}%` }} /></span>
        <span className="muted small">{known} of {cards.length} known</span>
      </div>
      {i === undefined ? <p className="empty"><Icon name="trophy" size={28} />Every card is marked as known. Switch to All cards to go through them again.</p> : (
        <>
          {/* keyed by card, so a new card arrives face up instead of spinning back and showing its answer */}
          <button key={`${mode}-${i}`} className={'flip' + (flipped ? ' flipped' : '') + (marks[i] === 1 ? ' known' : '')} onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Show the question side' : 'Show the answer'}>
            <span className="flip-in">
              <span className="face front"><span className="qtype"><Icon name="bulb" size={15} />Card {pos + 1} of {deck.length}{marks[i] === 1 ? <span className="known-tag"><Icon name="check" size={12} stroke={3} /> known</span> : null}</span><Tex text={cards[i].front} /><span className="muted small flip-hint"><Icon name="refresh" size={14} /> Tap or press Space to turn over</span></span>
              <span className="face back"><span className="qtype"><Icon name="sparkle" size={15} />Answer</span><Tex text={cards[i].back} /></span>
            </span>
          </button>
          <div className="nav center">
            <button onClick={() => mark(0)} disabled={!flipped}><Icon name="refresh" size={17} />Again</button>
            <button className="primary" onClick={() => mark(1)} disabled={!flipped}><Icon name="check" size={17} />Got it</button>
          </div>
        </>
      )}
    </div>
  );
}

export function ExamSet({ subject, chapterId, set }: { subject: string; chapterId: string; set: ExamQ[] }) {
  const p = useSubject(subject);
  const saved = p?.chapters[chapterId]?.exam ?? {};
  const total = set.reduce((a, q) => a + q.marks, 0);
  const got = set.reduce((a, q) => a + (saved[q.id] ?? 0) * q.marks, 0);
  return (
    <div className="exam-set">
      <div className="ex-head">
        <p className="muted">Write each answer in your notebook as you would in the exam, then open the model answer and tick the points you covered. Group B style questions are 5 marks, Group C style are 15.</p>
        {Object.keys(saved).length > 0 && <span className="badge">{Math.round(got * 10) / 10} of {total} marks</span>}
      </div>
      <ol className="exam-list">{set.map((q, i) => <ExamCard key={q.id} n={i + 1} q={q} saved={saved[q.id]} onSave={(v) => update(subject, (pr) => { (chapterOf(pr, chapterId).exam ??= {})[q.id] = v; })} />)}</ol>
    </div>
  );
}

function ExamCard({ n, q, saved, onSave }: { n: number; q: ExamQ; saved?: number; onSave: (v: number) => void }) {
  const [open, setOpen] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(() => q.points.map(() => false));
  return (
    <li className="qcard exam-q">
      <div className="qtype"><Icon name="pen" size={14} />Question {n} <span className="marks-tag">{q.marks} marks</span>{saved !== undefined && <span className="marks-tag ok">you: {Math.round(saved * q.marks * 10) / 10}</span>}</div>
      <Tex text={q.prompt} className="prompt" />
      {!open ? <button onClick={() => setOpen(true)}><Icon name="file" size={17} />I&apos;ve written my answer: show the model answer</button> : (
        <>
          <div className="model"><b>Model answer</b><Tex text={q.model} /></div>
          <p className="muted small">Tick each point your answer covers:</p>
          <ul className="points">
            {q.points.map((pt, k) => (
              <li key={k}><label><input type="checkbox" checked={ticks[k]} onChange={(e) => setTicks(ticks.map((t, j) => (j === k ? e.target.checked : t)))} /><Tex text={pt} className="inline" /></label></li>
            ))}
          </ul>
          <button className="primary" onClick={() => { onSave(ticks.filter(Boolean).length / q.points.length); setOpen(false); }}>
            Save: {Math.round((ticks.filter(Boolean).length / q.points.length) * q.marks * 10) / 10} of {q.marks}
          </button>
        </>
      )}
    </li>
  );
}
