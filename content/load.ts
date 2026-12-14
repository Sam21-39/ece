// Server-side only: imported by page.tsx files (server components), so chapter content is baked into
// each page at build time and never shipped as one big bundle.
import type { Chapter, Level } from './types';
import { allSubjects, subjectId, type SubjectMeta } from './catalog';
import maths from './sem-1/maths';
import chemistry from './sem-1/chemistry';
import electrical from './sem-1/electrical';
import english from './sem-1/english';
import iks from './sem-1/iks';

const content: Record<string, Chapter[]> = {
  'sem-1/maths': maths,
  'sem-1/chemistry': chemistry,
  'sem-1/electrical': electrical,
  'sem-1/english': english,
  'sem-1/iks': iks,
};

export const chaptersOf = (s: SubjectMeta): Chapter[] => content[subjectId(s)] ?? [];

// Small per-chapter summary for dashboards and menus: no lesson text.
export type ChapterSummary = { id: string; title: string; blurb: string; lessons: number; levels: Record<string, Level>; cards: number; exam: number };
export const summarize = (c: Chapter): ChapterSummary => ({
  id: c.id,
  title: c.title,
  blurb: c.blurb,
  lessons: c.lessons.length,
  levels: Object.fromEntries(c.questions.map((q) => [q.id, q.level])),
  cards: c.revision?.length ?? 0,
  exam: c.examSet?.length ?? 0,
});
export type SubjectSummary = { id: string; chapters: ChapterSummary[] };
export const allSummaries = (): SubjectSummary[] => allSubjects.map((s) => ({ id: subjectId(s), chapters: chaptersOf(s).map(summarize) }));
