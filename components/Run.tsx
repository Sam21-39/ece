'use client';
// A run of questions with a clock: the daily test, a chapter test or a mock test.
// Answers are kept in this browser while the run is open (a refresh loses nothing) and sent to
// Firestore as one attempt when it finishes. The clock is saved every 15 seconds, on each answer and when leaving.
import { useEffect, useRef, useState } from 'react';
import { LEVELS, type AnyQuestion, type Question } from '@/content/types';
import Quiz, { type Prior } from './Quiz';
import type { Resp } from '@/lib/grade';
import Icon, { Burst, Ring } from './Icon';
import { useAuth } from '@/lib/auth';
import { recordAttempt } from '@/lib/data';
import { autoGrade } from '@/lib/grade';
import { avg, fmtTime, PASS, updateLocal, useLocal, type RunState } from '@/lib/store';

// ref: 'test:<chapter>' | 'daily:<yyyy-mm-dd>' | 'mock' (the attempt's ref in Firestore)
export type Slot = { kind: 'test' | 'daily' | 'mock'; ref: string; chapter: string };
const keyOf = (subject: string, s: Slot) => `${subject}|${s.ref}`;

// tries = how many attempts at this test Firestore holds (null while loading). A run kept in this
// browser that Firestore no longer knows about (the admin reset her progress) is dropped, so an old
// result or an old attempt number never shows after a reset.
export function useRun(subject: string, slot: Slot, tries?: number | null) {
  const l = useLocal();
  const key = keyOf(subject, slot);
  const run = l?.runs[key];
  const gone = !!run && tries != null && isStale(run, tries);
  useEffect(() => { if (gone) updateLocal((x) => { delete x.runs[key]; }); }, [gone, key]);
  return { loaded: !!l, run: gone ? undefined : run };
}
// A sent run is attempt n, so Firestore holds at least n. An open one is attempt n, so it holds n - 1.
const isStale = (r: RunState, tries: number) => (r.finished && r.sent ? tries < (r.n ?? 1) : tries < (r.n ?? 1) - 1);
// n = which attempt this is (1 = first try, 2+ = redo), shown on the run.
export function startRun(subject: string, slot: Slot, ids: string[], n: number, limit?: number) {
  updateLocal((l) => { l.runs[keyOf(subject, slot)] = { ids, index: 0, r: {}, results: {}, seconds: 0, finished: false, n, ...(limit ? { limit } : {}) }; });
}
const finish = (r: RunState) => { r.finished = true; };
const identOf = (r: RunState) => `${r.n ?? 1}|${r.ids.join(',')}`;
// Scores for every question, grading any answered while answers were hidden.
function scored(run: RunState, pool: Map<string, AnyQuestion>, answers: boolean) {
  const detail: Record<string, number> = {};
  for (const id of run.ids) {
    const q = pool.get(id);
    detail[id] = run.results[id] ?? (answers && q && 'solution' in q && run.r[id] !== undefined ? autoGrade(q as Question, run.r[id]).score : 0);
  }
  return { detail, score: avg(run.ids.map((id) => detail[id])) };
}
const sending = new Set<string>();

