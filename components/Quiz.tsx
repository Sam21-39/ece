'use client';
import { useEffect, useRef, useState } from 'react';
import { isWrittenPart, LEVELS, type Answer, type AnyQuestion, type AnswerPart, type ChapterKeys, type KeyFields, type Question, type WrittenPart } from '@/content/types';
import { preview, unreadable } from '@/lib/check';
import { partMarks, type Resp } from '@/lib/grade';
import Tex from './Tex';
import { keepClear, underTopBars } from '@/lib/clear';
import Icon from './Icon';
import PhotoPicker, { pagesBusy, savePages, type Page } from './PhotoPicker';
import { useAuth } from '@/lib/auth';

// "min^-1" or "S cm^2 mol^-1" as TeX with raised powers.
function unitTex(u: string) {
  const parts = u.trim().split(/\s+/).map((t) => `\\mathrm{${t.replace(/%/g, '\\%').replace(/\^(-?\d+)/g, '^{$1}')}}`);
  return `$${parts.join('\\,')}$`;
}

function ExprInput({ a, value, onChange, onEnter, autoFocus, disabled }: { a: { unit?: string; text?: true }; value: string; onChange: (v: string) => void; onEnter: () => void; autoFocus?: boolean; disabled?: boolean }) {
  const p = value && !a.text ? preview(value) : null;
  return (
    <div className="expr">
      <div className="expr-row">
        <input
          value={value}
          autoFocus={autoFocus}
          disabled={disabled}
          spellCheck={false}
          placeholder={a.text || !a.unit ? 'Type your answer' : 'Type the number'}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onEnter(); } }}
        />
        {a.unit && <span className="unit">{a.unit.includes('^') ? <Tex className="inline" text={unitTex(a.unit)} /> : a.unit}</span>}
      </div>
      {!a.text && <div className="expr-preview">{value ? (p ? <Tex text={`$${p}$`} /> : <span className="muted">keep typing…</span>) : !a.unit ? <span className="muted small">Use ^ for powers and / to divide, like x^2/3.</span> : null}</div>}
    </div>
  );
}

// "Expected" text for an auto-checked answer.
const expected = (a: Answer) => (a.text ? a.answer : `$${preview(a.answer) ?? a.answer}$` + (a.unit ? ` ${a.unit.includes('^') ? unitTex(a.unit) : a.unit}` : ''));
const letter = (i: number) => String.fromCharCode(97 + i);
// "(a) Find …" for part i, without doubling a label the prompt already starts with.
const partText = (i: number, prompt: string) => `(${letter(i)}) ` + prompt.replace(/^\s*\([a-z]\)\s*/, '');
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

// A question rebuilt from its body and its check (right option or accepted answers only), so it can be
// marked right or wrong. Written parts get an empty model answer and are left for the admin to mark.
function withCheck(q: AnyQuestion, k: KeyFields): Question {
  const { parts: kp, ...top } = k;
  if (q.type !== 'long') return { ...q, ...top } as unknown as Question;
  return { ...q, ...top, solution: [], parts: q.parts.map((p, i) => (isWrittenPart(p) ? { prompt: p.prompt, model: '', points: [] } : { ...p, ...(kp?.[i] ?? {}) })) } as unknown as Question;
}

// An answer given earlier (in this run, or earlier in this visit). score only when answers are shown.
export type Prior = { r: Resp; score?: number; n?: number };

