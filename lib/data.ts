'use client';
// Everything that comes from Firestore after sign-in: lesson content, attempts and results.
//   outline/{sem-1__maths}            chapter summaries (JSON in data, pack version in v)
//   content/{sem-1__maths__integrals} chapter body: lessons, questions without answers
//   keys/{sem-1__maths__integrals}    answers and solutions (admin, or "Show answers" on)
//   checks/{sem-1__maths__integrals}  right options and accepted answers only ("Right or wrong" on)
//   attempts/{uid}/log/{id}           every answer she saves; never changed afterwards
//   results/{uid}/log/{same id}       its mark (her browser when "Show answers" is on, else the admin)
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { docId, fb, fs } from './firebase';
import { CONTENT_CACHE, useAuth } from './auth';
import { PASS } from './store';
import { merge } from '@/content/split';
import type { Chapter, ChapterBody, ChapterKeys, ChapterSummary, ChapterView } from '@/content/types';

export const chapterKey = (subject: string, chapter: string) => `${docId(subject)}__${chapter}`;

// ---- Content ----
const mem = new Map<string, Promise<unknown>>();
function once<T>(k: string, f: () => Promise<T>): Promise<T> {
  let p = mem.get(k) as Promise<T> | undefined;
  if (!p) { p = f(); mem.set(k, p); p.catch(() => mem.delete(k)); }
  return p;
}
type Doc<T> = { data: T; v: number };
async function read<T>(col: string, id: string): Promise<Doc<T> | null> {
  const { db } = await fb();
  const { doc, getDoc } = await fs();
  const d = await getDoc(doc(db, col, id));
  if (!d.exists()) return null;
  const x = d.data() as { data: string; v: number };
  return { data: JSON.parse(x.data) as T, v: x.v };
}

export type Outline = { chapters: ChapterSummary[]; v: number };
// Fetched once per visit; its v (the pack version) says whether a chapter kept on this device is current.
export const loadOutline = (subject: string) =>
  once<Outline | null>('o:' + subject, async () => { const d = await read<ChapterSummary[]>('outline', docId(subject)); return d && { chapters: d.data, v: d.v }; });

export const loadBody = (subject: string, chapter: string) => {
  const key = chapterKey(subject, chapter);
  return once<ChapterBody | null>('b:' + key, async () => {
    const ls = CONTENT_CACHE + key;
    const o = await loadOutline(subject);
    try {
      const c = JSON.parse(localStorage.getItem(ls) ?? 'null') as Doc<ChapterBody> | null;
      if (c && o && c.v === o.v) return c.data;
    } catch { /* a broken copy: fetch again */ }
    const d = await read<ChapterBody>('content', key);
    if (d) try { localStorage.setItem(ls, JSON.stringify(d)); } catch { /* storage full: memory only */ }
    return d?.data ?? null;
  });
};
// Answers stay in memory only, so turning "Show answers" off leaves none on the device after a reload.
export const loadKeys = (subject: string, chapter: string) =>
  once<ChapterKeys | null>('k:' + chapterKey(subject, chapter), async () => (await read<ChapterKeys>('keys', chapterKey(subject, chapter)))?.data ?? null);

// Marking data only, for "Right or wrong" in practice. Memory only, like the keys.
export const loadChecks = (subject: string, chapter: string) =>
  once<ChapterKeys | null>('ck:' + chapterKey(subject, chapter), async () => (await read<ChapterKeys>('checks', chapterKey(subject, chapter)))?.data ?? null);

export async function loadChapter(subject: string, chapter: string, withKeys: boolean): Promise<ChapterView | null> {
  const body = await loadBody(subject, chapter);
  if (!body || !withKeys) return body;
  const keys = await loadKeys(subject, chapter);
  return keys ? merge(body, keys) : body;
}
// True when the chapter came with its answers.
export const hasKeys = (c: ChapterView): c is Chapter => c.questions.every((q) => 'solution' in q);

