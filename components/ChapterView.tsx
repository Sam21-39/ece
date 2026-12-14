'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LEVELS, type Chapter, type Level } from '@/content/types';
import Tex from './Tex';
import Quiz from './Quiz';
import RunView, { startRun, useRun } from './Run';
import { Revise, ExamSet } from './Prep';
import { chapterOf, chapterScore, PASS, pick, rng, update, useSubject } from '@/lib/store';

// The graph code (mathjs + SVG) loads only when a lesson has a graph.
const Graph = dynamic(() => import('./Graph'), { ssr: false, loading: () => <div className="graph-loading" /> });

type Tab = 'learn' | 'practice' | 'revise' | 'test' | 'exam';
const TABS: { key: Tab; label: string; hint: string }[] = [
  { key: 'learn', label: 'Learn', hint: 'Lessons in small steps' },
  { key: 'practice', label: 'Practice', hint: 'Beginner, medium and hard' },
  { key: 'revise', label: 'Revise', hint: 'Flip cards' },
  { key: 'test', label: 'Chapter test', hint: '10 questions, 20 minutes' },
  { key: 'exam', label: 'Exam set', hint: 'MAKAUT-style questions' },
];
type Props = { subject: string; base: string; subjectName: string; n: number; chapter: Chapter; prev?: { id: string; title: string }; next?: { id: string; title: string } };