export default function RunView({ subject, slot, pool, onAgain, againLabel }: {
  subject: string; slot: Slot; pool: Map<string, AnyQuestion>; onAgain?: () => void; againLabel?: string;
}) {
  const { user, canSeeAnswers: answers } = useAuth();
  const { run } = useRun(subject, slot);
  const key = keyOf(subject, slot);
  // Pause is kept with the run, so a reload doesn't start the clock again.
  const paused = !!run?.paused;
  const [secs, setSecs] = useState<number | null>(null);
  const [sendErr, setSendErr] = useState('');
  const secsRef = useRef(0);
  const live = run && !run.finished && !paused;
  // Celebrate only when the run finishes while it is open here, not on every later visit.
  const wasOpen = useRef<boolean | null>(null);
  const [justDone, setJustDone] = useState(false);
  useEffect(() => {
    if (!run) return;
    if (wasOpen.current && run.finished) setJustDone(true);
    wasOpen.current = !run.finished;
  }, [run]);

  // The clock follows the run on screen: a redo or a new test starts from its own saved time, not the last one's.
  const ident = run ? identOf(run) : '';
  const identRef = useRef('');
  useEffect(() => {
    if (run && identRef.current !== ident) { identRef.current = ident; setSecs(run.seconds); secsRef.current = run.seconds; }
  }, [run, ident]);

  const save = (extra?: (r: RunState) => void) => updateLocal((l) => {
    const r = l.runs[key];
    if (!r) return;
    if (!r.finished && identOf(r) === identRef.current) r.seconds = Math.max(r.seconds, secsRef.current);
    extra?.(r);
  });
  // Answers picked or typed but not checked yet. Finish (or the clock running out) keeps them.
  const drafts = useRef<Record<string, Resp>>({});
  useEffect(() => { drafts.current = {}; }, [ident]);
  const finishAll = (r: RunState) => {
    for (const [id, v] of Object.entries(drafts.current)) if (r.r[id] === undefined && r.ids.includes(id)) r.r[id] = v;
    finish(r);
  };
  const saveRef = useRef(save);
  saveRef.current = save;

  // Send a finished run once (and again on a later visit if it failed, e.g. offline).
  const send = () => {
    if (!run || !run.finished || run.sent || !user || sending.has(key)) return;
    sending.add(key);
    setSendErr('');
    const g = scored(run, pool, answers);
    recordAttempt(user.uid, { subject, chapter: slot.chapter, kind: slot.kind, ref: slot.ref, data: run.ph && Object.keys(run.ph).length ? { ids: run.ids, r: run.r, seconds: run.seconds, ph: run.ph } : { ids: run.ids, r: run.r, seconds: run.seconds } }, answers ? { score: g.score, detail: g.detail } : undefined)
      .then(() => updateLocal((l) => { const r = l.runs[key]; if (r) r.sent = true; }))
      .catch((e) => setSendErr((e as Error).message))
      .finally(() => sending.delete(key));
  };
  const sendRef = useRef(send);
  sendRef.current = send;
  useEffect(() => { sendRef.current(); }, [run?.finished, run?.sent, user]);

  useEffect(() => {
    if (!live) return;
    let n = 0;
    const t = setInterval(() => {
      secsRef.current += 1;
      setSecs(secsRef.current);
      if (run?.limit && secsRef.current >= run.limit) saveRef.current(finishAll);
      else if (++n % 15 === 0) saveRef.current();
    }, 1000);
    const away = () => { if (document.visibilityState === 'hidden') saveRef.current(); };
    document.addEventListener('visibilitychange', away);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', away); saveRef.current(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, run?.limit]);

  // The timer bar stays on screen; the question dots stick just under it, so it never covers them.
  const runRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = runRef.current, bar = box?.querySelector<HTMLElement>('.run-bar');
    if (!box || !bar) return;
    const set = () => box.style.setProperty('--runbar', `${bar.offsetHeight}px`);
    set();
    const o = new ResizeObserver(set);
    o.observe(bar);
    return () => o.disconnect();
  }, [!!run]);
  if (!run) return null;
  const qs = run.ids.map((id) => pool.get(id)).filter(Boolean) as AnyQuestion[];
  const s = secs ?? run.seconds;
  const left = run.limit ? run.limit - s : null;
  const answered = Object.keys(run.r).length;
  const g = scored(run, pool, answers), score = g.score;
  const priors: Record<string, Prior> = Object.fromEntries(Object.entries(run.r).map(([id, r]) => [id, { r, score: run.results[id] }]));
  const label = run.n && run.n > 1 ? `Redo · attempt ${run.n}` : '';

  return (
    <div className="run" ref={runRef}>
      <div className="run-bar">
        <span className={'timer' + (left !== null && left < 120 && !run.finished ? ' low' : '')} role="timer">
          <Icon name="timer" size={18} /> {run.finished ? fmtTime(run.seconds) : left !== null ? `${fmtTime(left)} left` : fmtTime(s)}
        </span>
        {label && <span className="redo-tag"><Icon name="refresh" size={12} /> {label}</span>}
        <span className="run-progress" aria-label={`${answered} of ${qs.length} answered`}>
          <span className="bar"><span style={{ width: `${(answered / Math.max(1, qs.length)) * 100}%` }} /></span>
          <span className="muted small">{answered}/{qs.length}</span>
        </span>
        {!run.finished && (
          <span className="run-actions">
            <button className="small" onClick={() => saveRef.current((r) => { r.paused = !r.paused; })}><Icon name={paused ? 'play' : 'pause'} size={16} />{paused ? 'Resume' : 'Pause'}</button>
            <button className="small" onClick={() => { if (confirm(answers ? 'Finish now? Questions you have not answered count as wrong.' : 'Finish now and send your answers?')) saveRef.current(finishAll); }}>Finish</button>
          </span>
        )}
      </div>
      {run.finished && !run.sent && (
        <p className={sendErr ? 'error' : 'muted'} role="status">
          {sendErr ? <>Your answers are saved on this device but not sent yet: {sendErr} <button className="small" onClick={send}>Send again</button></> : 'Sending your answers…'}
        </p>
      )}
      {run.finished && !answers && (
        <div className="intro-card start-card">
          <span className="start-icon"><Icon name="check" size={26} /></span>
          <b className="result-title">Test submitted.{label ? ` (${label})` : ''}</b>
          <p>Your admin will see your answers. Time taken: {fmtTime(run.seconds)}.</p>
          {onAgain && run.sent && <button className="primary" onClick={onAgain}><Icon name="refresh" size={16} />{againLabel ?? 'Try another'}</button>}
        </div>
      )}
      {run.finished && answers && (
        <div className={'result-card' + (score >= PASS ? ' passed' : '')}>
          <div className="big-score">
            {justDone && score >= PASS && <Burst />}
            <Ring value={score} size={112} stroke={9} tone={score >= PASS ? 'ok' : 'medium'}>
              <span className="ring-big"><b>{Math.round(score * 100)}%</b>{score >= PASS && <Icon name="trophy" size={18} />}</span>
            </Ring>
          </div>
          <div>
            <b className="result-title">{score >= PASS ? (score === 1 ? 'Full marks!' : 'Passed. Well done!') : 'Finished. Keep going!'}</b>
            <p className="muted small">Time taken: {fmtTime(run.seconds)}{label ? ` · ${label}` : ''}</p>
            <ul className="level-result">
              {LEVELS.map((l) => {
                const ids = qs.filter((q) => q.level === l.key);
                if (!ids.length) return null;
                return <li key={l.key}><span className={'lvl ' + l.key}>{l.label}</span> {Math.round(avg(ids.map((q) => g.detail[q.id])) * 100)}% ({ids.length} {ids.length === 1 ? 'question' : 'questions'})</li>;
              })}
            </ul>
            <p className="muted">Look back at every question below. Wrong ones show the worked solution.</p>
            {onAgain && run.sent && <button className="primary" onClick={onAgain}><Icon name="refresh" size={16} />{againLabel ?? 'Try another'}</button>}
          </div>
        </div>
      )}
      {run.finished && !answers ? null : paused && !run.finished ? <p className="paused"><Icon name="pause" size={28} />Paused. Press Resume when you are ready.</p> : (
        <Quiz key={`${ident}|${run.finished ? 'done' : 'live'}`} questions={qs} answers={answers} priors={priors} scores={answers ? run.results : {}} index={Math.min(run.index, qs.length - 1)}
          setIndex={(i) => save((r) => { r.index = i; })}
          onDraft={(id, v) => { if (v === null) delete drafts.current[id]; else drafts.current[id] = v; }}
          onResult={(id, v, sc, pending, photos) => save((r) => {
            delete drafts.current[id];
            r.r[id] = v;
            if (photos?.length) r.ph = { ...r.ph, [id]: photos };
            if (sc !== undefined) r.results[id] = sc;
            // A question still waiting for her written-part marks doesn't end the run.
            if (!pending && Object.keys(r.r).length === r.ids.length) finish(r);
          })} />
      )}
    </div>
  );
}
