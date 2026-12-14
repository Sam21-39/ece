// Server-side only (page.tsx generateStaticParams and scripts/pack.ts). Chapter content never goes into
// the built site: pages get ids and titles only; the rest is uploaded to Firestore (see scripts/pack.ts).
import type { Chapter } from './types';
import { subjectId, type SubjectMeta } from './catalog';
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
// Ids and titles only: safe to pass to the browser.
export const chapterList = (s: SubjectMeta) => chaptersOf(s).map((c) => ({ id: c.id, title: c.title }));
