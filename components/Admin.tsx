'use client';
// Admin tools: content upload, who can use the site and what each student may see, papers,
// marking, students' progress and paper marks. Firestore rules enforce all of this; the page only
// shows the buttons to the admin.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { docId, fb, fs, paperDocId, subjectFromDoc } from '@/lib/firebase';
import { loadChapter, loadOutline, saveResult, useLog, type Attempt } from '@/lib/data';
import { autoGrade, type Resp } from '@/lib/grade';
import { dayOf } from '@/lib/store';
import { isWrittenPart, type ExamQ, type Paper, type Question, type WrittenPart } from '@/content/types';
import { DashboardBody } from './Dashboard';
import Tex from './Tex';
import Icon from './Icon';

type Sub = { id: string; sem: number; name: string; icon: string; base: string; papers: string[]; chapters: { id: string; title: string }[] };
type Person = { uid: string; name: string; email: string; seen: number; role: string | null; answers: boolean; progress: boolean };
type PaperRow = { key: string; subject: string; id: string; title: string; unlocked: boolean };

export default function Admin({ subjects }: { subjects: Sub[] }) {
  const { ready, user, access, signIn } = useAuth();
  if (!ready) return <main className="page"><p className="muted">Checking sign-in…</p></main>;
  if (!user) return <main className="page"><h1>Admin</h1><button className="primary" onClick={signIn}>Sign in with Google</button></main>;
  if (access !== 'admin') return <main className="page"><h1>Admin</h1><p className="locked">This account ({user.email}) isn&apos;t an admin.</p></main>;
  return <Panel subjects={subjects} me={user.uid} />;
}

