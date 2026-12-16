'use client';
// A chapter: lessons, practice, revision cards, chapter test and exam set. Everything inside comes
// from Firestore after sign-in (lib/data.ts); the page itself holds only the chapter's title.
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { LEVELS, lessonLength, type ChapterSummary, type ChapterView, type Level } from '@/content/types';
import Tex from './Tex';
import BookPage from './Book';
import Icon from './Icon';
import Gate from './Gate';
import Quiz, { type Prior } from './Quiz';
import RunView, { startRun, useRun, type Slot } from './Run';
import { Revise, ExamSet } from './Prep';
import { useAuth } from '@/lib/auth';
import { chapterKey, chapterStats, hasKeys, recordAttempt, refKey, saveResult, type Attempt, useAttempts, useLatestAttempts, useChapter, useChecks, useProgress, type SubjectStats } from '@/lib/data';
import type { Resp } from '@/lib/grade';
import { PASS, pick, rng, updateLocal, useLocal } from '@/lib/store';

// The graph code (mathjs + SVG) loads only when a lesson has a graph.
const Graph = dynamic(() => import('./Graph'), { ssr: false, loading: () => <div className="graph-loading" /> });

type Tab = 'learn' | 'practice' | 'revise' | 'test' | 'exam';
const TABS: { key: Tab; label: string; hint: string; icon: string }[] = [
  { key: 'learn', label: 'Learn', hint: 'Lessons page by page', icon: 'book' },
  { key: 'practice', label: 'Practice', hint: 'Beginner, medium and hard', icon: 'target' },
  { key: 'revise', label: 'Revise', hint: 'Flip cards', icon: 'cards' },
  { key: 'test', label: 'Chapter test', hint: '10 questions, 20 minutes', icon: 'timer' },
  { key: 'exam', label: 'Exam set', hint: 'MAKAUT-style questions', icon: 'pen' },
];
type Props = { subject: string; base: string; subjectName: string; n: number; chapterId: string; title: string; prev?: { id: string; title: string }; next?: { id: string; title: string } };

export default function ChapterPage({ subject, base, subjectName, n, chapterId, title, prev, next }: Props) {
  const { access } = useAuth();
  useEffect(() => { updateLocal((l) => { l.last = { subject, chapter: chapterId }; }); }, [subject, chapterId]);
  return (
    <main className="chapter">
      {/* Signed out or waiting for access: the chapter's name only. */}
      {access === 'none' && (
        <header className="chapter-head">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href={base}>{subjectName}</Link><Icon name="chevron-right" size={14} /><span>Chapter {n}</span></nav>
          <div className="title-row"><h1>{title}</h1></div>
        </header>
      )}
      <Gate subject={subject}>{(outline) => {
        const sum = outline.find((c) => c.id === chapterId);
        return sum ? <Chapter subject={subject} base={base} subjectName={subjectName} n={n} sum={sum} /> : <p className="locked">This chapter isn&apos;t in the uploaded content yet. Upload the latest content pack.</p>;
      }}</Gate>
      <nav className="pager no-print" aria-label="Chapters">
        {prev ? <Link href={`${base}/${prev.id}`} className="pager-link"><span className="muted small"><Icon name="arrow-left" size={14} /> Previous</span>{prev.title}</Link> : <span />}
        {next ? <Link href={`${base}/${next.id}`} className="pager-link right"><span className="muted small">Next <Icon name="arrow-right" size={14} /></span>{next.title}</Link> : <Link href={`${base}/mock`} className="pager-link right"><span className="muted small">Subject finished? <Icon name="timer" size={14} /></span>Take a mock test</Link>}
      </nav>
    </main>
  );
}