// One question. With answers shown it is checked here and onDone gets the score; without, onDone gets
// only her answer and the card says it was saved. attempt = which try this is (2+ shows a Redo badge).
// check (practice with "Right or wrong" on): says right or wrong, never the answer or the solution.
// Written parts she marks herself: onDone runs at Check with the typed parts' mark (pending = true), then
// again, or onMarks when given, once she saves her marks. onDraft gets her answer before she checks it.
export function QuestionCard({ q, answers, check: ck, prior: given, attempt, onDone, onMarks, onDraft, onRedo }: {
  q: AnyQuestion; answers: boolean; check?: KeyFields; prior?: Prior; attempt?: number;
  onDone: (r: Resp, score?: number, pending?: boolean, photos?: string[]) => Promise<unknown> | void;
  onMarks?: (score: number) => Promise<unknown> | void;
  onDraft?: (r: Resp | null) => void; onRedo?: () => void;
}) {
  const [prior] = useState(given); // as it was when the card opened
  const [att] = useState(attempt); // fixed when the card opens, so a save doesn't flash a Redo badge
  const shown = answers && 'solution' in q ? (q as Question) : null;
  // full = the question used for marking; shown = the same, with its answers allowed on screen.
  const full = shown ?? (ck ? withCheck(q, ck) : null);
  const hideKey = !shown;
  const [pick, setPick] = useState<number | null>(typeof prior?.r === 'number' ? prior.r : null);
  const [vals, setVals] = useState<string[]>(() => (q.type === 'long' ? q.parts.map((_, i) => (Array.isArray(prior?.r) ? prior.r[i] ?? '' : '')) : [typeof prior?.r === 'string' ? prior.r : '']));
  const [res, setRes] = useState<number[] | null>(() => (prior && full ? partMarks(full, prior.r).map((m) => m ?? 0) : null));
  const [ticks, setTicks] = useState<boolean[][]>(() => (full?.type === 'long' ? full.parts.map((p) => (isWrittenPart(p) ? (p as WrittenPart).points.map(() => false) : [])) : []));
  const [saved, setSaved] = useState(!!prior);
  const [status, setStatus] = useState<'' | 'saving' | 'saved' | 'error'>(prior ? 'saved' : '');
  const [err, setErr] = useState('');
  const [hint, setHint] = useState('');
  // A message about an empty or unreadable answer goes away once she changes the answer.
  useEffect(() => setHint(''), [vals, pick]);
  const last = useRef<{ r: Resp; score?: number } | null>(null);
  const written = q.type === 'long' && q.parts.some(isWrittenPart);
  // Right-or-wrong mode can't self-mark written parts: they are saved for the admin.
  const selfMark = written && !hideKey;
  const done = res !== null || status !== '';
  // Optional photos of her working (short and long answers). Saved once, with the answer.
  const { user } = useAuth();
  const canPhoto = q.type !== 'mcq' && !prior;
  const [pages, setPages] = useState<Page[]>([]);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [photoErr, setPhotoErr] = useState('');
  const photoIds = useRef<string[] | null>(null);

  async function send(r: Resp, score?: number, pending?: boolean, marks?: boolean) {
    last.current = { r, score };
    setStatus('saving'); setErr('');
    try {
      if (marks && onMarks) await onMarks(score ?? 0);
      else {
        if (photoIds.current === null && pages.length) {
          if (!user) throw new Error('Signed out. Sign in again.');
          photoIds.current = await savePages(user.uid, pages);
        }
        await onDone(r, score, pending, photoIds.current ?? undefined);
      }
      setStatus('saved');
    } catch (e) { setStatus('error'); setErr((e as Error).message); }
  }
  const response = (): Resp | null => (q.type === 'mcq' ? pick : q.type === 'short' ? (vals[0].trim() ? vals[0] : null) : vals.some((v) => v.trim()) ? vals : null);
  // A typed answer that can't be read is sent back to her, not marked wrong.
  function problem(): string {
    const typed = q.type === 'short' ? [{ i: 0, v: vals[0], a: q, k: full?.type === 'short' ? full : null }]
      : q.type === 'long' ? q.parts.map((p, i) => ({ i, v: vals[i], a: p, k: full?.type === 'long' ? full.parts[i] : null })).filter((x) => !isWrittenPart(x.a) && x.v.trim()) : [];
    for (const { i, v, a, k } of typed) {
      const ans = (k && !isWrittenPart(k) ? k : { answer: 'x', ...(a as { unit?: string; text?: true }) }) as Answer;
      const why = unreadable(v, ans);
      if (why) return q.type === 'long' ? `Part (${letter(i)}): ${why}` : why;
    }
    return '';
  }
  function check() {
    if (done) return;
    if (pagesBusy(pages)) { setHint('Wait a moment, the photo is still being prepared.'); return; }
    // A written answer can be just the photo of her notebook.
    const r = response() ?? (written && pages.length ? vals : null);
    if (r === null) { setHint(q.type === 'mcq' ? 'Pick an answer first.' : 'Type an answer first.'); return; }
    const why = problem();
    setHint(why);
    if (why) return;
    (document.activeElement as HTMLElement | null)?.blur();
    if (!full) { void send(r); return; }
    const m = partMarks(full, r).map((x) => x ?? 0);
    setRes(m);
    // Self-marked written parts count 0 until she saves her marks, so the typed parts are saved now.
    if (selfMark) void send(r, mean(m), true);
    else { setSaved(true); void send(r, written ? undefined : mean(m)); }
  }
  // Written parts: score = ticked points / total, saved once she has marked them.
  function saveMarks() {
    if (!res) return;
    const r = res.map((x, i) => (ticks[i]?.length ? ticks[i].filter(Boolean).length / ticks[i].length : x));
    setRes(r);
    setSaved(true);
    void send(vals, mean(r), false, true);
  }
  const draftRef = useRef(onDraft);
  draftRef.current = onDraft;
  useEffect(() => { if (!done) draftRef.current?.(response()); }, [pick, vals]); // eslint-disable-line react-hooks/exhaustive-deps
  const checkRef = useRef(check);
  checkRef.current = check;
  // On a phone the Check button can sit under the Back/Next bar: bring it up once she picks an answer,
  // and bring the verdict into view once she checks.
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (pick !== null && !done) keepClear(btn.current); }, [pick]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (status === 'saved' && !prior) requestAnimationFrame(() => keepClear(card.current?.querySelector('.verdict'))); }, [status]); // eslint-disable-line react-hooks/exhaustive-deps
  // A focused answer box stays clear of the bars too (long answers with several parts).
  const card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const f = (e: FocusEvent) => { const t = e.target as HTMLElement; if (['INPUT', 'TEXTAREA'].includes(t.tagName)) setTimeout(() => keepClear(t), 250); };
    el.addEventListener('focusin', f);
    return () => el.removeEventListener('focusin', f);
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;
      if (q.type === 'mcq' && !done && /^[1-9]$/.test(e.key) && +e.key <= q.choices.length) setPick(+e.key - 1);
      if (e.key === 'Enter') { e.preventDefault(); checkRef.current(); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [q, done]);

  const marked = full !== null && res !== null;
  const score = marked && saved && !(hideKey && written) ? (prior?.score ?? mean(res)) : undefined;
  // Animate only a fresh check, not when looking back at an answered question.
  const fresh = !prior && score !== undefined;
  return (
    <div ref={card} className={'qcard' + (fresh ? (score === 1 ? ' good' : score === 0 ? ' shake' : '') : '')}>
      <div className="qtype">
        {q.type === 'mcq' ? 'Multiple choice' : q.type === 'short' ? 'Short answer' : 'Long answer'}
        <span className={'lvl ' + q.level}>{LEVELS.find((l) => l.key === q.level)?.label}</span>
        {att !== undefined && att > 1 && <span className="redo-tag"><Icon name="refresh" size={12} /> Redo · attempt {att}</span>}
      </div>
      <Tex text={q.prompt} className="prompt" />
      {q.type === 'mcq' && (
        <ol className="choices">
          {q.choices.map((c, i) => {
            const right = marked && full.type === 'mcq' && i === full.answer && (!hideKey || pick === i);
            const wrong = marked && full.type === 'mcq' && pick === i && i !== full.answer;
            return (
              <li key={i}>
                <button className={['choice', pick === i && 'picked', right && 'right', wrong && 'wrong'].filter(Boolean).join(' ')} onClick={() => !done && setPick(i)}>
                  <span className="key">{i + 1}</span><Tex text={c} />
                  {right && <span className="choice-mark ok"><Icon name="check" size={18} stroke={3} /></span>}
                  {wrong && <span className="choice-mark bad"><Icon name="x" size={18} stroke={3} /></span>}
                </button>
              </li>
            );
          })}
        </ol>
      )}
      {q.type === 'short' && <ExprInput a={q} autoFocus={!done} disabled={done} value={vals[0]} onChange={(v) => setVals([v])} onEnter={check} />}
      {q.type === 'long' && q.parts.map((p, i) => isWrittenPart(p) ? (
        <div key={i} className="part written">
          <Tex text={partText(i, p.prompt)} />
          <p className="qtype">Written answer{shown ? ' (self-marked)' : ''}</p>
          <textarea className="answer-text" rows={4} value={vals[i]} disabled={done} placeholder="Write your answer here, or in your notebook"
            onChange={(e) => setVals(vals.map((x, j) => (j === i ? e.target.value : x)))} />
          {marked && hideKey && <p className="muted small">Your admin will mark this part.</p>}
          {marked && !hideKey && full.type === 'long' && (
            <>
              <div className="model"><b>Model answer</b><Tex text={(full.parts[i] as WrittenPart).model} /></div>
              <p className="muted">{!saved ? 'Tick each point your answer covers:' : 'Points to cover:'}</p>
              <ul className="points">
                {(full.parts[i] as WrittenPart).points.map((pt, k) => (
                  <li key={k}><label>
                    <input type="checkbox" disabled={saved} checked={ticks[i]?.[k] ?? false}
                      onChange={(e) => setTicks(ticks.map((t, j) => (j === i ? t.map((x, m) => (m === k ? e.target.checked : x)) : t)))} />
                    <Tex text={pt} className="inline" />
                  </label></li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : (
        <div key={i} className={'part ' + (marked ? (res[i] ? 'right' : 'wrong') : '')}>
          <Tex text={partText(i, p.prompt)} />
          <ExprInput a={p as { unit?: string; text?: true }} autoFocus={i === 0 && !done} disabled={done} value={vals[i]} onChange={(v) => setVals(vals.map((x, j) => (j === i ? v : x)))} onEnter={check} />
        </div>
      ))}
      {canPhoto && (!done || pages.length > 0) && (
        <div className="q-photo">
          {!photoOpen && !pages.length
            ? <button className="small" disabled={done} onClick={() => setPhotoOpen(true)}><Icon name="camera" size={15} /> Add a photo of your working (optional)</button>
            : <PhotoPicker pages={pages} setPages={setPages} max={4} disabled={done} onError={setPhotoErr} note="Optional. The admin sees these photos with your answer." />}
          {photoErr && <p className="error small" role="alert">{photoErr}</p>}
        </div>
      )}
      {!done && <button ref={btn} className="primary check-btn" onClick={check}><Icon name={full ? 'check' : 'file'} size={18} /> {full ? 'Check' : 'Save answer'} <kbd className="hide-sm">Enter</kbd></button>}
      {marked && selfMark && !saved && <button className="primary" onClick={saveMarks}>Save my marks</button>}
      {hint && !done && <p className="error small" role="alert">{hint}</p>}
      {status === 'saving' && <p className="muted small" role="status">Saving…</p>}
      {status === 'error' && <p className="error small" role="alert">Not saved: {err} <button className="small" onClick={() => last.current && void send(last.current.r, last.current.score)}>Try again</button></p>}
      {(!full || (hideKey && written)) && status === 'saved' && <div className="verdict neutral" role="status"><span className="verdict-icon" aria-hidden><Icon name="check" size={18} stroke={3} /></span><b>Saved.</b> {written && full ? 'Typed parts are marked above. The admin will mark the written parts.' : 'The admin will see your answer.'}</div>}
      {score !== undefined && full && (
        <div className={'verdict ' + (score === 1 ? 'right' : score > 0 ? 'partial' : 'wrong')} role="status">
          <span className="verdict-icon" aria-hidden><Icon name={score === 1 ? 'check' : score > 0 ? 'trend' : 'x'} size={18} stroke={3} /></span>
          <b>{score === 1 ? 'Correct!' : score > 0 ? `Partly correct (${Math.round(score * 100)}%)` : 'Not quite.'}</b>
          {hideKey && score < 1 && <> Have another go with Redo. Your answer is saved for the admin.</>}
          {!hideKey && full.type === 'short' && score < 1 && <> Expected: <Tex text={expected(full)} className="inline" /></>}
          {!hideKey && full.type === 'long' && score < 1 && (
            <ul>{full.parts.map((p, i) => <li key={i}>({letter(i)}) {isWrittenPart(p) ? 'see the model answer above' : <Tex text={expected(p as AnswerPart)} className="inline" />}</li>)}</ul>
          )}
        </div>
      )}
      {marked && !hideKey && (
        <details className="solution" open={score !== undefined && score < 1}>
          <summary>Worked solution</summary>
          <ol>{full.solution.map((s, i) => <li key={i}><Tex text={s} /></li>)}</ol>
        </details>
      )}
      {onRedo && status === 'saved' && (!selfMark || saved) && <button className="small redo-btn" onClick={onRedo}><Icon name="refresh" size={15} /> Redo this question</button>}
    </div>
  );
}

// Runs a list of questions one at a time. Space / Right arrow moves on after answering.
// priors: answers already given (locked). scores: known marks, for the dots. tries: earlier attempts
// (practice only: shows the Redo badge and attempt number).
// A question's dot: green or amber by its first try; a wrong first try fixed by a right redo gets a green ring.
function dotClass(latest: number | undefined, first: number | undefined, current: boolean, saved: boolean) {
  const shown = first ?? latest;
  return ['dot', current && 'current', shown === 1 && 'right', shown !== undefined && shown < 1 && 'wrong',
    first !== undefined && first < 1 && latest === 1 && 'redone', shown === undefined && saved && 'saved'].filter(Boolean).join(' ');
}

export default function Quiz({ questions, answers, checks, priors, scores, firsts, tries, onResult, onMarks, onDraft, onRedo, index, setIndex }: {
  questions: AnyQuestion[];
  answers: boolean;
  checks?: ChapterKeys | null; // practice with "Right or wrong" on
  priors: Record<string, Prior>;
  scores: Record<string, number>;
  // First-try marks, where known: a dot keeps its first-try colour, and a later right redo adds a green ring.
  firsts?: Record<string, number>;
  tries?: Record<string, number>;
  onResult: (id: string, r: Resp, score?: number, pending?: boolean, photos?: string[]) => Promise<unknown> | void;
  onMarks?: (id: string, score: number) => Promise<unknown> | void; // self-marks saved on the try already sent
  onDraft?: (id: string, r: Resp | null) => void;
  onRedo?: (id: string) => void;
  index: number;
  setIndex: (i: number) => void;
}) {
  const q = questions[index];
  const answered = q && priors[q.id] !== undefined;
  // A redo mounts a fresh card for the same question.
  const [round, setRound] = useState<Record<string, number>>({});
  // On Next or Back, bring the new question's top back into view if it sits under the sticky header.
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = box.current;
    if (underTopBars(el)) keepClear(el, 'start');
  }, [index]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;
      if ((e.key === ' ' || e.key === 'ArrowRight') && answered && index < questions.length - 1) { e.preventDefault(); setIndex(index + 1); }
      if (e.key === 'ArrowLeft' && index > 0) setIndex(index - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [answered, index, questions.length, setIndex]);
  if (!q) return null;
  const prior = priors[q.id];
  return (
    <div className="quiz" ref={box}>
      <div className="dots">
        {questions.map((x, i) => (
          <button key={x.id} title={`Question ${i + 1}${firsts?.[x.id] !== undefined && firsts[x.id] < 1 && scores[x.id] === 1 ? ', wrong first try, right on redo' : ''}`} aria-label={`Question ${i + 1}`} onClick={() => setIndex(i)}
            className={dotClass(scores[x.id], firsts?.[x.id], i === index, !!(priors[x.id] || tries?.[x.id]))} />
        ))}
      </div>
      <p className="muted quiz-count">Question <b>{index + 1}</b> of {questions.length}</p>
      <QuestionCard key={`${q.id}:${round[q.id] ?? 0}`} q={q} answers={answers} check={checks?.[q.id]} prior={prior}
        attempt={tries ? prior?.n ?? (tries[q.id] ?? 0) + 1 : undefined}
        onDone={(r, s, pending, photos) => onResult(q.id, r, s, pending, photos)}
        onMarks={onMarks && ((s) => onMarks(q.id, s))}
        onDraft={onDraft && ((r) => onDraft(q.id, r))}
        onRedo={onRedo && (() => { onRedo(q.id); setRound({ ...round, [q.id]: (round[q.id] ?? 0) + 1 }); })} />
      <div className="nav">
        <button disabled={index === 0} onClick={() => setIndex(index - 1)} aria-label="Previous question"><Icon name="arrow-left" size={18} /><span className="hide-sm">Back</span></button>
        <button className={answered ? 'primary' : ''} disabled={index === questions.length - 1} onClick={() => setIndex(index + 1)}>Next <Icon name="arrow-right" size={18} /></button>
      </div>
    </div>
  );
}
