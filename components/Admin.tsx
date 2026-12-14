'use client';
// Admin tools: who can use the site, which papers are open, students' progress and paper marks.
// Firestore rules enforce all of this; the page only shows the buttons to the admin.
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { fb, fs, paperDocId, subjectFromDoc } from '@/lib/firebase';
import type { Paper } from '@/content/types';
import type { SubjectProgress } from '@/lib/store';

type Sub = { id: string; name: string; papers: string[]; chapters: { id: string; title: string; total: number }[] };
type Person = { uid: string; name: string; email: string; seen: number; role: string | null };
type PaperRow = { key: string; subject: string; id: string; title: string; unlocked: boolean };

export default function Admin({ subjects }: { subjects: Sub[] }) {
  const { ready, user, role, signIn } = useAuth();
  if (!ready) return <main className="page"><p className="muted">Checking sign-in…</p></main>;
  if (!user) return <main className="page"><h1>Admin</h1><button className="primary" onClick={signIn}>Sign in with Google</button></main>;
  if (role !== 'admin') return <main className="page"><h1>Admin</h1><p className="locked">This account ({user.email}) isn&apos;t an admin.</p></main>;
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
      const roles: Record<string, string> = {};
      r.forEach((d) => { roles[d.id] = d.data().role; });
      const list: Person[] = [];
      u.forEach((d) => { const x = d.data(); list.push({ uid: d.id, name: x.name, email: x.email, seen: x.seen ?? 0, role: roles[d.id] ?? null }); });
      setPeople(list.sort((a, b) => b.seen - a.seen));
      const pr: PaperRow[] = [];
      p.forEach((d) => { const x = d.data(); pr.push({ key: d.id, subject: x.subject, id: x.id, title: x.title, unlocked: !!x.unlocked }); });
      setPapers(pr.sort((a, b) => a.key.localeCompare(b.key)));
    } catch (e) { setMsg((e as Error).message); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);

  async function setStudentRole(p: Person, on: boolean) {
    const { db } = await fb();
    const { doc, setDoc, deleteDoc } = await fs();
    try {
      if (on) await setDoc(doc(db, 'roles', p.uid), { role: 'student', name: p.name, email: p.email });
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

      <section className="admin-box">
        <h2>People</h2>
        <p className="muted small">Everyone who has signed in. Turn on Student to let someone save progress online and open unlocked papers.</p>
        <table className="history">
          <thead><tr><th>Name</th><th>Email</th><th>Last seen</th><th>Access</th></tr></thead>
          <tbody>{people.map((p) => (
            <tr key={p.uid}>
              <td>{p.name || '–'}</td><td>{p.email}</td><td>{p.seen ? new Date(p.seen).toLocaleDateString() : '–'}</td>
              <td>{p.uid === me ? 'Admin (you)' : p.role === 'admin' ? 'Admin' : (
                <label className="toggle"><input type="checkbox" checked={p.role === 'student'} onChange={(e) => setStudentRole(p, e.target.checked)} /> Student</label>
              )}</td>
            </tr>
          ))}</tbody>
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

      <section className="admin-box">
        <h2>Student progress and marks</h2>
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

function StudentView({ uid, subjects, papers }: { uid: string; subjects: Sub[]; papers: PaperRow[] }) {
  const [prog, setProg] = useState<Record<string, SubjectProgress> | null>(null);
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [msg, setMsg] = useState('');
  useEffect(() => {
    (async () => {
      const { db } = await fb();
      const { collection, getDocs } = await fs();
      const [p, m] = await Promise.all([getDocs(collection(db, 'users', uid, 'progress')), getDocs(collection(db, 'users', uid, 'marks'))]);
      const out: Record<string, SubjectProgress> = {};
      p.forEach((d) => { try { out[subjectFromDoc(d.id)] = JSON.parse(d.data().data); } catch { /* skip a broken copy */ } });
      setProg(out);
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

  if (!prog) return <p className="muted">{msg || 'Loading…'}</p>;
  return (
    <div className="student-view">
      {msg && <p className="notice">{msg}</p>}
      {subjects.map((s) => {
        const p = prog[s.id];
        const done = s.chapters.filter((c) => p?.chapters[c.id]?.done).length;
        const dailies = Object.values(p?.daily ?? {}).filter((d) => d.finished).length;
        return (
          <div key={s.id} className="dash-block">
            <h3>{s.name} <span className="muted small">{done}/{s.chapters.length} chapters done · {dailies} daily tests · last active {p?.updated ? new Date(p.updated).toLocaleDateString() : 'never'}</span></h3>
            {p && (
              <ul className="mini-list">{s.chapters.map((c) => {
                const r = p.chapters[c.id]?.results ?? {};
                const sc = c.total ? Object.values(r).reduce((a, b) => a + b, 0) / c.total : 0;
                return <li key={c.id}>{p.chapters[c.id]?.done ? '✓' : '·'} {c.title}: {Object.keys(r).length}/{c.total} tried, {Math.round(sc * 100)}% of marks</li>;
              })}</ul>
            )}
            <div className="marks-row">
              {s.papers.map((id, i) => {
                const key = paperDocId(s.id, id);
                const up = papers.some((x) => x.key === key);
                return (
                  <label key={id} className={up ? '' : 'dim'}>Paper {i + 1} marks
                    <input type="number" min={0} max={70} defaultValue={marks[key] ?? ''} onBlur={(e) => { if (e.target.value !== String(marks[key] ?? '')) void saveMark(key, e.target.value); }} />
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
