'use client';
// Preparation sets inside a chapter: revision flip cards and the exam-style set.
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Card, ExamBody, ExamQ } from '@/content/types';
import Tex from './Tex';
import Icon from './Icon';
import { useAuth } from '@/lib/auth';
import { recordAttempt, refKey, useAttempts, type QStat } from '@/lib/data';
import { updateLocal, useLocal } from '@/lib/store';
import { rotate, savePhoto, shrink } from '@/lib/photo';

const MAX_PHOTOS = 4;
type Page = { key: number; url: string | null; was?: string | null };
let nextKey = 1;

// Card marks ("got it" / "again") are her own flashcard notes, kept on this device only.
export function Revise({ cardKey, cards }: { cardKey: string; cards: Card[] }) {
  const l = useLocal();
  const marks = useMemo(() => l?.cards[cardKey] ?? {}, [l, cardKey]);
  const [mode, setMode] = useState<'all' | 'again'>('all');
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = useRef<HTMLButtonElement>(null);
  useEffect(() => { card.current?.focus({ preventScroll: true }); }, []);
  const deck = useMemo(() => (mode === 'again' ? order.filter((i) => marks[i] !== 1) : order), [mode, order, marks]);
  const i = deck[Math.min(pos, deck.length - 1)];
  const known = Object.values(marks).filter((v) => v === 1).length;

  const mark = (v: 1 | 0) => {
    updateLocal((x) => { (x.cards[cardKey] ??= {})[i] = v; });
    setFlipped(false);
    // In "again" mode a known card leaves the deck, so the same position shows the next one.
    if (!(mode === 'again' && v === 1)) setPos((x) => (x + 1) % Math.max(1, deck.length));
    setTimeout(() => card.current?.focus({ preventScroll: true }), 0); // so Space turns the next card
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input,textarea,select')) return;
      // A focused button in the cards area keeps its own Space; elsewhere (e.g. the tab just clicked) Space turns the card.
      if (t.closest('.revise button, .revise a')) return;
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
          <button ref={card} key={`${mode}-${i}`} className={'flip' + (flipped ? ' flipped' : '') + (marks[i] === 1 ? ' known' : '')} onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Show the question side' : 'Show the answer'}>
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
// model answer and ticks the points she covered; otherwise the answer is saved for the admin to mark.
export function ExamSet({ subject, chapterId, set, answers, stats }: { subject: string; chapterId: string; set: (ExamQ | ExamBody)[]; answers: boolean; stats?: Record<string, QStat> }) {
  const total = set.reduce((a, q) => a + q.marks, 0);
  const graded = set.filter((q) => stats?.[q.id]?.latest != null);
  const got = graded.reduce((a, q) => a + (stats![q.id].latest ?? 0) * q.marks, 0);
  return (
    <div className="exam-set">
      <div className="ex-head">
        <p className="muted">{answers
          ? 'Write each answer below or in your notebook as you would in the exam, then open the model answer and tick the points you covered.'
          : 'Write each answer on paper as you would in the exam and add a photo of it, or type it below. The admin will mark it.'} Group B style questions are 5 marks, Group C style are 15.</p>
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
  // Pages of a handwritten answer: JPEG data URLs made smaller on the phone, not saved until Save.
  // A page with url null is still being prepared.
  const [photos, setPhotos] = useState<Page[]>([]);
  const [view, setView] = useState<number | null>(null);
  const [saving, setSaving] = useState('');
  const [err, setErr] = useState('');
  const [open, setOpen] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(() => (full ? full.points.map(() => false) : []));
  const [state, setState] = useState<'' | 'saving' | 'saved' | 'error'>('');
  const busy = photos.some((p) => !p.url);
  const lock = busy || state === 'saving';
  const fail = (m: string) => { setState('error'); setErr(m); };
  const patch = (key: number, url: string | null) => setPhotos((ps) => (url === null ? ps.filter((p) => p.key !== key) : ps.map((p) => (p.key === key ? { ...p, url } : p))));
  // Add new pages, or replace one page (replace = its key).
  const addPhotos = async (files: FileList | null, replace?: number) => {
    if (!files?.length) return;
    setErr(''); if (state === 'error') setState('');
    const room = replace === undefined ? MAX_PHOTOS - photos.length : 1;
    const list = [...files].slice(0, room);
    if (files.length > room) fail(`Up to ${MAX_PHOTOS} pages per answer.`);
    const keys = list.map(() => nextKey++);
    if (replace === undefined) setPhotos((ps) => [...ps, ...keys.map((key) => ({ key, url: null }))]);
    else { keys[0] = replace; setPhotos((ps) => ps.map((p) => (p.key === replace ? { ...p, url: null, was: p.url ?? p.was } : p))); }
    for (let i = 0; i < list.length; i++) {
      try { patch(keys[i], await shrink(list[i])); } catch (e) {
        fail((e as Error).message);
        if (replace === undefined) patch(keys[i], null);
        else setPhotos((ps) => ps.flatMap((p) => (p.key !== replace ? [p] : p.was ? [{ ...p, url: p.was }] : [])));
      }
    }
  };
  const turn = async (key: number) => {
    const p = photos.find((x) => x.key === key);
    if (!p?.url) return;
    setPhotos((ps) => ps.map((x) => (x.key === key ? { ...x, url: null, was: p.url } : x)));
    try { patch(key, await rotate(p.url)); } catch (e) { patch(key, p.url); fail((e as Error).message); }
  };
  const move = (k: number, by: number) => setPhotos((ps) => { const a = [...ps]; [a[k], a[k + by]] = [a[k + by], a[k]]; return a; });
  const save = async (score?: number) => {
    if (!user) return;
    setState('saving');
    try {
      // Photos first, so the attempt can list them. A photo saved without its attempt is only ever unused.
      const ids: string[] = [];
      for (let k = 0; k < photos.length; k++) {
        setSaving(`Saving page ${k + 1} of ${photos.length}…`);
        ids.push(await savePhoto(user.uid, photos[k].url!));
      }
      setSaving('');
      await recordAttempt(user.uid, { subject, chapter: chapterId, kind: 'exam', ref: q.id, data: ids.length ? { text, photos: ids } : { text } }, score === undefined ? undefined : { score });
      setState('saved'); setOpen(false);
    } catch (e) { setSaving(''); fail(`Not saved: ${(e as Error).message}`); }
  };
  const again = () => { setText(''); setPhotos([]); setView(null); setTicks(ticks.map(() => false)); setState(''); };
  const sel = ticks.filter(Boolean).length;
  return (
    <li className="qcard exam-q">
      <div className="qtype"><Icon name="pen" size={14} />Question {n} <span className="marks-tag">{q.marks} marks</span>
        {stat?.latest != null && <span className="marks-tag ok">you: {Math.round(stat.latest * q.marks * 10) / 10}</span>}
        {stat && stat.latest === null && <span className="marks-tag">waiting for marking</span>}
        {tries > 0 && state !== 'saved' && state !== 'saving' && <span className="redo-tag"><Icon name="refresh" size={12} /> Redo · attempt {tries + 1}</span>}
      </div>
      <Tex text={q.prompt} className="prompt" />
      {state === 'saved' ? (
        <div className="verdict neutral" role="status">
          <span className="verdict-icon" aria-hidden><Icon name="check" size={18} stroke={3} /></span>
          <b>Saved{tries > 1 ? ` (attempt ${tries})` : ''}.</b>{full ? '' : ' The admin will mark it.'}
          <button className="small" onClick={again}><Icon name="refresh" size={15} /> Write it again</button>
        </div>
      ) : (
        <>
          {(
            <div className="photo-box">
              {photos.length > 0 && (
                <ol className="photo-list">{photos.map((p, k) => (
                  <li key={p.key}>
                    <span className="photo-page">Page {k + 1}</span>
                    {p.url ? (
                      <button className="photo-open" onClick={() => setView(k)} aria-label={`Show page ${k + 1} bigger`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.url} alt={`Page ${k + 1} of your answer`} />
                      </button>
                    ) : <div className="photo-wait" role="status">Preparing photo…</div>}
                    <div className="photo-tools">
                      <button className="small" disabled={!p.url || lock} onClick={() => void turn(p.key)} aria-label={`Rotate page ${k + 1}`}><Icon name="refresh" size={14} /> Rotate</button>
                      <label className={'button small' + (!p.url || lock ? ' disabled' : '')}>
                        <Icon name="camera" size={14} /> Replace
                        <input type="file" accept="image/*" hidden disabled={!p.url || lock} onChange={(e) => { void addPhotos(e.target.files, p.key); e.target.value = ''; }} />
                      </label>
                      <button className="small" disabled={k === 0 || lock} onClick={() => move(k, -1)} aria-label={`Move page ${k + 1} up`}><Icon name="chevron-up" size={14} /></button>
                      <button className="small" disabled={k === photos.length - 1 || lock} onClick={() => move(k, 1)} aria-label={`Move page ${k + 1} down`}><Icon name="chevron-down" size={14} /></button>
                      <button className="small danger" disabled={!p.url || lock} onClick={() => setPhotos(photos.filter((x) => x.key !== p.key))} aria-label={`Remove page ${k + 1}`}><Icon name="x" size={14} /> Remove</button>
                    </div>
                  </li>
                ))}</ol>
              )}
              {photos.length < MAX_PHOTOS && (
                <div className="photo-add">
                  <label className={'button' + (lock ? ' disabled' : '')}>
                    <Icon name="camera" size={17} /> {photos.length ? 'Take another page' : 'Take a photo'}
                    <input type="file" accept="image/*" capture="environment" hidden disabled={lock} onChange={(e) => { void addPhotos(e.target.files); e.target.value = ''; }} />
                  </label>
                  <label className={'button' + (lock ? ' disabled' : '')}>
                    <Icon name="file" size={17} /> Choose from gallery
                    <input type="file" accept="image/*" multiple hidden disabled={lock} onChange={(e) => { void addPhotos(e.target.files); e.target.value = ''; }} />
                  </label>
                </div>
              )}
              <p className="muted small">Up to {MAX_PHOTOS} pages. Photos are made smaller on your phone before they are saved.</p>
              {view !== null && photos[view]?.url && (
                <div className="photo-view" role="dialog" aria-modal="true" aria-label={`Page ${view + 1}`} onClick={() => setView(null)} onKeyDown={(e) => { if (e.key === 'Escape') setView(null); }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photos[view].url!} alt={`Page ${view + 1} of your answer`} />
                  <button className="small" autoFocus onClick={() => setView(null)}><Icon name="x" size={14} /> Close</button>
                </div>
              )}
            </div>
          )}
          <textarea className="answer-text" rows={full ? 6 : 3} value={text} onChange={(e) => setText(e.target.value)} disabled={state === 'saving'}
            placeholder={full ? 'Write your answer here (optional), or in your notebook' : 'Or type your answer here'} />
          {!full ? (
            <button className="primary" disabled={(!text.trim() && !photos.length) || lock} onClick={() => save()}><Icon name="file" size={17} /> {state === 'saving' ? saving || 'Saving…' : 'Save answer'}</button>
          ) : !open ? <button onClick={() => setOpen(true)}><Icon name="file" size={17} />I&apos;ve written my answer: show the model answer</button> : (
            <>
              <div className="model"><b>Model answer</b><Tex text={full.model} /></div>
              <p className="muted small">Tick each point your answer covers:</p>
              <ul className="points">
                {full.points.map((pt, k) => (
                  <li key={k}><label><input type="checkbox" checked={ticks[k]} onChange={(e) => setTicks(ticks.map((t, j) => (j === k ? e.target.checked : t)))} /><Tex text={pt} className="inline" /></label></li>
                ))}
              </ul>
              <button className="primary" disabled={lock} onClick={() => save(sel / full.points.length)}>
                Save: {Math.round((sel / full.points.length) * q.marks * 10) / 10} of {q.marks}
              </button>
            </>
          )}
          {state === 'error' && <p className="error small" role="alert">{err}</p>}
        </>
      )}
    </li>
  );
}
