'use client';
import { useEffect, useRef, useState } from 'react';
import { isWritten, LEVELS, type Answer, type Question } from '@/content/types';
import { checkAnswer, preview } from '@/lib/check';
import Tex from './Tex';
import Icon from './Icon';

function ExprInput({ a, value, onChange, onEnter, autoFocus }: { a: Answer; value: string; onChange: (v: string) => void; onEnter: () => void; autoFocus?: boolean }) {
  const p = value && !a.text ? preview(value) : null;
  return (
    <div className="expr">
      <div className="expr-row">
        <input
          value={value}
          autoFocus={autoFocus}
          spellCheck={false}
          placeholder={a.text ? 'type your answer' : a.unit ? 'type the number' : 'type your answer, e.g. x^2/2 + sin(x)'}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onEnter(); } }}
        />
        {a.unit && <span className="unit">{a.unit}</span>}
      </div>
      {!a.text && <div className="expr-preview">{value ? (p ? <Tex text={`$${p}$`} /> : <span className="muted">keep typing…</span>) : null}</div>}
    </div>
  );
}

// "Expected" text for an auto-checked answer.
const expected = (a: Answer) => (a.text ? a.answer : `$${preview(a.answer) ?? a.answer}$` + (a.unit ? ` ${a.unit}` : ''));