function Chapter({ subject, base, subjectName, n, sum }: { subject: string; base: string; subjectName: string; n: number; sum: ChapterSummary }) {
  const { canSeeProgress } = useAuth();
  const { data: ch, error } = useChapter(subject, sum.id);
  const progress = useProgress();
  const stats = progress?.[subject];
  const cs = progress ? chapterStats(stats, sum) : null;
  const local = useLocal();
  const ckey = chapterKey(subject, sum.id);
  const [tab, setTabState] = useState<Tab>('learn');

  // The tab lives in the address (#practice), so the back button and shared links work.
  useEffect(() => {
    const read = () => { const h = location.hash.slice(1) as Tab; if (TABS.some((t) => t.key === h)) setTabState(h); };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  const setTab = useCallback((t: Tab) => { setTabState(t); history.replaceState(null, '', t === 'learn' ? location.pathname : `#${t}`); window.scrollTo({ top: 0 }); }, []);

  // Slide the underline to the active tab, and keep that tab in view on narrow screens.
  const tabsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = tabsRef.current, el = box?.querySelector<HTMLElement>('.tab.active');
    if (!box || !el) return;
    box.style.setProperty('--ink-x', `${el.offsetLeft}px`);
    box.style.setProperty('--ink-w', `${el.offsetWidth}px`);
    if (el.offsetLeft < box.scrollLeft || el.offsetLeft + el.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollTo({ left: el.offsetLeft - 16, behavior: 'smooth' });
  }, [tab, cs]);
  const known = Object.values(local?.cards[ckey] ?? {}).filter((v) => v === 1).length;
  const counts = {
    practice: cs ? `${cs.tried}/${cs.total}` : '',
    revise: sum.cards && local ? `${known}/${sum.cards}` : '',
    exam: progress && sum.exam ? `${Object.keys(stats?.exam ?? {}).filter((id) => ch?.examSet?.some((e) => e.id === id)).length}/${sum.exam}` : '',
  } as Record<string, string>;
  const answers = !!ch && hasKeys(ch);

  return (
    <>
      <header className="chapter-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href={base}>{subjectName}</Link><Icon name="chevron-right" size={14} /><span>Chapter {n}</span></nav>
        <div className="title-row">
          <h1>{sum.title}</h1>
          {cs && (cs.done ? <span className="badge ok"><Icon name="check" size={14} stroke={3} /> Done</span> : <span className="badge">{Math.round(cs.score * 100)}% of marks{cs.waiting ? ` · ${cs.waiting} waiting for marking` : ''}</span>)}
        </div>
        <p className="muted">{sum.blurb}</p>
        {!canSeeProgress && <p className="muted small"><Icon name="lock" size={13} /> Your progress is saved. The admin can show it to you.</p>}
        <div className="tabs" role="tablist" ref={tabsRef}>
          {TABS.filter((t) => (t.key !== 'revise' || sum.cards) && (t.key !== 'exam' || sum.exam)).map((t) => (
            <button key={t.key} role="tab" aria-selected={tab === t.key} className={'tab' + (tab === t.key ? ' active' : '')} onClick={() => setTab(t.key)} title={t.hint}>
              <Icon name={t.icon} size={17} />{t.label}{counts[t.key] ? <span className="count">{counts[t.key]}</span> : null}
            </button>
          ))}
          <span className="tab-ink" aria-hidden />
        </div>
      </header>

      {error ? <p className="error">Could not load this chapter: {error}</p> : ch === null ? <p className="locked">This chapter&apos;s lessons aren&apos;t uploaded yet.</p> : !ch ? <div className="intro-card skeleton gate-skel" aria-hidden /> : (
        <div className="tab-pane" key={tab}>
          {tab === 'learn' && <Learn subject={subject} ckey={ckey} ch={ch} answers={answers} onFinish={() => setTab('practice')} />}
          {tab === 'practice' && <Practice subject={subject} ch={ch} answers={answers} stats={progress ? stats ?? { q: {}, exam: {}, runs: [], last: 0, acts: [] } : undefined} sum={sum} />}
          {tab === 'revise' && ch.revision && <Revise cardKey={ckey} cards={ch.revision} />}
          {tab === 'test' && <ChapterTest subject={subject} ch={ch} stats={progress ? stats : undefined} />}
          {tab === 'exam' && ch.examSet && <ExamSet subject={subject} chapterId={ch.id} set={ch.examSet} answers={answers} stats={progress ? stats?.exam ?? {} : undefined} />}
        </div>
      )}
    </>
  );
}

function Learn({ subject, ckey, ch, answers, onFinish }: { subject: string; ckey: string; ch: ChapterView; answers: boolean; onFinish: () => void }) {
  const p = useLocal();
  const { canSeeFeedback } = useAuth();
  const len = (i: number) => lessonLength(ch.lessons[i]);
  const [li, setLi] = useState(0);
  const [step, setStep] = useState(0);
  // Phones and tablets show only the current step above the diagram; earlier steps open on request.
  const [earlier, setEarlier] = useState(false);
  const restored = useRef(false);
  const lessonTabs = useRef<HTMLDivElement>(null);

  // Carry on from the last step she reached, once.
  useEffect(() => {
    if (!p || restored.current) return;
    restored.current = true;
    const c = p.pos[ckey];
    if (c) { const l = Math.min(c.lesson, ch.lessons.length - 1); setLi(l); setStep(Math.max(0, Math.min(c.step, len(l) - 1))); }
  }, [p, ch]);
  useEffect(() => {
    if (!restored.current) return;
    const t = setTimeout(() => updateLocal((l) => { l.pos[ckey] = { lesson: li, step }; }), 600);
    return () => clearTimeout(t);
  }, [li, step, ckey]);
  // Furthest step read in each lesson, counted one step at a time: jumping ahead with a dot
  // shows the step but does not count it, so a lesson is ticked only once every step was read.
  const reached = p?.reached?.[ckey] ?? [];
  useEffect(() => {
    if (!restored.current) return;
    const prev = p?.reached?.[ckey]?.[li] ?? -1;
    if (step <= prev || step > prev + 1) return;
    updateLocal((l) => { const r = [...(l.reached?.[ckey] ?? [])]; r[li] = Math.max(r[li] ?? -1, step); l.reached = { ...l.reached, [ckey]: r }; });
  }, [li, step, ckey, p]);
  const doneLesson = (i: number) => (reached[i] ?? -1) >= len(i) - 1;
  // Opening a lesson goes back to where she left it, or to its start once it is done.
  const open = (i: number) => { setLi(i); setStep(doneLesson(i) ? 0 : Math.max(0, Math.min(reached[i] ?? 0, len(i) - 1))); };

  const lesson = ch.lessons[li];
  const n = len(li);
  const steps = lesson.steps ?? [];
  const book = lesson.sections;
  // Quick checks in book pages: "Right or wrong" without "Show answers" marks from the marking data.
  const checks = useChecks(subject, ch.id, canSeeFeedback && !answers && ch.lessons.some((l) => l.sections));
  const hasGraphs = !book && steps.some((s) => s.graph);
  const go = (d: number) => {
    if (d > 0) {
      if (step < n - 1) setStep(step + 1);
      else if (li < ch.lessons.length - 1) { setLi(li + 1); setStep(0); }
      else onFinish();
    } else if (step > 0) setStep(step - 1);
    else if (li > 0) { setLi(li - 1); setStep(len(li - 1) - 1); }
  };
  const goRef = useRef(go);
  goRef.current = go;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input,textarea,select,[contenteditable],.graph-pane') || e.altKey || e.metaKey || e.ctrlKey) return;
      // Space on a focused button or link should press it, so only arrows work there.
      if (e.key === ' ' && t.closest('button,a')) return;
      if (e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); goRef.current(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goRef.current(-1); }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  const end = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  // Steps grow downwards, so follow the newest; a book page is read from its top.
  useEffect(() => {
    if (book) { const t = top.current; if (t && t.getBoundingClientRect().top < 0) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [step, li]);
  useEffect(() => { setEarlier(false); }, [li]);
  // Keep the open lesson's button in view when the lesson buttons scroll sideways (phones).
  useEffect(() => {
    const box = lessonTabs.current, el = box?.querySelector<HTMLElement>('button.active');
    if (box && el && box.scrollWidth > box.clientWidth) box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' });
  }, [li]);

  let gIdx = -1;
  for (let i = 0; i <= step; i++) if (steps[i]?.graph) gIdx = i;
  const graph = gIdx >= 0 ? steps[gIdx].graph : undefined;
  const nav = (
    <div className="nav">
      <button disabled={step === 0 && li === 0} onClick={() => go(-1)} aria-label="Back"><Icon name="arrow-left" size={18} /><span className="hide-sm">Back</span></button>
      <span className="muted small nav-hint">Lesson {li + 1} of {ch.lessons.length} · <kbd>←</kbd> <kbd>→</kbd></span>
      <button className="primary" onClick={() => go(1)}>
        {step < n - 1 ? (book ? 'Next page' : 'Next step') : li < ch.lessons.length - 1 ? 'Next lesson' : 'Start practice'} <Icon name={step < n - 1 ? 'arrow-right' : li < ch.lessons.length - 1 ? 'chevron-right' : 'target'} size={18} />
      </button>
    </div>
  );

  return (
    <div className="learn" ref={top}>
      <div className="lesson-tabs" role="tablist" aria-label="Lessons" ref={lessonTabs}>
        {ch.lessons.map((l, i) => (
          <button key={l.id} role="tab" aria-selected={li === i} className={li === i ? 'active' : doneLesson(i) ? 'past' : ''} onClick={() => open(i)}>
            <span className="num">{doneLesson(i) ? <Icon name="check" size={12} stroke={3} /> : i + 1}</span>{l.title}
          </button>
        ))}
      </div>
      <div className="step-track">
        <div className="step-bar" role="progressbar" aria-label={book ? 'Pages in this lesson' : 'Steps in this lesson'} aria-valuemin={1} aria-valuemax={n} aria-valuenow={step + 1}>
          {Array.from({ length: n }, (_, i) => <button key={i} tabIndex={-1} aria-hidden className={i === step ? 'now' : i <= (reached[li] ?? -1) ? 'past' : i < step ? 'skipped' : ''} title={book ? `${i + 1}. ${book[i].title.replace(/\$/g, '')}` : i === step ? undefined : i <= (reached[li] ?? -1) ? 'Read' : 'Not read yet'} onClick={() => setStep(i)} />)}
        </div>
        <span className="muted small">{step + 1}/{n}</span>
      </div>
      {book ? (
        <div className="book" aria-live="polite">
          <BookPage key={`${li}-${step}`} page={book[Math.min(step, n - 1)]} n={step + 1} total={n} checks={checks} />
          {nav}
        </div>
      ) : (
      <div className={'panes' + (hasGraphs ? '' : ' single')}>
        <section className={'steps' + (earlier ? ' show-earlier' : '')} aria-live="polite">
          {step > 0 && (
            <button className="small earlier-toggle" onClick={() => setEarlier(!earlier)} aria-expanded={earlier}>
              <Icon name={earlier ? 'chevron-up' : 'chevron-down'} size={15} /> {earlier ? 'Hide earlier steps' : `Show earlier steps (${step})`}
            </button>
          )}
          {steps.slice(0, step + 1).map((s, i) => (
            <div key={i} className={'step' + (i === step ? ' current' : '')} onClick={() => setStep(i)}>
              <span className="n">{i + 1}</span>
              <Tex text={s.text} />
            </div>
          ))}
          <div ref={end} />
          {nav}
        </section>
        {hasGraphs && <aside className={'graph-pane' + (graph ? '' : ' waiting')}>{graph ? <Graph key={`${li}-${gIdx}`} g={graph} /> : <p className="muted">The graph appears at the step that uses it.</p>}</aside>}
      </div>
      )}
    </div>
  );
}

function Practice({ subject, ch, answers, stats, sum }: { subject: string; ch: ChapterView; answers: boolean; stats?: SubjectStats; sum: ChapterSummary }) {
  const { user, canSeeFeedback } = useAuth();
  // "Right or wrong" without "Show answers": marking data only, never the solutions.
  const checks = useChecks(subject, ch.id, canSeeFeedback && !answers);
  const feedback = answers || !!checks;
  const counts = useAttempts(subject);
  const latest = useLatestAttempts(subject);
  // Answers given during this visit, so going back to a question shows it answered.
  const [session, setSession] = useState<Record<string, Prior>>({});
  // Questions she pressed Redo on in this visit: show a blank card, not her earlier answer.
  const [redoing, setRedoing] = useState<Set<string>>(() => new Set());
  const [level, setLevel] = useState<Level | 'all'>('easy');
  const [idx, setIdx] = useState<Record<string, number>>({});
  const [onlyWrong, setOnlyWrong] = useState(false);
  const tries = useMemo(() => Object.fromEntries(ch.questions.map((q) => [q.id, counts?.[refKey('q', q.id)] ?? 0])), [ch, counts]);
  // Known marks: the latest marked try (progress shown), then this visit's checks.
  const scores = useMemo(() => {
    const s: Record<string, number> = {};
    for (const q of ch.questions) { const l = stats?.q[q.id]?.latest; if (l != null) s[q.id] = l; }
    for (const [id, p] of Object.entries(session)) if (p.score !== undefined) s[id] = p.score;
    return s;
  }, [ch, stats, session]);
  // First-try marks: saved ones, then first tries made in this visit.
  const [firstNow, setFirstNow] = useState<Record<string, number>>({});
  const firsts = useMemo(() => {
    const f: Record<string, number> = {};
    for (const q of ch.questions) { const v = stats?.q[q.id]?.first; if (v != null) f[q.id] = v; }
    return { ...f, ...firstNow };
  }, [ch, stats, firstNow]);
  // Her answers: this visit's first, then the latest saved try from earlier visits.
  const priors = useMemo(() => {
    const p: Record<string, Prior> = {};
    for (const q of ch.questions) {
      if (session[q.id]) { p[q.id] = session[q.id]; continue; }
      const a = latest?.[refKey('q', q.id)];
      if (!a || redoing.has(q.id)) continue;
      try {
        const r = (JSON.parse(a.data) as { r?: Resp }).r;
        if (r !== undefined) p[q.id] = { r, n: a.n, score: stats?.q[q.id]?.latest ?? undefined };
      } catch { /* unreadable old answer: show the question fresh */ }
    }
    return p;
  }, [ch, session, latest, redoing, stats]);
  const qs = useMemo(() => ch.questions.filter((q) => (level === 'all' || q.level === level)), [ch, level]);
  // "Only the ones to redo" is fixed when switched on, so questions don't vanish as she gets them right.
  const [redo, setRedo] = useState<string[] | null>(null);
  const list = onlyWrong && redo ? qs.filter((q) => redo.includes(q.id)) : qs;
  const key = `${level}${onlyWrong ? '-redo' : ''}`;
  const cs = stats ? chapterStats(stats, sum) : null;

  // The try just saved for each question, so self-marks on its written parts update that same try.
  const sent = useRef<Record<string, Attempt>>({});
  const onResult = async (id: string, r: Resp, score?: number, _pending?: boolean, photos?: string[]) => {
    if (!user) throw new Error('Signed out. Sign in again.');
    const a = await recordAttempt(user.uid, { subject, chapter: ch.id, kind: 'q', ref: id, data: photos?.length ? { r, photos } : { r } }, answers && score !== undefined ? { score } : undefined);
    sent.current[id] = a;
    setSession((s) => ({ ...s, [id]: { r, score, n: a.n } }));
    if (a.n === 1 && score !== undefined) setFirstNow((f) => ({ ...f, [id]: score }));
  };
  const onMarks = async (id: string, score: number) => {
    const a = sent.current[id];
    if (!user || !a) throw new Error('Signed out. Sign in again.');
    await saveResult(user.uid, a.id, { score, detail: '{}', at: Date.now(), by: 'auto' });
    setSession((s) => (s[id] ? { ...s, [id]: { ...s[id], score } } : s));
    if (a.n === 1) setFirstNow((f) => ({ ...f, [id]: score }));
  };

  return (
    <div className="practice">
      <div className="level-chips" role="tablist" aria-label="Level">
        {[...LEVELS, { key: 'all' as const, label: 'All' }].map((l) => {
          const ids = ch.questions.filter((q) => l.key === 'all' || q.level === l.key);
          // Same rule as the Practice tab's count: a question counts once it has any saved try, so a redo never lowers it.
          const tried = ids.filter((q) => stats?.q[q.id] || session[q.id]).length;
          const right = ids.filter((q) => stats?.q[q.id]?.first === 1).length;
          return (
            <button key={l.key} role="tab" aria-selected={level === l.key} title={stats ? `${tried} of ${ids.length} answered, ${right} right on the first try` : undefined} className={'chip ' + l.key + (level === l.key ? ' active' : '')} onClick={() => { setLevel(l.key); setOnlyWrong(false); }}>
              {l.label} <span className="count">{stats ? `${tried}/${ids.length}` : ids.length}</span>
            </button>
          );
        })}
        {feedback && (
          <label className="toggle">
            <input type="checkbox" checked={onlyWrong} onChange={(e) => { setOnlyWrong(e.target.checked); setRedo(qs.filter((q) => scores[q.id] !== undefined && scores[q.id] < 1).map((q) => q.id)); }} />
            <Icon name="refresh" size={15} /> Only ones I got wrong
          </label>
        )}
      </div>
      <div className="ex-head">
        {cs ? (
          <p className="muted small">Chapter marks so far (first tries): <b>{Math.round(cs.score * 100)}%</b>{cs.waiting ? `, ${cs.waiting} waiting for marking` : ''}. It counts as done at {PASS * 100}%. Redos don&apos;t change it.</p>
        ) : (
          <p className="muted small">{answers ? 'Each answer is checked and saved.' : feedback ? 'Each answer shows right or wrong and is saved for the admin.' : 'Each answer is saved for the admin to mark.'} Answering a question again counts as a redo; your first try is kept.</p>
        )}
        {cs?.done && <span className="badge ok"><Icon name="check" size={14} stroke={3} /> Chapter done</span>}
      </div>
      {!latest ? <div className="qcard skeleton" aria-hidden /> : list.length ? (
        <Quiz key={key} questions={list} answers={answers} checks={answers ? null : checks} priors={priors} scores={scores} firsts={firsts} tries={tries} onResult={onResult} onMarks={answers ? onMarks : undefined}
          onRedo={(id) => { setRedoing((r) => new Set(r).add(id)); setSession((s) => { const { [id]: _gone, ...rest } = s; return rest; }); }}
          index={Math.min(idx[key] ?? 0, list.length - 1)} setIndex={(i) => setIdx({ ...idx, [key]: i })} />
      ) : <p className="empty">{onlyWrong ? 'Nothing to redo at this level. Well done.' : 'No questions at this level.'}</p>}
      <p className="muted keys small">Keys: <kbd>1</kbd>–<kbd>4</kbd> pick an option, <kbd>Enter</kbd> {feedback ? 'check' : 'save'}, <kbd>Space</kbd> next question.</p>
    </div>
  );
}

function ChapterTest({ subject, ch, stats }: { subject: string; ch: ChapterView; stats?: SubjectStats }) {
  const slot: Slot = { kind: 'test', ref: `test:${ch.id}`, chapter: ch.id };
  const counts = useAttempts(subject);
  const { loaded, run } = useRun(subject, slot, counts ? counts[refKey('test', slot.ref)] ?? 0 : null);
  const pool = useMemo(() => new Map(ch.questions.map((q) => [q.id, q])), [ch]);
  if (!loaded || !counts) return <div className="intro-card skeleton" aria-hidden />;
  const tries = counts[refKey('test', slot.ref)] ?? 0;
  const past = stats?.runs.filter((r) => r.ref === slot.ref) ?? [];
  const begin = () => {
    const r = rng(`${ch.id}:${tries}:${Math.floor(Date.now() / 6e4)}`);
    const by = (l: Level, k: number) => pick(ch.questions.filter((q) => q.level === l), k, r).map((q) => q.id);
    startRun(subject, slot, [...by('easy', 4), ...by('medium', 4), ...by('hard', 2)], tries + 1, 20 * 60);
  };
  if (!run) return (
    <div className="intro-card start-card">
      <span className="start-icon"><Icon name="timer" size={28} /></span>
      <h2>Chapter test</h2>
      <p>10 questions picked fresh each time: 4 beginner, 4 medium and 2 hard, with a 20-minute clock. You can pause, and your place is saved.</p>
      {past.length > 0 && <p className="past-scores"><span className="muted small">Past tries</span>{past.slice(-5).map((h) => <span key={h.id || h.at} className={'score-pill' + (h.score !== null && h.score >= PASS ? ' ok' : '') + (h.redo ? ' redo' : '')} title={h.redo ? `Redo, attempt ${h.n}` : 'First try'}>{h.score === null ? 'waiting' : `${Math.round(h.score * 100)}%`}</span>)}</p>}
      <button className="primary" onClick={begin}><Icon name={tries ? 'refresh' : 'play'} size={16} /> {tries ? `Redo the test (attempt ${tries + 1})` : 'Start the test'}</button>
    </div>
  );
  return <RunView subject={subject} slot={slot} pool={pool} onAgain={begin} againLabel={`Redo the test (attempt ${tries + 1})`} />;
}