function Panel({ subjects, me }: { subjects: Sub[]; me: string }) {
  const [people, setPeople] = useState<Person[]>([]);
  const [papers, setPapers] = useState<PaperRow[]>([]);
  const [msg, setMsg] = useState('');
  const [student, setStudent] = useState('');

  const refresh = useCallback(async () => {
    try {
      const { db } = await fb();
      const { collection, getDocs } = await fs();
      const [u, r, p] = await Promise.all([getDocs(collection(db, 'users')), getDocs(collection(db, 'roles')), getDocs(collection(db, 'papers'))]);
      const roles: Record<string, { role: string; answers?: boolean; progress?: boolean }> = {};
      r.forEach((d) => { roles[d.id] = d.data() as { role: string }; });
      const list: Person[] = [];
      u.forEach((d) => {
        const x = d.data(), rl = roles[d.id];
        list.push({ uid: d.id, name: x.name, email: x.email, seen: x.seen ?? 0, role: rl?.role ?? null, answers: rl?.answers === true, progress: rl?.progress === true });
      });
      setPeople(list.sort((a, b) => b.seen - a.seen));
      const pr: PaperRow[] = [];
      p.forEach((d) => { const x = d.data(); pr.push({ key: d.id, subject: x.subject, id: x.id, title: x.title, unlocked: !!x.unlocked }); });
      setPapers(pr.sort((a, b) => a.key.localeCompare(b.key)));
    } catch (e) { setMsg((e as Error).message); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  // Student access: the roles doc always holds exactly these five fields (the rules check them).
  async function setAccess(p: Person, next: { student: boolean; answers: boolean; progress: boolean }) {
    const { db } = await fb();
    const { doc, setDoc, deleteDoc } = await fs();
    try {
      if (next.student) await setDoc(doc(db, 'roles', p.uid), { role: 'student', name: p.name ?? '', email: p.email ?? '', answers: next.answers, progress: next.progress });
      else await deleteDoc(doc(db, 'roles', p.uid));
      await refresh();
    } catch (e) { setMsg((e as Error).message); }
  }

  async function upload(file: File) {
    setMsg('');
    try {
      const data = JSON.parse(await file.text()) as { format?: string; papers?: (Paper & { subject: string })[] };
      if (data.format !== 'ece-papers-v1' || !Array.isArray(data.papers)) throw new Error('This isn’t an ECE papers file.');
      const { db } = await fb();
      const { doc, setDoc } = await fs();
      let n = 0;
      for (const p of data.papers) {
        const sub = subjects.find((s) => s.id === p.subject);
        if (!sub || !sub.papers.includes(p.id)) throw new Error(`Unknown paper ${p.subject} ${p.id}`);
        const key = paperDocId(p.subject, p.id);
        const was = papers.find((x) => x.key === key)?.unlocked ?? false;
        await setDoc(doc(db, 'papers', key), { subject: p.subject, id: p.id, title: p.title, minutes: p.minutes, fullMarks: p.fullMarks, sections: p.sections, unlocked: was });
        n++;
      }
      setMsg(`Uploaded ${n} papers. Unlock state kept as it was.`);
      await refresh();
    } catch (e) { setMsg((e as Error).message); }
  }

  async function setUnlocked(p: PaperRow, unlocked: boolean) {
    const { db } = await fb();
    const { doc, updateDoc } = await fs();
    try { await updateDoc(doc(db, 'papers', p.key), { unlocked }); await refresh(); } catch (e) { setMsg((e as Error).message); }
  }

  const students = people.filter((p) => p.role === 'student');
  return (
    <main className="page wide admin">
      <h1>Admin</h1>
      {msg && <p className="notice" role="status">{msg}</p>}

      <ContentCard subjects={subjects} />

      <section className="admin-box">
        <h2>People</h2>
        <p className="muted small">Everyone who has signed in. Student opens the lessons. Show answers lets her see right and wrong, solutions and model answers (and marks her own work straight away). Show progress shows her scores, rings and dashboard. Both are off until you turn them on; her answers are saved either way.</p>
        <table className="history">
          <thead><tr><th>Name</th><th>Email</th><th>Last seen</th><th>Access</th><th>Show answers</th><th>Show progress</th><th /></tr></thead>
          <tbody>{people.map((p) => {
            const st = p.role === 'student';
            const set = (patch: Partial<{ student: boolean; answers: boolean; progress: boolean }>) => setAccess(p, { student: st, answers: p.answers, progress: p.progress, ...patch });
            return (
              <tr key={p.uid}>
                <td>{p.name || '–'}</td><td>{p.email}</td><td>{p.seen ? new Date(p.seen).toLocaleDateString() : '–'}</td>
                {p.uid === me || p.role === 'admin' ? <td colSpan={4}>{p.uid === me ? 'Admin (you)' : 'Admin'}</td> : (
                  <>
                    <td><label className="toggle"><input type="checkbox" checked={st} onChange={(e) => set({ student: e.target.checked, answers: false, progress: false })} /> Student</label></td>
                    <td><label className="toggle"><input type="checkbox" disabled={!st} checked={p.answers} onChange={(e) => set({ answers: e.target.checked })} /> {p.answers ? 'On' : 'Off'}</label></td>
                    <td><label className="toggle"><input type="checkbox" disabled={!st} checked={p.progress} onChange={(e) => set({ progress: e.target.checked })} /> {p.progress ? 'On' : 'Off'}</label></td>
                    <td>{st && <button className="small" onClick={() => setStudent(p.uid)}><Icon name="chart" size={15} /> View progress</button>}</td>
                  </>
                )}
              </tr>
            );
          })}</tbody>
        </table>
      </section>

      <section className="admin-box">
        <h2>Papers</h2>
        <p className="muted small">Upload the papers file (questions only, no answers). Uploading again updates the questions and keeps each paper open or closed.</p>
        <input type="file" accept="application/json,.json" onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f); e.target.value = ''; }} />
        {papers.length > 0 && (
          <table className="history">
            <thead><tr><th>Subject</th><th>Paper</th><th>Open for students</th></tr></thead>
            <tbody>{papers.map((p) => (
              <tr key={p.key}>
                <td>{subjects.find((s) => s.id === p.subject)?.name ?? subjectFromDoc(p.subject)}</td><td>{p.title}</td>
                <td><label className="toggle"><input type="checkbox" checked={p.unlocked} onChange={(e) => setUnlocked(p, e.target.checked)} /> {p.unlocked ? 'Open' : 'Locked'}</label></td>
              </tr>
            ))}</tbody>
          </table>
        )}
      </section>

      <section className="admin-box" id="student">
        <h2>Student progress, marking and marks</h2>
        {!students.length ? <p className="muted">No students yet.</p> : (
          <>
            <select value={student} onChange={(e) => setStudent(e.target.value)} aria-label="Student">
              <option value="">Choose a student</option>
              {students.map((s) => <option key={s.uid} value={s.uid}>{s.name || s.email}</option>)}
            </select>
            {student && <StudentView key={student} uid={student} subjects={subjects} papers={papers} />}
          </>
        )}
      </section>
    </main>
  );
}