// Grades one question. Returns score 0..1 via onDone once checked.
export function QuestionCard({ q, onDone, checked }: { q: Question; onDone: (score: number) => void; checked?: number }) {
  const [pick, setPick] = useState<number | null>(null);
  const [vals, setVals] = useState<string[]>(q.type === 'long' ? q.parts.map(() => '') : ['']);
  const [res, setRes] = useState<number[] | null>(null);
  const [ticks, setTicks] = useState<boolean[][]>(q.type === 'long' ? q.parts.map((p) => (isWritten(p) ? p.points.map(() => false) : [])) : []);
  const [saved, setSaved] = useState(false);
  const written = q.type === 'long' && q.parts.some(isWritten);
  const done = res !== null || checked !== undefined;

  function check() {
    if (done) return;
    let r: number[];
    if (q.type === 'mcq') { if (pick === null) return; r = [pick === q.answer ? 1 : 0]; }
    else if (q.type === 'short') { if (!vals[0].trim()) return; r = [checkAnswer(vals[0], q) ? 1 : 0]; }
    else r = q.parts.map((p, i) => (isWritten(p) ? 0 : checkAnswer(vals[i], p) ? 1 : 0));
    setRes(r);
    (document.activeElement as HTMLElement | null)?.blur();
    if (!written) onDone(r.reduce((a, b) => a + b, 0) / r.length);
  }

  // Written parts: score = ticked points / total, saved once the student has marked them.
  function saveMarks() {
    if (!res || q.type !== 'long') return;
    const r = res.map((x, i) => (ticks[i].length ? ticks[i].filter(Boolean).length / ticks[i].length : x));
    setRes(r);
    setSaved(true);
    onDone(r.reduce((a, b) => a + b, 0) / r.length);
  }
  const checkRef = useRef(check);
  checkRef.current = check;

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (q.type === 'mcq' && !done && /^[1-9]$/.test(e.key) && +e.key <= q.choices.length) setPick(+e.key - 1);
      if (e.key === 'Enter') { e.preventDefault(); checkRef.current(); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [q, done]);

  const score = res && (!written || saved) ? res.reduce((a, b) => a + b, 0) / res.length : checked;
  // Animate only a fresh check, not when looking back at an answered question.
  const fresh = res !== null && (!written || saved);
  return (
    <div className={'qcard' + (fresh ? (score === 1 ? ' good' : score === 0 ? ' shake' : '') : '')}>
      <div className="qtype">
        {q.type === 'mcq' ? 'Multiple choice' : q.type === 'short' ? 'Short answer' : 'Long answer'}
        <span className={'lvl ' + q.level}>{LEVELS.find((l) => l.key === q.level)?.label}</span>
      </div>
      <Tex text={q.prompt} className="prompt" />
      {q.type === 'mcq' && (
        <ol className="choices">
          {q.choices.map((c, i) => (
            <li key={i}>
              <button
                className={['choice', pick === i && 'picked', done && res && i === q.answer && 'right', done && res && pick === i && i !== q.answer && 'wrong'].filter(Boolean).join(' ')}
                onClick={() => !done && setPick(i)}
              >
                <span className="key">{i + 1}</span><Tex text={c} />
                {done && res && i === q.answer && <span className="choice-mark ok"><Icon name="check" size={18} stroke={3} /></span>}
                {done && res && pick === i && i !== q.answer && <span className="choice-mark bad"><Icon name="x" size={18} stroke={3} /></span>}
              </button>
            </li>
          ))}
        </ol>
      )}
      {q.type === 'short' && <ExprInput a={q} autoFocus value={vals[0]} onChange={(v) => setVals([v])} onEnter={check} />}
      {q.type === 'long' && q.parts.map((p, i) => isWritten(p) ? (
        <div key={i} className="part written">
          <Tex text={`(${String.fromCharCode(97 + i)}) ` + p.prompt} />
          <p className="qtype">Written answer (self-marked)</p>
          {!done && <p className="muted">Write your answer in your notebook, then press Check to compare it with a model answer.</p>}
          {done && (
            <>
              <div className="model"><b>Model answer</b><Tex text={p.model} /></div>
              <p className="muted">{res && !saved ? 'Tick each point your answer covers:' : 'Points to cover:'}</p>
              <ul className="points">
                {p.points.map((pt, k) => (
                  <li key={k}><label>
                    <input type="checkbox" disabled={!res || saved} checked={ticks[i][k]}
                      onChange={(e) => setTicks(ticks.map((t, j) => (j === i ? t.map((x, m) => (m === k ? e.target.checked : x)) : t)))} />
                    <Tex text={pt} className="inline" />
                  </label></li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : (
        <div key={i} className={'part ' + (res ? (res[i] ? 'right' : 'wrong') : '')}>
          <Tex text={`(${String.fromCharCode(97 + i)}) ` + p.prompt} />
          <ExprInput a={p} autoFocus={i === 0} value={vals[i]} onChange={(v) => setVals(vals.map((x, j) => (j === i ? v : x)))} onEnter={check} />
        </div>
      ))}
      {!done && <button className="primary check-btn" onClick={check}><Icon name="check" size={18} /> Check <kbd className="hide-sm">Enter</kbd></button>}
      {res && written && !saved && <button className="primary" onClick={saveMarks}>Save my marks</button>}
      {done && score !== undefined && (
        <div className={'verdict ' + (score === 1 ? 'right' : score > 0 ? 'partial' : 'wrong')} role="status">
          <span className="verdict-icon" aria-hidden><Icon name={score === 1 ? 'check' : score > 0 ? 'trend' : 'x'} size={18} stroke={3} /></span>
          <b>{score === 1 ? 'Correct!' : score > 0 ? `Partly correct (${Math.round(score * 100)}%)` : 'Not quite.'}</b>
          {q.type === 'short' && score < 1 && <> Expected: <Tex text={expected(q)} className="inline" /></>}
          {q.type === 'long' && score < 1 && (
            <ul>{q.parts.map((p, i) => <li key={i}>({String.fromCharCode(97 + i)}) {isWritten(p) ? 'see the model answer above' : <Tex text={expected(p)} className="inline" />}</li>)}</ul>
          )}
        </div>
      )}
      {done && (
        <details className="solution" open={score !== undefined && score < 1}>
          <summary>Worked solution</summary>
          <ol>{q.solution.map((s, i) => <li key={i}><Tex text={s} /></li>)}</ol>
        </details>
      )}
    </div>
  );
}

// Runs a list of questions one at a time. Space / Right arrow moves on after checking.
export default function Quiz({ questions, results, onResult, index, setIndex }: {
  questions: Question[];
  results: Record<string, number>;
  onResult: (id: string, score: number) => void;
  index: number;
  setIndex: (i: number) => void;
}) {
  const q = questions[index];
  const answered = q && results[q.id] !== undefined;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if ((e.key === ' ' || e.key === 'ArrowRight') && answered && index < questions.length - 1) { e.preventDefault(); setIndex(index + 1); }
      if (e.key === 'ArrowLeft' && index > 0) setIndex(index - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [answered, index, questions.length, setIndex]);
  if (!q) return null;
  return (
    <div className="quiz">
      <div className="dots">
        {questions.map((x, i) => (
          <button key={x.id} title={`Question ${i + 1}`} aria-label={`Question ${i + 1}`} onClick={() => setIndex(i)}
            className={['dot', i === index && 'current', results[x.id] === 1 && 'right', results[x.id] !== undefined && results[x.id] < 1 && 'wrong'].filter(Boolean).join(' ')} />
        ))}
      </div>
      <p className="muted quiz-count">Question <b>{index + 1}</b> of {questions.length}</p>
      <QuestionCard key={q.id} q={q} checked={results[q.id]} onDone={(s) => onResult(q.id, s)} />
      <div className="nav">
        <button disabled={index === 0} onClick={() => setIndex(index - 1)} aria-label="Previous question"><Icon name="arrow-left" size={18} /><span className="hide-sm">Back</span></button>
        <button className={answered ? 'primary' : ''} disabled={index === questions.length - 1} onClick={() => setIndex(index + 1)}>Next <Icon name="arrow-right" size={18} /></button>
      </div>
    </div>
  );
}
