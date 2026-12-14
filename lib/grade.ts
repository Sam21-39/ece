// Marks a response against a full question (with answers). Used in her browser when "Show answers" is on,
// and on the Admin page to grade attempts saved while answers were hidden.
import { checkAnswer } from './check';
import { isWrittenPart, type AnswerPart, type Question } from '../content/types';

// mcq: choice index. short: typed answer. long: one string per part (typed answer or written text).
export type Resp = number | string | string[];

// One mark per part: 1 right, 0 wrong, null = written part (self-marked or marked by the admin).
export function partMarks(q: Question, r: Resp | undefined): (number | null)[] {
  if (q.type === 'mcq') return [r === q.answer ? 1 : 0];
  if (q.type === 'short') return [typeof r === 'string' && checkAnswer(r, q) ? 1 : 0];
  const v = Array.isArray(r) ? r : [];
  return q.parts.map((p, i) => (isWrittenPart(p) ? null : typeof v[i] === 'string' && checkAnswer(v[i], p as AnswerPart) ? 1 : 0));
}
// Score 0..1 counting written parts as 0, and whether a person still has to mark it.
export function autoGrade(q: Question, r: Resp | undefined) {
  const m = partMarks(q, r);
  return { score: m.reduce<number>((a, b) => a + (b ?? 0), 0) / m.length, manual: m.some((x) => x === null) };
}