// ---- Content pack upload ----
type Pack = { format: string; v: number; outline: Record<string, unknown>; content: Record<string, unknown>; keys: Record<string, unknown> };
const MAX_DOC = 900_000;

function ContentCard({ subjects }: { subjects: Sub[] }) {
  const [now, setNow] = useState<{ v: number; subjects: number; chapters: number } | null | undefined>();
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const check = useCallback(async () => {
    try {
      const { db } = await fb();
      const { collection, getDocs } = await fs();
      const snap = await getDocs(collection(db, 'outline'));
      let v = 0, chapters = 0;
      snap.forEach((d) => { const x = d.data(); v = Math.max(v, x.v ?? 0); try { chapters += (JSON.parse(x.data) as unknown[]).length; } catch { /* skip */ } });
      setNow(snap.size ? { v, subjects: snap.size, chapters } : null);
    } catch (e) { setMsg((e as Error).message); }
  }, []);
  useEffect(() => { void check(); }, [check]);

  async function upload(file: File) {
    setMsg(''); setBusy(true);
    try {
      const p = JSON.parse(await file.text()) as Pack;
      if (p.format !== 'ece-content-v1' || typeof p.v !== 'number' || !p.outline || !p.content || !p.keys) throw new Error('This isn’t an ECE content pack (npm run pack).');
      const known = new Set(subjects.map((s) => docId(s.id)));
      for (const k of Object.keys(p.outline)) if (!known.has(k)) throw new Error(`Unknown subject in the pack: ${k}`);
      for (const k of Object.keys(p.content)) if (!(k in p.keys)) throw new Error(`No answers for ${k} in the pack.`);
      // Chapters and answers first, outlines last: an outline's v tells browsers their saved copy is out of date.
      const docs: [string, string, string][] = [
        ...Object.entries(p.content).map(([k, d]) => ['content', k, JSON.stringify(d)] as [string, string, string]),
        ...Object.entries(p.keys).map(([k, d]) => ['keys', k, JSON.stringify(d)] as [string, string, string]),
        ...Object.entries(p.outline).map(([k, d]) => ['outline', k, JSON.stringify(d)] as [string, string, string]),
      ];
      for (const [c, k, d] of docs) if (d.length > MAX_DOC) throw new Error(`${c}/${k} is too big for one Firestore document.`);
      const { db } = await fb();
      const { doc, writeBatch } = await fs();
      let i = 0;
      while (i < docs.length) {
        // At most 400 writes and about 8 MB per batch.
        const batch = writeBatch(db);
        let n = 0, bytes = 0;
        while (i < docs.length && n < 400 && (n === 0 || bytes + docs[i][2].length < 8_000_000)) {
          const [c, k, d] = docs[i++];
          batch.set(doc(db, c, k), { data: d, v: p.v });
          n++; bytes += d.length;
        }
        await batch.commit();
        setMsg(`Writing… ${i} of ${docs.length} documents`);
      }
      setMsg(`Uploaded ${Object.keys(p.outline).length} subjects, ${Object.keys(p.content).length} chapters (${docs.length} documents). Reload pages to see the new version.`);
      await check();
    } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }

  return (
    <section className="admin-box">
      <h2>Content</h2>
      <p className="muted small">Lessons, questions and answers are not in the site&apos;s files. Make the pack with <code>npm run pack -- &lt;file outside the repo&gt;</code> and upload it here after every content change.</p>
      <p className="small">{now === undefined ? 'Checking what is online…' : now === null ? <b>Nothing uploaded yet.</b> : <>Online: version <b>{new Date(now.v).toLocaleString()}</b> · {now.subjects} subjects · {now.chapters} chapters</>}</p>
      <input type="file" accept="application/json,.json" disabled={busy} onChange={(e) => { const f = e.target.files?.[0]; if (f) void upload(f); e.target.value = ''; }} />
      {msg && <p className="notice small" role="status">{msg}</p>}
    </section>
  );
}

