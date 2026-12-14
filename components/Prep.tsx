'use client';
// Preparation sets inside a chapter: revision flip cards and the exam-style set.
import { useEffect, useMemo, useState } from 'react';
import type { Card, ExamBody, ExamQ } from '@/content/types';
import Tex from './Tex';
import Icon from './Icon';
import { useAuth } from '@/lib/auth';
import { recordAttempt, refKey, useAttempts, type QStat } from '@/lib/data';
import { updateLocal, useLocal } from '@/lib/store';

// Card marks ("got it" / "again") are her own flashcard notes, kept on this device only.
export function Revise({ cardKey, cards }: { cardKey: string; cards: Card[] }) {
  const l = useLocal();
  const marks = useMemo(() => l?.cards[cardKey] ?? {}, [l, cardKey]);
  const [mode, setMode] = useState<'all' | 'again'>('all');
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const deck = useMemo(() => (mode === 'again' ? order.filter((i) => marks[i] !== 1) : order), [mode, order, marks]);
  const i = deck[Math.min(pos, deck.length - 1)];
  const known = Object.values(marks).filter((v) => v === 1).length;

  const mark = (v: 1 | 0) => {
    updateLocal((x) => { (x.cards[cardKey] ??= {})[i] = v; });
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

// Exam-style set. She writes each answer (here or on paper). With answers shown she compares it with the
// model answer and ticks the points she covered; otherwise the answer is saved for Sumit to mark.
export function ExamSet({ subject, chapterId, set, answers, stats }: { subject: string; chapterId: string; set: (ExamQ | ExamBody)[]; answers: boolean; stats?: Record<string, QStat> }) {
  const total = set.reduce((a, q) => a + q.marks, 0);
  const graded = set.filter((q) => stats?.[q.id]?.latest != null);
  const got = graded.reduce((a, q) => a + (stats![q.id].latest ?? 0) * q.marks, 0);
  return (
    <div className="exam-set">
      <div className="ex-head">
        <p className="muted">{answers
          ? 'Write each answer below or in your notebook as you would in the exam, then open the model answer and tick the points you covered.'
          : 'Write each answer below as you would in the exam and save it. Sumit will mark it.'} Group B style questions are 5 marks, Group C style are 15.</p>
        {stats && graded.length > 0 && <span className="badge">{Math.round(got * 10) / 10} of {total} marks</span>}
      </div>
      <ol className="exam-list">{set.map((q, i) => <ExamCard key={q.id} n={i + 1} subject={subject} chapterId={chapterId} q={q} answers={answers} stat={stats?.[q.id]} />)}</ol>
    </div>
  );
}

function ExamCard({ n, subject, chapterId, q, answers, stat }: { n: number; subject: string; chapterId: string; q: ExamQ | ExamBody; answers: boolean; stat?: QStat }) {
  const { user } = useAuth();
  const counts = useAttempts(subject);
  const tries = counts?.[refKey('exam', q.id)] ?? 0;
  const full = answers && 'model' in q ? q : null;
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(() => (full ? full.points.map(() => false) : []));
  const [state, setState] = useState<'' | 'saving' | 'saved' | 'error'>('');
  const [err, setErr] = useState('');
  const save = async (score?: number) => {
    if (!user) return;
    setState('saving');
    try {
      await recordAttempt(user.uid, { subject, chapter: chapterId, kind: 'exam', ref: q.id, data: { text } }, score === undefined ? undefined : { score });
      setState('saved'); setOpen(false);
    } catch (e) { setState('error'); setErr((e as Error).message); }
  };
  const again = () => { setText(''); setTicks(ticks.map(() => false)); setState(''); };
  const sel = ticks.filter(Boolean).length;
  return (
    <li className="qcard exam-q">
      <div className="qtype"><Icon name="pen" size={14} />Question {n} <span className="marks-tag">{q.marks} marks</span>
        {stat?.latest != null && <span className="marks-tag ok">you: {Math.round(stat.latest * q.marks * 10) / 10}</span>}
        {stat && stat.latest === null && <span className="marks-tag">waiting for marking</span>}
        {tries > 0 && state !== 'saved' && <span className="redo-tag"><Icon name="refresh" size={12} /> Redo · attempt {tries + 1}</span>}
      </div>
      <Tex text={q.prompt} className="prompt" />
      {state === 'saved' ? (
        <div className="verdict neutral" role="status">
          <span className="verdict-icon" aria-hidden><Icon name="check" size={18} stroke={3} /></span>
          <b>Saved{tries > 1 ? ` (attempt ${tries})` : ''}.</b>{full ? '' : ' Sumit will mark it.'}
          <button className="small" onClick={again}><Icon name="refresh" size={15} /> Write it again</button>
        </div>
      ) : (
        <>
          <textarea className="answer-text" rows={6} value={text} onChange={(e) => setText(e.target.value)} disabled={state === 'saving'}
            placeholder={full ? 'Write your answer here (optional), or in your notebook' : 'Write your answer here'} />
          {!full ? (
            <button className="primary" disabled={!text.trim() || state === 'saving'} onClick={() => save()}><Icon name="file" size={17} /> Save answer</button>
          ) : !open ? <button onClick={() => setOpen(true)}><Icon name="file" size={17} />I&apos;ve written my answer: show the model answer</button> : (
            <>
              <div className="model"><b>Model answer</b><Tex text={full.model} /></div>
              <p className="muted small">Tick each point your answer covers:</p>
              <ul className="points">
                {full.points.map((pt, k) => (
                  <li key={k}><label><input type="checkbox" checked={ticks[k]} onChange={(e) => setTicks(ticks.map((t, j) => (j === k ? e.target.checked : t)))} /><Tex text={pt} className="inline" /></label></li>
                ))}
              </ul>
              <button className="primary" disabled={state === 'saving'} onClick={() => save(sel / full.points.length)}>
                Save: {Math.round((sel / full.points.length) * q.marks * 10) / 10} of {q.marks}
              </button>
            </>
          )}
          {state === 'error' && <p className="error small" role="alert">Not saved: {err}</p>}
        </>
      )}
    </li>
  );
}
