'use client';
// 70-mark papers live in Firestore, not in the site's files. A student can open one only after
// the admin unlocks it (see firestore.rules). Answer keys are never stored anywhere on the site.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import PhotoPicker, { pagesBusy, savePages, type Page } from './PhotoPicker';
import { recordAttempt, refKey, useLatestAttempts } from '@/lib/data';
import type { Paper } from '@/content/types';
import Tex from './Tex';
import Icon from './Icon';
import { useAuth } from '@/lib/auth';
import { fb, firebaseReady, fs, paperDocId } from '@/lib/firebase';

type Loaded = { state: 'open'; paper: Paper; marks?: number } | { state: 'locked' } | { state: 'missing' } | { state: 'error'; msg: string };

async function loadPaper(uid: string, subject: string, id: string, withMarks: boolean): Promise<Loaded> {
  const { db } = await fb();
  const { doc, getDoc } = await fs();
  const key = paperDocId(subject, id);
  try {
    const d = await getDoc(doc(db, 'papers', key));
    if (!d.exists()) return { state: 'missing' };
    let marks: number | undefined;
    if (withMarks) try { const m = await getDoc(doc(db, 'users', uid, 'marks', key)); if (m.exists()) marks = m.data().marks as number; } catch { /* no marks yet */ }
    return { state: 'open', paper: d.data() as Paper, marks };
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === 'permission-denied') return { state: 'locked' };
    return { state: 'error', msg: (e as Error).message };
  }
}

// Shown instead of papers until she is signed in and has been given access.
function Gate({ children }: { children: React.ReactNode }) {
  const { ready, user, access, signIn, error } = useAuth();
  if (!firebaseReady) return <p className="locked">Papers open once sign-in is set up on this site.</p>;
  if (!ready) return <p className="muted">Checking sign-in…</p>;
  if (!user) return (
    <div className="intro-card start-card">
      <span className="start-icon"><Icon name="lock" size={26} /></span>
      <p>The 70-mark papers are kept online. Sign in with Google to see the ones the admin has opened.</p>
      <button className="primary" onClick={signIn}>Sign in with Google</button>
      {error && <p className="error small">{error}</p>}
    </div>
  );
  if (access === 'none') return <p className="locked">You are signed in as {user.email}. Papers appear once the admin gives this account access.</p>;
  return <>{children}</>;
}

export default function PaperList({ subject, name, base, papers }: { subject: string; name: string; base: string; papers: string[] }) {
  return (
    <main className="page">
      <h1 className="page-title"><span className="title-icon"><Icon name="file" size={24} /></span>70-mark papers <span className="muted">· {name}</span></h1>
      {!papers.length ? (
        <p className="empty"><Icon name="file" size={28} />This subject has no 70-mark papers. Use the <Link href={`${base}/mock`}>mock test</Link> and each chapter&apos;s exam set to practise.</p>
      ) : (
        <>
          <p className="lead">Full papers in the MAKAUT pattern: Group A objective, Group B short answers, Group C long answers. The admin opens each paper when it&apos;s time to try it. Write the whole paper on paper in 3 hours, then upload photos of your answer sheets for marking.</p>
          <Gate><List subject={subject} base={base} papers={papers} /></Gate>
        </>
      )}
    </main>
  );
}