// ---- One student ----
function StudentView({ uid, subjects, papers }: { uid: string; subjects: Sub[]; papers: PaperRow[] }) {
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [msg, setMsg] = useState('');
  useEffect(() => {
    (async () => {
      const { db } = await fb();
      const { collection, getDocs } = await fs();
      const m = await getDocs(collection(db, 'users', uid, 'marks'));
      const mk: Record<string, number> = {};
      m.forEach((d) => { mk[d.id] = d.data().marks; });
      setMarks(mk);
    })().catch((e) => setMsg((e as Error).message));
  }, [uid]);

  async function saveMark(key: string, v: string) {
    const n = Number(v);
    if (v === '' || !Number.isFinite(n) || n < 0 || n > 70) { setMsg('Marks must be a number from 0 to 70.'); return; }
    const { db } = await fb();
    const { doc, setDoc } = await fs();
    try { await setDoc(doc(db, 'users', uid, 'marks', key), { marks: n, outOf: 70, at: Date.now() }); setMarks({ ...marks, [key]: n }); setMsg('Marks saved.'); } catch (e) { setMsg((e as Error).message); }
  }

  return (
    <div className="student-view">
      {msg && <p className="notice">{msg}</p>}
      <Marking uid={uid} subjects={subjects} />
      <h3>Paper marks</h3>
      {subjects.filter((s) => s.papers.length).map((s) => (
        <div key={s.id} className="marks-row">
          <b>{s.name}</b>
          {s.papers.map((id, i) => {
            const key = paperDocId(s.id, id);
            return (
              <label key={id} className={papers.some((x) => x.key === key) ? '' : 'dim'}>Paper {i + 1} marks
                <input type="number" min={0} max={70} defaultValue={marks[key] ?? ''} onBlur={(e) => { if (e.target.value !== String(marks[key] ?? '')) void saveMark(key, e.target.value); }} />
              </label>
            );
          })}
        </div>
      ))}
      <h3>Progress</h3>
      <DashboardBody subjects={subjects} uid={uid} />
    </div>
  );
}

// Every question and exam question of the subjects, with answers (admin reads keys).
type Bank = { q: Map<string, Question>; exam: Map<string, ExamQ> };
async function loadBank(subjects: string[]): Promise<Record<string, Bank>> {
  const out: Record<string, Bank> = {};
  for (const s of subjects) {
    const o = await loadOutline(s);
    const chs = await Promise.all((o?.chapters ?? []).map((c) => loadChapter(s, c.id, true)));
    const b: Bank = { q: new Map(), exam: new Map() };
    for (const c of chs) {
      if (!c) continue;
      for (const q of c.questions) if ('solution' in q) b.q.set(q.id, q as Question);
      for (const e of c.examSet ?? []) if ('model' in e) b.exam.set(e.id, e as ExamQ);
    }
    out[s] = b;
  }
  return out;
}