// Runs a loader when key is set; the result belongs to that key only.
function useLoad<T>(key: string | null, f: () => Promise<T>): { data?: T; error?: string } {
  const [s, setS] = useState<{ key: string | null; data?: T; error?: string }>({ key: null });
  useEffect(() => {
    if (!key) return;
    let live = true;
    f().then((data) => { if (live) setS({ key, data }); }, (e) => { if (live) setS({ key, error: (e as Error).message }); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return s.key === key ? s : {};
}
// chapters undefined while loading (or without access); missing = not uploaded yet.
export function useOutline(subject: string): { chapters?: ChapterSummary[]; missing: boolean; error?: string } {
  const { access } = useAuth();
  const { data, error } = useLoad(access !== 'none' && subject ? 'o:' + subject : null, () => loadOutline(subject));
  return { chapters: data?.chapters, missing: data === null, error };
}
export function useOutlines(subjects: string[]): Record<string, ChapterSummary[]> | undefined {
  const { access } = useAuth();
  return useLoad(access !== 'none' ? 'os:' + subjects.join(',') : null, async () => {
    const list = await Promise.all(subjects.map((s) => loadOutline(s)));
    return Object.fromEntries(subjects.map((s, i) => [s, list[i]?.chapters ?? []]));
  }).data;
}
export function useChapter(subject: string, chapter: string) {
  const { access, canSeeAnswers } = useAuth();
  return useLoad(access !== 'none' ? `c:${subject}:${chapter}:${canSeeAnswers}` : null, () => loadChapter(subject, chapter, canSeeAnswers));
}
// Checks for a chapter when she may see right or wrong but not the answers; null otherwise.
export function useChecks(subject: string, chapter: string, need: boolean): ChapterKeys | null {
  const { access } = useAuth();
  return useLoad(access !== 'none' && need ? `ck:${subject}:${chapter}` : null, () => loadChecks(subject, chapter)).data ?? null;
}
export function useChapters(subject: string, ids: string[]) {
  const { access, canSeeAnswers } = useAuth();
  return useLoad(access !== 'none' ? `cs:${subject}:${canSeeAnswers}` : null, async () => {
    const list = await Promise.all(ids.map((id) => loadChapter(subject, id, canSeeAnswers)));
    return list.filter((c): c is ChapterView => !!c);
  });
}

// ---- Attempts and results ----
export type Kind = 'q' | 'test' | 'daily' | 'mock' | 'exam' | 'paper'; // paper: photos of a whole 70-mark paper
export type Attempt = { id: string; subject: string; chapter: string; kind: Kind; ref: string; n: number; redo: boolean; at: number; data: string };
export type Result = { score: number; detail: string; at: number; by: 'auto' | 'admin' };
export const refKey = (kind: Kind, ref: string) => `${kind}|${ref}`;

let version = 0;
const subs = new Set<() => void>();
const bump = () => { version++; subs.forEach((f) => f()); };
const useVersion = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => version, () => 0);
const attempts = new Map<string, Attempt[]>(); // uid -> log, oldest first
const results = new Map<string, Record<string, Result>>(); // uid -> attempt id -> result

export const attemptsOf = (uid: string) => once<void>('a:' + uid, async () => {
  const { db } = await fb();
  const { collection, getDocs } = await fs();
  const snap = await getDocs(collection(db, 'attempts', uid, 'log'));
  const list: Attempt[] = [];
  snap.forEach((d) => { list.push({ ...(d.data() as Omit<Attempt, 'id'>), id: d.id }); });
  attempts.set(uid, list.sort((a, b) => a.at - b.at));
  bump();
});
export const resultsOf = (uid: string) => once<void>('r:' + uid, async () => {
  const { db } = await fb();
  const { collection, getDocs } = await fs();
  const snap = await getDocs(collection(db, 'results', uid, 'log'));
  const out: Record<string, Result> = {};
  snap.forEach((d) => { out[d.id] = d.data() as Result; });
  results.set(uid, out);
  bump();
});

// Drop one student's cached log (after the admin resets it) so the next read fetches it again.
export function forgetLog(uid: string) {
  mem.delete('a:' + uid); mem.delete('r:' + uid);
  attempts.delete(uid); results.delete(uid);
  bump();
}

export function useLog(uid: string | undefined, withResults: boolean) {
  useVersion();
  const [error, setError] = useState('');
  useEffect(() => {
    if (!uid) return;
    attemptsOf(uid).catch((e) => setError((e as Error).message));
    if (withResults) resultsOf(uid).catch((e) => setError((e as Error).message));
  }, [uid, withResults]);
  return { attempts: uid ? attempts.get(uid) ?? null : null, results: uid && withResults ? results.get(uid) ?? null : null, error };
}

// How many times she has answered each question or taken each test in a subject: key refKey(kind, ref).
export function useAttempts(subject: string): Record<string, number> | null {
  const { user, access } = useAuth();
  const { attempts: list } = useLog(access !== 'none' ? user?.uid : undefined, false);
  return useMemo(() => {
    if (!list) return null;
    const c: Record<string, number> = {};
    for (const a of list) if (a.subject === subject) c[refKey(a.kind, a.ref)] = (c[refKey(a.kind, a.ref)] ?? 0) + 1;
    return c;
  }, [list, subject]);
}

// Her latest saved attempt at each question or test in a subject: key refKey(kind, ref).
// Lets practice show what she answered before, after a reload or on another day.
export function useLatestAttempts(subject: string): Record<string, Attempt> | null {
  const { user, access } = useAuth();
  const { attempts: list } = useLog(access !== 'none' ? user?.uid : undefined, false);
  return useMemo(() => {
    if (!list) return null;
    const out: Record<string, Attempt> = {};
    for (const a of list) if (a.subject === subject) out[refKey(a.kind, a.ref)] = a; // oldest first, so the last wins
    return out;
  }, [list, subject]);
}

export async function saveResult(uid: string, id: string, r: Result) {
  const { db } = await fb();
  const { doc, setDoc } = await fs();
  const clean: Result = { score: Math.max(0, Math.min(1, r.score)), detail: r.detail, at: r.at, by: r.by };
  await setDoc(doc(db, 'results', uid, 'log', id), clean);
  const m = results.get(uid);
  if (m) { results.set(uid, { ...m, [id]: clean }); bump(); }
}

// Saves one attempt. n counts her earlier attempts at the same question or test, so a redo never
// replaces the first try. With "Show answers" on, the caller passes the mark and it is saved alongside.
export async function recordAttempt(
  uid: string,
  a: { subject: string; chapter: string; kind: Kind; ref: string; data: unknown },
  result?: { score: number; detail?: Record<string, number> },
): Promise<Attempt> {
  const data = JSON.stringify(a.data);
  if (data.length > 100_000) throw new Error('This answer is too long to save. Shorten it and try again.');
  await attemptsOf(uid);
  const list = attempts.get(uid) ?? [];
  const n = list.filter((x) => x.subject === a.subject && x.kind === a.kind && x.ref === a.ref).length + 1;
  const tmp = 'local-' + Math.random().toString(36).slice(2);
  const row: Attempt = { id: tmp, subject: a.subject, chapter: a.chapter, kind: a.kind, ref: a.ref, n, redo: n > 1, at: Date.now(), data };
  attempts.set(uid, [...list, row]); // counted at once, so two quick saves can't both be attempt n
  // Show an auto mark at once too, so the chapter never flashes "waiting for marking" while it saves.
  const mark: Result | null = result ? { score: Math.max(0, Math.min(1, result.score)), detail: JSON.stringify(result.detail ?? {}), at: row.at, by: 'auto' } : null;
  const local = (from: string, to?: string) => {
    const m = results.get(uid);
    if (!m || !mark) return;
    const { [from]: _gone, ...rest } = m;
    results.set(uid, to ? { ...rest, [to]: mark } : rest);
  };
  if (mark) { const m = results.get(uid); if (m) results.set(uid, { ...m, [tmp]: mark }); }
  bump();
  const fields = { subject: row.subject, chapter: row.chapter, kind: row.kind, ref: row.ref, n: row.n, redo: row.redo, at: row.at, data: row.data };
  const { db } = await fb();
  const { collection, doc, setDoc, writeBatch } = await fs();
  const ref = doc(collection(db, 'attempts', uid, 'log'));
  let marked = false;
  try {
    if (mark) {
      // The answer and its auto mark are written together, so leaving the page mid-save
      // can't keep the answer and lose the mark (it would then show as waiting for marking).
      try {
        const b = writeBatch(db);
        b.set(ref, fields);
        b.set(doc(db, 'results', uid, 'log', ref.id), mark);
        await b.commit();
        marked = true;
      } catch (e) {
        // The mark may be refused (e.g. "Show answers" just turned off); still save the answer.
        console.warn('answer and mark not saved together', e);
        await setDoc(ref, fields);
      }
    } else await setDoc(ref, fields);
    row.id = ref.id;
    if (marked) local(tmp, ref.id); else local(tmp);
    attempts.set(uid, [...(attempts.get(uid) ?? [])]);
    bump();
  } catch (e) {
    attempts.set(uid, (attempts.get(uid) ?? []).filter((x) => x !== row));
    local(tmp);
    bump();
    throw e;
  }
  return row;
}

// ---- Progress (only when "Show progress" is on, or for the admin) ----
export type QStat = { first: number | null; latest: number | null; tries: number }; // null = waiting for marking
export type RunEntry = { id: string; subject: string; kind: 'test' | 'daily' | 'mock'; ref: string; chapter: string; n: number; at: number; redo: boolean; score: number | null; seconds: number };
// acts: the time of every saved answer or test (practice included), for the activity chart.
export type SubjectStats = { q: Record<string, QStat>; exam: Record<string, QStat>; runs: RunEntry[]; last: number; acts: number[] };
export type Progress = Record<string, SubjectStats>;

export function buildProgress(list: Attempt[], res: Record<string, Result>): Progress {
  const out: Progress = {};
  for (const a of list) {
    const s = (out[a.subject] ??= { q: {}, exam: {}, runs: [], last: 0, acts: [] });
    s.last = Math.max(s.last, a.at);
    s.acts.push(a.at);
    const score = res[a.id]?.score ?? null;
    if (a.kind === 'q' || a.kind === 'exam') {
      const st = ((a.kind === 'q' ? s.q : s.exam)[a.ref] ??= { first: null, latest: null, tries: 0 });
      if (++st.tries === 1) st.first = score;
      st.latest = score;
    } else if (a.kind !== 'paper') {
      let seconds = 0;
      try { seconds = Number(JSON.parse(a.data).seconds) || 0; } catch { /* keep 0 */ }
      s.runs.push({ id: a.id, subject: a.subject, kind: a.kind, ref: a.ref, chapter: a.chapter, n: a.n, at: a.at, redo: a.redo, score, seconds });
    }
  }
  return out;
}

export function useProgress(uid?: string): Progress | null {
  return useProgressState(uid).progress;
}
// Same, with the read error (if any), so a page can say what went wrong instead of loading forever.
export function useProgressState(uid?: string): { progress: Progress | null; error: string } {
  const { user, access, canSeeProgress } = useAuth();
  const allowed = uid ? access === 'admin' : canSeeProgress;
  const { attempts: a, results: r, error } = useLog(allowed ? uid ?? user?.uid : undefined, true);
  const progress = useMemo(() => (a && r ? buildProgress(a, r) : null), [a, r]);
  return { progress, error };
}

// A chapter's marks: the average FIRST-attempt score over all its practice questions.
// Unmarked first attempts count 0 here and are reported as waiting.
export function chapterStats(s: SubjectStats | undefined, c: ChapterSummary) {
  const ids = Object.keys(c.levels);
  const first: Record<string, number> = {};
  let sum = 0, tried = 0, waiting = 0;
  for (const id of ids) {
    const st = s?.q[id];
    if (!st) continue;
    tried++;
    if (st.first === null) waiting++;
    else { sum += st.first; first[id] = st.first; }
  }
  const score = ids.length ? sum / ids.length : 0;
  return { total: ids.length, tried, waiting, score, done: ids.length > 0 && score >= PASS, first };
}
export const doneCount = (s: SubjectStats | undefined, chapters: ChapterSummary[] | undefined) => (chapters ?? []).filter((c) => chapterStats(s, c).done).length;