function List({ subject, base, papers }: { subject: string; base: string; papers: string[] }) {
  const { user, canSeeProgress } = useAuth();
  const [items, setItems] = useState<Record<string, Loaded>>({});
  useEffect(() => {
    if (!user) return;
    papers.forEach((id) => loadPaper(user.uid, subject, id, canSeeProgress).then((l) => setItems((x) => ({ ...x, [id]: l }))));
  }, [user, subject, papers, canSeeProgress]);
  return (
    <ul className="paper-list">
      {papers.map((id, i) => {
        const l = items[id];
        return (
          <li key={id} className={'tool-card' + (l?.state === 'open' ? '' : ' dim')}>
            <span className="tool-icon"><Icon name={l?.state === 'open' ? 'unlock' : l ? 'lock' : 'file'} size={22} /></span>
            <b>Paper {i + 1}{l?.state === 'open' ? `: ${l.paper.title}` : ''}</b>
            <span className="muted">
              {!l ? 'Loading…' : l.state === 'open' ? `${l.paper.minutes / 60} hours · ${l.paper.fullMarks} marks` : l.state === 'locked' ? 'The admin opens this paper when it’s time to try it' : l.state === 'missing' ? 'Not uploaded yet' : l.msg}
            </span>
            {l?.state === 'open' && l.marks !== undefined && <span className="badge ok">Your marks: {l.marks} / {l.paper.fullMarks}</span>}
            {l?.state === 'open' && <Link className="button primary" href={`${base}/papers/${id}`}>Open paper <Icon name="arrow-right" size={16} /></Link>}
          </li>
        );
      })}
    </ul>
  );
}

export function PaperView({ subject, name, code, base, paper }: { subject: string; name: string; code: string; base: string; paper: string }) {
  return (
    <main className="page paper">
      <div className="no-print toolbar"><Link href={`${base}/papers`}><Icon name="arrow-left" size={16} /> All papers</Link></div>
      <Gate><Sheet subject={subject} name={name} code={code} paper={paper} /></Gate>
    </main>
  );
}

function Sheet({ subject, name, code, paper }: { subject: string; name: string; code: string; paper: string }) {
  const { user } = useAuth();
  const [l, setL] = useState<Loaded | null>(null);
  useEffect(() => { if (user) loadPaper(user.uid, subject, paper, false).then(setL); }, [user, subject, paper]);
  if (!l) return <p className="muted">Loading the paper…</p>;
  if (l.state === 'locked') return <p className="locked"><Icon name="lock" size={18} /> The admin hasn&apos;t opened this paper yet. The admin opens each paper when it&apos;s time to try it.</p>;
  if (l.state === 'missing') return <p className="locked">This paper hasn&apos;t been uploaded yet.</p>;
  if (l.state === 'error') return <p className="error">{l.msg}</p>;
  const p = l.paper;
  return (
    <>
      <PaperTimer paperKey={paperDocId(subject, paper)} minutes={p.minutes} />
      <div className="no-print toolbar right"><button className="primary" onClick={() => window.print()}><Icon name="printer" size={17} /> Print this paper</button></div>
      <header className="paper-head">
        <h1>{name} · {p.title}</h1>
        <div className="paper-meta"><span>Paper code: {code}</span><span>Time allotted: {p.minutes / 60} hours</span><span>Full marks: {p.fullMarks}</span></div>
        <p className="muted">Figures in the margin show full marks. Candidates are required to give their answers in their own words as far as practicable.</p>
      </header>
      {p.sections.map((s) => (
        <section key={s.title} className="paper-section">
          <h2>{s.title}</h2>
          <Tex text={s.instructions} className="instructions" />
          <ol>{s.questions.map((q, i) => <li key={i}><span className="marks">[{q.marks}]</span><Tex text={q.text} /></li>)}</ol>
        </section>
      ))}
      <AnswerSheets subject={subject} paperKey={paperDocId(subject, paper)} minutes={p.minutes} fullMarks={p.fullMarks} />
    </>
  );
}

// A 3-hour clock for sitting the paper. Kept on this device only; it never stops her uploading.
const startKey = (key: string) => `ece-paper-start:${key}`;
function PaperTimer({ paperKey, minutes }: { paperKey: string; minutes: number }) {
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const v = Number(localStorage.getItem(startKey(paperKey))); setStart(v > 0 ? v : null); }, [paperKey]);
  useEffect(() => { if (!start) return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, [start]);
  const begin = () => { const t = Date.now(); localStorage.setItem(startKey(paperKey), String(t)); setStart(t); setNow(t); };
  const clear = () => { localStorage.removeItem(startKey(paperKey)); setStart(null); };
  if (!start) return (
    <div className="no-print paper-timer">
      <span><Icon name="timer" size={17} /> You have {minutes / 60} hours. Start the clock when you begin writing.</span>
      <button className="primary small" onClick={begin}>Start the {minutes / 60}-hour clock</button>
    </div>
  );
  const left = Math.max(0, start + minutes * 60_000 - now);
  const hms = [Math.floor(left / 3_600_000), Math.floor(left / 60_000) % 60, Math.floor(left / 1000) % 60].map((n, i) => (i ? String(n).padStart(2, '0') : String(n))).join(':');
  return (
    <div className={'no-print paper-timer' + (left === 0 ? ' over' : left < 15 * 60_000 ? ' low' : '')} role="timer" aria-live="off">
      <span><Icon name="timer" size={17} /> {left === 0 ? 'Time is up. Put your pen down and upload your answer sheets below.' : <>Time left: <b>{hms}</b></>}</span>
      <button className="small" onClick={clear}>Reset clock</button>
    </div>
  );
}