type Suggest = { score: number; detail: Record<string, number>; manual: boolean; max: number; note?: string };
const parse = (a: Attempt) => { try { return JSON.parse(a.data) as { r?: Resp; ids?: string[]; text?: string; seconds?: number } & { r?: Record<string, Resp> }; } catch { return {}; } };
function suggest(a: Attempt, b?: Bank): Suggest {
  const d = parse(a);
  if (a.kind === 'exam') return { score: 0, detail: {}, manual: true, max: b?.exam.get(a.ref)?.marks ?? 10 };
  if (a.kind === 'q') {
    const q = b?.q.get(a.ref);
    if (!q) return { score: 0, detail: {}, manual: true, max: 1, note: 'question not in the uploaded content' };
    const g = autoGrade(q, d.r as Resp);
    return { ...g, detail: {}, max: q.type === 'long' ? q.parts.length : 1 };
  }
  const ids = d.ids ?? [];
  const rs = (d.r ?? {}) as Record<string, Resp>;
  const detail: Record<string, number> = {};
  let manual = false;
  for (const id of ids) {
    const q = b?.q.get(id);
    if (!q) { detail[id] = 0; manual = true; continue; }
    const g = autoGrade(q, rs[id]);
    detail[id] = g.score;
    if (g.manual && rs[id] !== undefined) manual = true;
  }
  return { score: ids.length ? ids.reduce((x, id) => x + detail[id], 0) / ids.length : 0, detail, manual, max: ids.length };
}

function Marking({ uid, subjects }: { uid: string; subjects: Sub[] }) {
  const { attempts, results, error } = useLog(uid, true);
  const [bank, setBank] = useState<Record<string, Bank> | null>(null);
  const [msg, setMsg] = useState('');
  const pending = useMemo(() => (attempts && results ? attempts.filter((a) => a.id && !results[a.id]) : []), [attempts, results]);
  const need = useMemo(() => [...new Set(pending.map((a) => a.subject))].sort().join(','), [pending]);
  useEffect(() => { if (need) loadBank(need.split(',')).then(setBank).catch((e) => setMsg((e as Error).message)); }, [need]);
  const name = (s: string) => subjects.find((x) => x.id === s)?.name ?? s;
  const chapterTitle = (s: string, c: string) => subjects.find((x) => x.id === s)?.chapters.find((x) => x.id === c)?.title ?? c;
  const what = (a: Attempt) => a.kind === 'q' ? `Practice · ${chapterTitle(a.subject, a.chapter)}` : a.kind === 'exam' ? `Exam set · ${chapterTitle(a.subject, a.chapter)}` : a.kind === 'test' ? `Chapter test · ${chapterTitle(a.subject, a.chapter)}` : a.kind === 'daily' ? `Daily test ${a.ref.slice(6)}` : 'Mock test';

  if (error) return <p className="error">{error}</p>;
  if (!attempts || !results) return <p className="muted">Loading attempts…</p>;
  const ready = !!bank && need.split(',').every((s) => !s || bank[s]);
  const rows = pending.map((a) => ({ a, s: suggest(a, bank?.[a.subject]) }));
  const auto = rows.filter((x) => !x.s.manual);
  const manual = rows.filter((x) => x.s.manual);

  async function gradeAll() {
    setMsg('');
    try {
      for (const { a, s } of auto) await saveResult(uid, a.id, { score: s.score, detail: JSON.stringify(s.detail), at: Date.now(), by: 'auto' });
      setMsg(`Marked ${auto.length} answers.`);
    } catch (e) { setMsg((e as Error).message); }
  }

  return (
    <>
      <h3>Marking</h3>
      {msg && <p className="notice small">{msg}</p>}
      {!pending.length ? <p className="muted small">Nothing waiting for marking.</p> : !ready ? <p className="muted small">Loading questions and answers…</p> : (
        <>
          <p className="small">{pending.length} waiting: {auto.length} can be marked automatically, {manual.length} need you.
            {auto.length > 0 && <> <button className="primary small" onClick={gradeAll}><Icon name="check" size={15} /> Mark {auto.length} automatically</button></>}
          </p>
          <ol className="marking-list">{manual.map(({ a, s }) => <MarkRow key={a.id} uid={uid} a={a} s={s} bank={bank![a.subject]} title={`${name(a.subject)} · ${what(a)}`} />)}</ol>
        </>
      )}
      <h3>Attempts</h3>
      <table className="history">
        <thead><tr><th>Date</th><th>What</th><th>Attempt</th><th>Score</th></tr></thead>
        <tbody>{[...attempts].reverse().slice(0, 60).map((a) => {
          const r = results[a.id];
          return (
            <tr key={a.id || a.at}>
              <td>{dayOf(a.at)}</td>
              <td>{name(a.subject)} · {what(a)}</td>
              <td>{a.redo ? <span className="redo-tag">Redo · attempt {a.n}</span> : 'First try'}</td>
              <td>{r ? <span className="score-pill">{Math.round(r.score * 100)}%{r.by === 'admin' ? ' (you)' : ''}</span> : <span className="muted small">waiting</span>}</td>
            </tr>
          );
        })}</tbody>
      </table>
    </>
  );
}

