'use client';
// Harmless UI state kept in this browser only: where she was in each chapter, revision-card marks,
// the last chapter opened and an unfinished test (so a refresh mid-test doesn't lose answers).
// Scores and history are not kept here: attempts and results live in Firestore (lib/data.ts).
import { useEffect, useState } from 'react';
import type { Resp } from './grade';

// One timed or untimed run of questions (daily test, chapter test, mock test).
// r = her answers; ph = ids of optional working photos per question; results = scores, only when "Show answers" is on (graded here as she goes).
export type RunState = { ids: string[]; index: number; r: Record<string, Resp>; results: Record<string, number>; seconds: number; finished: boolean; limit?: number; n?: number; sent?: boolean; paused?: boolean; ph?: Record<string, string[]> };
type Local = {
  pos: Record<string, { lesson: number; step: number }>; // chapter key -> place in Learn
  reached?: Record<string, number[]>; // chapter key -> furthest step reached in each lesson
  cards: Record<string, Record<number, 1 | 0>>; // chapter key -> card index -> 1 known, 0 again
  runs: Record<string, RunState>; // 'sem-1/maths|test:integrals' | '...|daily:2026-12-14' | '...|mock'
  last?: { subject: string; chapter: string };
  resets?: Record<string, number>; // uid -> the admin reset already applied in this browser
};

const KEY = 'ece-local-v2';
const listeners = new Set<() => void>();
let cache: Local | null = null;
export function loadLocal(): Local {
  if (typeof window === 'undefined') return { pos: {}, cards: {}, runs: {} };
  if (cache) return cache;
  try {
    localStorage.removeItem('ece-progress-v1'); // scores from before sign-in was required
    cache = { pos: {}, cards: {}, runs: {}, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch { cache = { pos: {}, cards: {}, runs: {} }; }
  return cache!;
}
export function updateLocal(fn: (l: Local) => void) {
  const l = structuredClone(loadLocal());
  fn(l);
  cache = l;
  try { localStorage.setItem(KEY, JSON.stringify(l)); } catch { /* storage full or blocked: keep in memory */ }
  listeners.forEach((f) => f());
}

// Clears what this browser keeps about her work: lesson places, revision ticks, test runs, last chapter.
export function clearLocal() {
  updateLocal((l) => { l.pos = {}; l.reached = {}; l.cards = {}; l.runs = {}; delete l.last; });
}
// The admin reset her progress at time `at` (roles/{uid}.reset). Clear this browser's copy once per reset.
// Returns true when it cleared something.
export function applyReset(uid: string, at: number | undefined): boolean {
  if (!at || typeof window === 'undefined') return false;
  if ((loadLocal().resets?.[uid] ?? 0) >= at) return false;
  updateLocal((l) => { l.pos = {}; l.reached = {}; l.cards = {}; l.runs = {}; delete l.last; l.resets = { ...l.resets, [uid]: at }; });
  return true;
}

// null until mounted, so static HTML and the first client render match.
export function useLocal(): Local | null {
  const [v, setV] = useState<Local | null>(null);
  useEffect(() => {
    const on = () => setV(loadLocal());
    on();
    listeners.add(on);
    const storage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; on(); } };
    window.addEventListener('storage', storage);
    return () => { listeners.delete(on); window.removeEventListener('storage', storage); };
  }, []);
  return v;
}

export const PASS = 0.7;
export const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
export const today = () => new Date().toLocaleDateString('en-CA'); // yyyy-mm-dd, local time
export const dayOf = (ms: number) => new Date(ms).toLocaleDateString('en-CA');
// Days in a row in the set, counting back from today, or from yesterday while today is still to come.
export function dailyStreak(days: Set<string>) {
  const d = new Date();
  if (!days.has(d.toLocaleDateString('en-CA'))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(d.toLocaleDateString('en-CA'))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

// Seeded RNG so the same seed gives the same test.
export function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 2 ** 32;
}
export function pick<T>(items: T[], n: number, r: () => number): T[] {
  return items.map((x) => [r(), x] as const).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
}
