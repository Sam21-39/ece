'use client';
// Progress for every subject, kept in this browser and (when signed in) copied to Firestore by lib/auth.tsx.
import { useEffect, useState } from 'react';

export type ChapterProgress = {
  lesson: number;
  step: number;
  results: Record<string, number>; // question id -> score 0..1 (practice, any level)
  done: boolean;
  cards?: Record<number, 1 | 0>; // revision card index -> 1 known, 0 again
  exam?: Record<string, number>; // exam-style question id -> self-marked score 0..1
};
// One timed or untimed run of questions (daily test, chapter test, mock test).
export type RunState = { ids: string[]; index: number; results: Record<string, number>; seconds: number; finished: boolean; limit?: number };
export type RunRecord = { at: string; score: number; seconds: number; n: number };
export type SubjectProgress = {
  chapters: Record<string, ChapterProgress>;
  daily: Record<string, RunState>; // key = yyyy-mm-dd
  runs: Record<string, RunState>; // 'test:<chapter>' | 'mock'
  history: Record<string, RunRecord[]>; // same keys as runs
  updated: number; // ms, for merging with the cloud copy
};
export type AllProgress = Record<string, SubjectProgress>; // key = 'sem-1/maths'

const KEY = 'ece-progress-v1';
export const emptySubject = (): SubjectProgress => ({ chapters: {}, daily: {}, runs: {}, history: {}, updated: 0 });
const listeners = new Set<() => void>();
const saveHooks = new Set<(subject: string, p: SubjectProgress) => void>();

let cache: AllProgress | null = null;
export function loadAll(): AllProgress {
  if (typeof window === 'undefined') return {};
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { cache = {}; }
  return cache!;
}
export function loadSubject(subject: string): SubjectProgress {
  return { ...emptySubject(), ...loadAll()[subject] };
}
function persist(all: AllProgress) {
  cache = all;
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* storage full or blocked: keep in memory */ }
  listeners.forEach((l) => l());
}
// Replace one subject (used by imports and cloud merges). fromCloud = don't echo back to the cloud.
export function putSubject(subject: string, p: SubjectProgress, fromCloud = false) {
  persist({ ...loadAll(), [subject]: p });
  if (!fromCloud) saveHooks.forEach((h) => h(subject, p));
}
export function update(subject: string, fn: (p: SubjectProgress) => void) {
  const p = structuredClone(loadSubject(subject));
  fn(p);
  p.updated = Date.now();
  putSubject(subject, p);
}
export const onSave = (h: (subject: string, p: SubjectProgress) => void) => { saveHooks.add(h); return () => { saveHooks.delete(h); }; };

export function chapterOf(p: SubjectProgress, id: string): ChapterProgress {
  return (p.chapters[id] ??= { lesson: 0, step: 0, results: {}, done: false });
}

// null until mounted, so static HTML and the first client render match.
function useStore<T>(read: () => T): T | null {
  const [v, setV] = useState<T | null>(null);
  useEffect(() => {
    const on = () => setV(read());
    on();
    listeners.add(on);
    const storage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; on(); } };
    window.addEventListener('storage', storage);
    return () => { listeners.delete(on); window.removeEventListener('storage', storage); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return v;
}
export const useSubject = (subject: string) => useStore(() => loadSubject(subject));
export const useAll = () => useStore(() => loadAll());

export const PASS = 0.7;
export function chapterScore(cp: ChapterProgress | undefined, total: number) {
  if (!cp || !total) return 0;
  return Object.values(cp.results).reduce((a, b) => a + b, 0) / total;
}
export const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
export const runScore = (r: RunState) => avg(r.ids.map((id) => r.results[id] ?? 0));
export const today = () => new Date().toLocaleDateString('en-CA'); // yyyy-mm-dd, local time
// Days in a row with a finished daily test in any of these subjects, counting back from today,
// or from yesterday while today's test is still to do (so the streak doesn't read 0 every morning).
export function dailyStreak(ps: (SubjectProgress | undefined)[]) {
  const done = (d: Date) => ps.some((p) => p?.daily[d.toLocaleDateString('en-CA')]?.finished);
  const d = new Date();
  if (!done(d)) d.setDate(d.getDate() - 1);
  let n = 0;
  while (done(d)) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
// Practice questions answered at least once, across a subject's chapters.
export const answeredCount = (p?: SubjectProgress) => Object.values(p?.chapters ?? {}).reduce((a, c) => a + Object.keys(c.results).length, 0);
export const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

// Progress codes: one subject, base64 JSON. Also reads codes from the old one-subject sites.
export const exportCode = (p: SubjectProgress) => btoa(unescape(encodeURIComponent(JSON.stringify({ v: 2, ...p }))));
export function importCode(code: string): SubjectProgress {
  const p = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
  if (!p || typeof p.chapters !== 'object') throw new Error('not a progress code');
  return { ...emptySubject(), chapters: p.chapters, daily: p.daily ?? {}, runs: p.runs ?? {}, history: p.history ?? {}, updated: Date.now() };
}

// Seeded RNG so the same seed gives the same test.
export function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 2 ** 32;
}
export function pick<T>(items: T[], n: number, r: () => number): T[] {
  return items.map((x) => [r(), x] as const).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
}
