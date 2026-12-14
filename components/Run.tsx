'use client';
// A run of questions with a clock: the daily test, a chapter test or a mock test.
// The clock counts in this component and is saved every 15 seconds, on each answer and when leaving,
// so progress sync isn't triggered every second.
import { useEffect, useRef, useState } from 'react';
import { LEVELS, type Question } from '@/content/types';
import Quiz from './Quiz';
import Icon, { Burst, Ring } from './Icon';
import { avg, fmtTime, PASS, runScore, today, update, useSubject, type RunState, type SubjectProgress } from '@/lib/store';

export type Slot = { kind: 'daily'; key: string } | { kind: 'run'; key: string };
const get = (p: SubjectProgress, s: Slot): RunState | undefined => (s.kind === 'daily' ? p.daily[s.key] : p.runs[s.key]);
const histKey = (s: Slot) => (s.kind === 'daily' ? 'daily' : s.key);

export function useRun(subject: string, slot: Slot) {
  const p = useSubject(subject);
  return { p, run: p ? get(p, slot) : undefined };
}
export function startRun(subject: string, slot: Slot, ids: string[], limit?: number) {
  update(subject, (p) => {
    const r: RunState = { ids, index: 0, results: {}, seconds: 0, finished: false, ...(limit ? { limit } : {}) };
    if (slot.kind === 'daily') p.daily[slot.key] = r; else p.runs[slot.key] = r;
  });
}
function finish(p: SubjectProgress, slot: Slot, r: RunState) {
  if (r.finished) return;
  r.finished = true;
  (p.history[histKey(slot)] ??= []).push({ at: today(), score: runScore(r), seconds: r.seconds, n: r.ids.length });
}

export default function RunView({ subject, slot, pool, onAgain, againLabel }: {
  subject: string; slot: Slot; pool: Map<string, Question>; onAgain?: () => void; againLabel?: string;
}) {
  const { run } = useRun(subject, slot);
  const [paused, setPaused] = useState(false);
  const [secs, setSecs] = useState<number | null>(null);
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

  useEffect(() => { if (run && secs === null) { setSecs(run.seconds); secsRef.current = run.seconds; } }, [run, secs]);

  const save = (extra?: (r: RunState, p: SubjectProgress) => void) => update(subject, (p) => {
    const r = get(p, slot);
    if (!r) return;
    if (!r.finished) r.seconds = Math.max(r.seconds, secsRef.current);
    extra?.(r, p);
  });
  const saveRef = useRef(save);
  saveRef.current = save;

  useEffect(() => {
    if (!live) return;
    let n = 0;
    const t = setInterval(() => {
      secsRef.current += 1;
      setSecs(secsRef.current);
      if (run?.limit && secsRef.current >= run.limit) saveRef.current((r, p) => finish(p, slot, r));
      else if (++n % 15 === 0) saveRef.current();
    }, 1000);
    const away = () => { if (document.visibilityState === 'hidden') saveRef.current(); };
    document.addEventListener('visibilitychange', away);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', away); saveRef.current(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, run?.limit]);

  if (!run) return null;
  const qs = run.ids.map((id) => pool.get(id)).filter(Boolean) as Question[];
  const s = secs ?? run.seconds;
  const left = run.limit ? run.limit - s : null;
  const answered = Object.keys(run.results).length;
  const score = runScore(run);

  return (
    <div className="run">
      <div className="run-bar">
        <span className={'timer' + (left !== null && left < 120 && !run.finished ? ' low' : '')} role="timer">
          <Icon name="timer" size={18} /> {run.finished ? fmtTime(run.seconds) : left !== null ? `${fmtTime(left)} left` : fmtTime(s)}
        </span>
        <span className="run-progress" aria-label={`${answered} of ${qs.length} answered`}>
          <span className="bar"><span style={{ width: `${(answered / Math.max(1, qs.length)) * 100}%` }} /></span>
          <span className="muted small">{answered}/{qs.length}</span>
        </span>
        {!run.finished && (
          <span className="run-actions">
            <button className="small" onClick={() => { setPaused(!paused); saveRef.current(); }}><Icon name={paused ? 'play' : 'pause'} size={16} />{paused ? 'Resume' : 'Pause'}</button>
            <button className="small" onClick={() => { if (confirm('Finish now? Questions you have not answered count as wrong.')) saveRef.current((r, p) => finish(p, slot, r)); }}>Finish</button>
          </span>
        )}
      </div>
      {run.finished && (
        <div className={'result-card' + (score >= PASS ? ' passed' : '')}>
          <div className="big-score">
            {justDone && score >= PASS && <Burst />}
            <Ring value={score} size={112} stroke={9} tone={score >= PASS ? 'ok' : 'medium'}>
              <span className="ring-big"><b>{Math.round(score * 100)}%</b>{score >= PASS && <Icon name="trophy" size={18} />}</span>
            </Ring>
          </div>
          <div>
            <b className="result-title">{score >= PASS ? (score === 1 ? 'Full marks!' : 'Passed. Well done!') : 'Finished. Keep going!'}</b>
            <p className="muted small">Time taken: {fmtTime(run.seconds)}</p>
            <ul className="level-result">
              {LEVELS.map((l) => {
                const ids = qs.filter((q) => q.level === l.key);
                if (!ids.length) return null;
                return <li key={l.key}><span className={'lvl ' + l.key}>{l.label}</span> {Math.round(avg(ids.map((q) => run.results[q.id] ?? 0)) * 100)}% ({ids.length} questions)</li>;
              })}
            </ul>
            <p className="muted">Look back at every question below. Wrong ones show the worked solution.</p>
            {onAgain && <button className="primary" onClick={onAgain}><Icon name="refresh" size={16} />{againLabel ?? 'Try another'}</button>}
          </div>
        </div>
      )}
      {paused ? <p className="paused"><Icon name="pause" size={28} />Paused. Press Resume when you are ready.</p> : (
        <Quiz questions={qs} results={run.results} index={Math.min(run.index, qs.length - 1)}
          setIndex={(i) => save((r) => { r.index = i; })}
          onResult={(id, v) => save((r, p) => {
            r.results[id] = v;
            if (Object.keys(r.results).length === r.ids.length) finish(p, slot, r);
          })} />
      )}
    </div>
  );
}