export default function ChapterView({ subject, base, subjectName, n, chapter: ch, prev, next }: Props) {
  const p = useSubject(subject);
  const cp = p?.chapters[ch.id];
  const [tab, setTabState] = useState<Tab>('learn');

  // The tab lives in the address (#practice), so the back button and shared links work.
  useEffect(() => {
    const read = () => { const h = location.hash.slice(1) as Tab; if (TABS.some((t) => t.key === h)) setTabState(h); };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const setTab = useCallback((t: Tab) => { setTabState(t); history.replaceState(null, '', t === 'learn' ? location.pathname : `#${t}`); window.scrollTo({ top: 0 }); }, []);

  const score = chapterScore(cp, ch.questions.length);
  const counts = {
    practice: `${Object.keys(cp?.results ?? {}).length}/${ch.questions.length}`,
    revise: ch.revision ? `${Object.values(cp?.cards ?? {}).filter((v) => v === 1).length}/${ch.revision.length}` : '',
    exam: ch.examSet ? `${Object.keys(cp?.exam ?? {}).length}/${ch.examSet.length}` : '',
  } as Record<string, string>;

  return (
    <main className="chapter">
      <header className="chapter-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href={base}>{subjectName}</Link><span>›</span><span>Chapter {n}</span></nav>
        <div className="title-row">
          <h1>{ch.title}</h1>
          {p && (cp?.done ? <span className="badge ok">Done ✓</span> : <span className="badge">{Math.round(score * 100)}% of marks</span>)}
        </div>
        <p className="muted">{ch.blurb}</p>
        <div className="tabs" role="tablist">
          {TABS.filter((t) => (t.key !== 'revise' || ch.revision?.length) && (t.key !== 'exam' || ch.examSet?.length)).map((t) => (
            <button key={t.key} role="tab" aria-selected={tab === t.key} className={'tab' + (tab === t.key ? ' active' : '')} onClick={() => setTab(t.key)} title={t.hint}>
              {t.label}{p && counts[t.key] ? <span className="count">{counts[t.key]}</span> : null}
            </button>
          ))}
        </div>
      </header>

      {tab === 'learn' && <Learn subject={subject} ch={ch} onFinish={() => setTab('practice')} />}
      {tab === 'practice' && <Practice subject={subject} ch={ch} />}
      {tab === 'revise' && ch.revision && <Revise subject={subject} chapterId={ch.id} cards={ch.revision} />}
      {tab === 'test' && <ChapterTest subject={subject} ch={ch} />}
      {tab === 'exam' && ch.examSet && <ExamSet subject={subject} chapterId={ch.id} set={ch.examSet} />}

      <nav className="pager no-print" aria-label="Chapters">
        {prev ? <Link href={`${base}/${prev.id}`} className="pager-link"><span className="muted small">← Previous</span>{prev.title}</Link> : <span />}
        {next ? <Link href={`${base}/${next.id}`} className="pager-link right"><span className="muted small">Next →</span>{next.title}</Link> : <Link href={`${base}/mock`} className="pager-link right"><span className="muted small">Subject finished?</span>Take a mock test</Link>}
      </nav>
    </main>
  );
}

function Learn({ subject, ch, onFinish }: { subject: string; ch: Chapter; onFinish: () => void }) {
  const p = useSubject(subject);
  const [li, setLi] = useState(0);
  const [step, setStep] = useState(0);
  const restored = useRef(false);

  // Carry on from the last step she reached, once.
  useEffect(() => {
    if (!p || restored.current) return;
    restored.current = true;
    const c = p.chapters[ch.id];
    if (c) { const l = Math.min(c.lesson, ch.lessons.length - 1); setLi(l); setStep(Math.min(c.step, ch.lessons[l].steps.length - 1)); }
  }, [p, ch]);
  useEffect(() => {
    if (!restored.current) return;
    const t = setTimeout(() => update(subject, (pr) => { const c = chapterOf(pr, ch.id); c.lesson = li; c.step = step; }), 600);
    return () => clearTimeout(t);
  }, [li, step, subject, ch.id]);

  const lesson = ch.lessons[li];
  const hasGraphs = lesson.steps.some((s) => s.graph);
  const go = (d: number) => {
    if (d > 0) {
      if (step < lesson.steps.length - 1) setStep(step + 1);
      else if (li < ch.lessons.length - 1) { setLi(li + 1); setStep(0); }
      else onFinish();
    } else if (step > 0) setStep(step - 1);
  };
  const goRef = useRef(go);
  goRef.current = go;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input,textarea,button,a')) return;
      if (e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); goRef.current(1); }
      if (e.key === 'ArrowLeft') goRef.current(-1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [step, li]);

  let gIdx = -1;
  for (let i = 0; i <= step; i++) if (lesson.steps[i]?.graph) gIdx = i;
  const graph = gIdx >= 0 ? lesson.steps[gIdx].graph : undefined;
  const pct = ((step + 1) / lesson.steps.length) * 100;

  return (
    <div className="learn">
      <div className="lesson-tabs" role="tablist" aria-label="Lessons">
        {ch.lessons.map((l, i) => (
          <button key={l.id} role="tab" aria-selected={li === i} className={li === i ? 'active' : i < li ? 'past' : ''} onClick={() => { setLi(i); setStep(0); }}>
            <span className="num">{i + 1}</span>{l.title}
          </button>
        ))}
      </div>
      <div className="progress-line" aria-hidden><span style={{ width: `${pct}%` }} /></div>
      <div className={'panes' + (hasGraphs ? '' : ' single')}>
        <section className="steps" aria-live="polite">
          {lesson.steps.slice(0, step + 1).map((s, i) => (
            <div key={i} className={'step' + (i === step ? ' current' : '')} onClick={() => setStep(i)}>
              <span className="n">{i + 1}</span>
              <Tex text={s.text} />
            </div>
          ))}
          <div ref={end} />
          <div className="nav">
            <button disabled={step === 0} onClick={() => go(-1)}>← Back</button>
            <span className="muted small">Step {step + 1} of {lesson.steps.length}</span>
            <button className="primary" onClick={() => go(1)}>
              {step < lesson.steps.length - 1 ? 'Next step' : li < ch.lessons.length - 1 ? 'Next lesson' : 'Start practice'} <kbd>Space</kbd>
            </button>
          </div>
        </section>
        {hasGraphs && <aside className="graph-pane">{graph ? <Graph key={`${li}-${gIdx}`} g={graph} /> : <p className="muted">The graph appears at the step that uses it.</p>}</aside>}
      </div>
    </div>
  );
}

function Practice({ subject, ch }: { subject: string; ch: Chapter }) {
  const p = useSubject(subject);
  const cp = p?.chapters[ch.id];
  const results = cp?.results ?? {};
  const [level, setLevel] = useState<Level | 'all'>('easy');
  const [idx, setIdx] = useState<Record<string, number>>({});
  const [onlyWrong, setOnlyWrong] = useState(false);
  const qs = useMemo(() => ch.questions.filter((q) => (level === 'all' || q.level === level)), [ch, level]);
  // "Only the ones to redo" is fixed when switched on, so questions don't vanish as she gets them right.
  const [redo, setRedo] = useState<string[] | null>(null);
  const list = onlyWrong && redo ? qs.filter((q) => redo.includes(q.id)) : qs;
  const key = `${level}${onlyWrong ? '-redo' : ''}`;

  const onResult = (qid: string, s: number) => update(subject, (pr) => {
    const c = chapterOf(pr, ch.id);
    c.results[qid] = s;
    if (chapterScore(c, ch.questions.length) >= PASS) c.done = true;
  });
  const score = chapterScore(cp, ch.questions.length);

  return (
    <div className="practice">
      <div className="level-chips" role="tablist" aria-label="Level">
        {[...LEVELS, { key: 'all' as const, label: 'All' }].map((l) => {
          const ids = ch.questions.filter((q) => l.key === 'all' || q.level === l.key);
          const right = ids.filter((q) => results[q.id] === 1).length;
          return (
            <button key={l.key} role="tab" aria-selected={level === l.key} className={'chip ' + l.key + (level === l.key ? ' active' : '')} onClick={() => { setLevel(l.key); setOnlyWrong(false); }}>
              {l.label} <span className="count">{p ? `${right}/${ids.length}` : ids.length}</span>
            </button>
          );
        })}
        <label className="toggle">
          <input type="checkbox" checked={onlyWrong} onChange={(e) => { setOnlyWrong(e.target.checked); setRedo(qs.filter((q) => results[q.id] !== undefined && results[q.id] < 1).map((q) => q.id)); }} />
          Only ones I got wrong
        </label>
      </div>
      <div className="ex-head">
        <p className="muted small">Chapter marks so far: <b>{Math.round(score * 100)}%</b>. It counts as done at {PASS * 100}%, or when you mark it done.</p>
        {p && (cp?.done ? <span className="badge ok">Chapter done ✓</span> : <button className="small" onClick={() => update(subject, (pr) => { chapterOf(pr, ch.id).done = true; })}>Mark chapter done</button>)}
      </div>
      {list.length ? (
        <Quiz key={key} questions={list} results={results} onResult={onResult} index={Math.min(idx[key] ?? 0, list.length - 1)} setIndex={(i) => setIdx({ ...idx, [key]: i })} />
      ) : <p className="empty">{onlyWrong ? 'Nothing to redo at this level. Well done.' : 'No questions at this level.'}</p>}
      <p className="muted keys small">Keys: <kbd>1</kbd>–<kbd>4</kbd> pick an option, <kbd>Enter</kbd> check, <kbd>Space</kbd> next question.</p>
    </div>
  );
}

function ChapterTest({ subject, ch }: { subject: string; ch: Chapter }) {
  const slot = { kind: 'run' as const, key: `test:${ch.id}` };
  const { p, run } = useRun(subject, slot);
  const pool = useMemo(() => new Map(ch.questions.map((q) => [q.id, q])), [ch]);
  if (!p) return null;
  const past = p.history[slot.key] ?? [];
  const begin = () => {
    const r = rng(`${ch.id}:${past.length}:${Math.floor(Date.now() / 6e4)}`);
    const by = (l: Level, k: number) => pick(ch.questions.filter((q) => q.level === l), k, r).map((q) => q.id);
    startRun(subject, slot, [...by('easy', 4), ...by('medium', 4), ...by('hard', 2)], 20 * 60);
  };
  if (!run) return (
    <div className="intro-card">
      <h2>Chapter test</h2>
      <p>10 questions picked fresh each time: 4 beginner, 4 medium and 2 hard, with a 20-minute clock. You can pause, and your place is saved.</p>
      {past.length > 0 && <p className="muted">Past tries: {past.slice(-5).map((h) => `${Math.round(h.score * 100)}%`).join(', ')}</p>}
      <button className="primary" onClick={begin}>Start the test</button>
    </div>
  );
  return <RunView subject={subject} slot={slot} pool={pool} onAgain={begin} againLabel="New chapter test" />;
}