// Her answer sheets for the whole paper: photos only, at least one page, sent together as one submission.
const MAX_SHEETS = 24;
function AnswerSheets({ subject, paperKey, minutes, fullMarks }: { subject: string; paperKey: string; minutes: number; fullMarks: number }) {
  const { user } = useAuth();
  const latest = useLatestAttempts(subject);
  const sent = latest?.[refKey('paper', paperKey)];
  const [pages, setPages] = useState<Page[]>([]);
  const [state, setState] = useState<'' | 'saving' | 'error'>('');
  const [msg, setMsg] = useState('');
  const [again, setAgain] = useState(false);
  const onError = (m: string) => { setMsg(m); setState(m ? 'error' : ''); };
  const submit = async () => {
    if (!user || !pages.length) return;
    setState('saving'); setMsg('');
    try {
      const ids = await savePages(user.uid, pages, setMsg);
      await recordAttempt(user.uid, { subject, chapter: '', kind: 'paper', ref: paperKey, data: { photos: ids } });
      setPages([]); setAgain(false); setState('');
      localStorage.removeItem(startKey(paperKey));
    } catch (e) { setState('error'); setMsg(`Not sent: ${(e as Error).message}`); }
  };
  if (!latest) return <p className="no-print muted">Loading your answer sheets…</p>;
  if (sent && !again) return (
    <section className="no-print paper-upload">
      <h2><Icon name="check" size={20} /> Answer sheets sent</h2>
      <p>You sent {pageCount(sent.data)} on {new Date(sent.at).toLocaleString()}{sent.redo ? ` (attempt ${sent.n})` : ''}. The admin will mark it out of {fullMarks}.</p>
      <button className="small" onClick={() => setAgain(true)}><Icon name="refresh" size={15} /> Sit this paper again</button>
      <p className="muted small">A new set of sheets counts as a redo. Your first try is kept.</p>
    </section>
  );
  return (
    <section className="no-print paper-upload">
      <h2><Icon name="camera" size={20} /> Upload your answer sheets</h2>
      <p>Write every answer on paper, as in the exam. When you finish, or when the {minutes / 60} hours are up, take a photo of each page in order and send them all together. Typed answers are not taken for this paper.</p>
      <PhotoPicker pages={pages} setPages={setPages} max={MAX_SHEETS} disabled={state === 'saving'} onError={onError} note={`Up to ${MAX_SHEETS} pages. Check each page is sharp and the right way up.`} />
      {msg && <p className={state === 'error' ? 'error small' : 'muted small'} role="status">{msg}</p>}
      <button className="primary" disabled={!pages.length || pagesBusy(pages) || state === 'saving'} onClick={() => void submit()}>
        <Icon name="file" size={17} /> {state === 'saving' ? 'Sending…' : pages.length ? `Send ${pages.length} page${pages.length > 1 ? 's' : ''} for marking` : 'Add at least one page to send'}
      </button>
      {again && <button className="small" disabled={state === 'saving'} onClick={() => { setAgain(false); setPages([]); }}>Cancel</button>}
    </section>
  );
}
function pageCount(data: string) {
  try { const n = (JSON.parse(data).photos as string[]).length; return `${n} page${n > 1 ? 's' : ''}`; } catch { return 'your pages'; }
}
