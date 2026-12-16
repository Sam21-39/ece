// Splits a chapter into what a student may read (body) and the answers (keys), and back.
// Pure: used by scripts/pack.ts at upload time and by the browser to rebuild a chapter.
import type { Chapter, ChapterBody, ChapterKeys, ChapterSummary, KeyFields } from './types';

type Obj = Record<string, unknown>;
const KEYS = { mcq: ['answer', 'solution'], short: ['answer', 'accept', 'tol', 'upToConstant', 'solution'], long: ['solution'], part: ['answer', 'accept', 'tol', 'upToConstant'], written: ['model', 'points'], exam: ['model', 'points'], check: ['answer', 'why'] };
function cut(o: Obj, fields: string[]): [Obj, Obj] {
  const keep: Obj = {}, gone: Obj = {};
  for (const [k, v] of Object.entries(o)) (fields.includes(k) ? gone : keep)[k] = v;
  return [keep, gone];
}

export function split(ch: Chapter): { body: ChapterBody; keys: ChapterKeys } {
  const keys: ChapterKeys = {};
  const questions = ch.questions.map((q) => {
    const [b, k] = cut(q as unknown as Obj, KEYS[q.type]);
    if (q.type === 'long') {
      const parts = q.parts.map((p) => {
        const w = 'model' in p;
        const [pb, pk] = cut(p as unknown as Obj, w ? KEYS.written : KEYS.part);
        return { body: w ? { ...pb, written: true } : pb, key: pk };
      });
      b.parts = parts.map((p) => p.body);
      k.parts = parts.map((p) => p.key);
    }
    keys[q.id] = k as KeyFields;
    return b;
  });
  const examSet = ch.examSet?.map((e) => {
    const [b, k] = cut(e as unknown as Obj, KEYS.exam);
    keys[e.id] = k as KeyFields;
    return b;
  });
  // Quick checks inside book lessons: the right choice and its reason go to the keys.
  const lessons = ch.lessons.map((l) => !l.sections ? l : {
    ...l,
    sections: l.sections.map((s) => ({ ...s, blocks: s.blocks.map((b) => {
      if (b.kind !== 'check') return b;
      const [bb, k] = cut(b as unknown as Obj, KEYS.check);
      keys[b.id] = k as KeyFields;
      return bb;
    }) })),
  });
  const body = { ...ch, lessons, questions } as Obj;
  if (examSet) body.examSet = examSet;
  return { body: body as unknown as ChapterBody, keys };
}

export function merge(body: ChapterBody, keys: ChapterKeys): Chapter {
  const questions = body.questions.map((q) => {
    const k = keys[q.id] ?? {};
    const { parts: kp, ...rest } = k;
    const out: Obj = { ...q, ...rest };
    if (q.type === 'long') out.parts = q.parts.map((p, i) => { const { written: _w, ...pb } = p as Obj; return { ...pb, ...(kp?.[i] ?? {}) }; });
    return out;
  });
  const lessons = body.lessons.map((l) => !l.sections ? l : {
    ...l,
    sections: l.sections.map((s) => ({ ...s, blocks: s.blocks.map((b) => (b.kind === 'check' ? { ...b, ...(keys[b.id] ?? {}) } : b)) })),
  });
  const out: Obj = { ...body, lessons, questions };
  if (body.examSet) out.examSet = body.examSet.map((e) => ({ ...e, ...(keys[e.id] ?? {}) }));
  return out as unknown as Chapter;
}

export const summarize = (c: Chapter): ChapterSummary => ({
  id: c.id,
  title: c.title,
  blurb: c.blurb,
  lessons: c.lessons.length,
  levels: Object.fromEntries(c.questions.map((q) => [q.id, q.level])),
  types: Object.fromEntries(c.questions.map((q) => [q.id, q.type])),
  cards: c.revision?.length ?? 0,
  exam: c.examSet?.length ?? 0,
});

// What marking needs and nothing more: the right option or the accepted answers, without worked
// solutions, model answers or points. Stored as checks/{chapter} for "Right or wrong" (practice shows
// only whether her answer is right). Exam-set entries hold only model answers, so they are left out.
const CHECK = ['answer', 'accept', 'tol', 'upToConstant'];
export function checksOf(keys: ChapterKeys): ChapterKeys {
  const out: ChapterKeys = {};
  for (const [id, k] of Object.entries(keys)) {
    const top = Object.fromEntries(Object.entries(k).filter(([f]) => CHECK.includes(f)));
    const parts = Array.isArray(k.parts) ? k.parts.map((p) => Object.fromEntries(Object.entries(p).filter(([f]) => CHECK.includes(f)))) : undefined;
    if (!Object.keys(top).length && !parts) continue;
    out[id] = parts ? { ...top, parts } : top;
  }
  return out;
}