// One attempt that needs a person: her written text, the model answer, and a marks box.
function MarkRow({ uid, a, s, bank, title }: { uid: string; a: Attempt; s: Suggest; bank: Bank; title: string }) {
  const d = parse(a);
  const [v, setV] = useState(a.kind === 'exam' ? '' : String(Math.round(s.score * s.max * 10) / 10));
  const [err, setErr] = useState('');
  const save = async () => {
    const n = Number(v);
    if (v.trim() === '' || !Number.isFinite(n) || n < 0 || n > s.max) { setErr(`Marks must be from 0 to ${s.max}.`); return; }
    try { await saveResult(uid, a.id, { score: n / s.max, detail: JSON.stringify(s.detail), at: Date.now(), by: 'admin' }); } catch (e) { setErr((e as Error).message); }
  };
  // Questions to show: the one question, or in a test the ones with written parts.
  const shown: { q?: Question; e?: ExamQ; r?: Resp; text?: string }[] =
    a.kind === 'exam' ? [{ e: bank.exam.get(a.ref), text: d.text }]
      : a.kind === 'q' ? [{ q: bank.q.get(a.ref), r: d.r as Resp }]
        : (d.ids ?? []).map((id) => ({ q: bank.q.get(id), r: (d.r as Record<string, Resp> | undefined)?.[id] })).filter((x) => x.q?.type === 'long' && x.q.parts.some(isWrittenPart) && x.r !== undefined);
  return (
    <li className="qcard mark-row">
      <div className="qtype">{title}{a.redo && <span className="redo-tag">Redo · attempt {a.n}</span>}<span className="marks-tag">{new Date(a.at).toLocaleString()}</span></div>
      {s.note && <p className="error small">{s.note}</p>}
      {shown.map((x, i) => (
        <div key={i} className="mark-q">
          {x.e && <>
            <Tex text={x.e.prompt} className="prompt" />
            <pre className="her-text">{x.text || '(no text written)'}</pre>
            <details className="solution"><summary>Model answer and points</summary><Tex text={x.e.model} /><ul>{x.e.points.map((p, k) => <li key={k}><Tex text={p} className="inline" /></li>)}</ul></details>
          </>}
          {x.q && <>
            <Tex text={x.q.prompt} className="prompt" />
            {x.q.type === 'long' ? x.q.parts.map((p, k) => (
              <div key={k} className="part">
                <Tex text={`(${String.fromCharCode(97 + k)}) ` + p.prompt} />
                <pre className="her-text">{(Array.isArray(x.r) ? x.r[k] : '') || '(blank)'}</pre>
                {isWrittenPart(p) ? <details className="solution"><summary>Model answer</summary><Tex text={(p as WrittenPart).model} /><ul>{(p as WrittenPart).points.map((pt, j) => <li key={j}><Tex text={pt} className="inline" /></li>)}</ul></details>
                  : <p className="muted small">Expected: {(p as { answer: string }).answer}</p>}
              </div>
            )) : <pre className="her-text">{String(x.r ?? '(blank)')}</pre>}
          </>}
        </div>
      ))}
      <div className="marks-row">
        <label>Marks (0 to {s.max}){a.kind !== 'exam' && <span className="muted small"> · auto-marked parts give {Math.round(s.score * s.max * 10) / 10}</span>}
          <input type="number" min={0} max={s.max} step={0.5} value={v} onChange={(e) => setV(e.target.value)} />
        </label>
        <button className="primary small" onClick={save}>Save marks</button>
      </div>
      {err && <p className="error small">{err}</p>}
    </li>
  );
}
