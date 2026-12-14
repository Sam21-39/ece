// Shared helpers for subject-level pages (server only).
import { allSubjects, findSubject, subjectId } from './catalog';
import { chaptersOf } from './load';

export type SubjectParams = { params: Promise<{ sem: string; subject: string }> };
export const subjectParams = () => allSubjects.map((s) => ({ sem: `sem-${s.sem}`, subject: s.key }));
export async function subjectBank(params: SubjectParams['params']) {
  const { sem, subject } = await params;
  const s = findSubject(sem, subject);
  if (!s) return null;
  return {
    meta: s,
    id: subjectId(s),
    base: `/sem-${s.sem}/${s.key}`,
    // Questions only: no lesson text on test pages.
    chapters: chaptersOf(s).map((c) => ({ id: c.id, title: c.title, questions: c.questions })),
  };
}
export type Bank = NonNullable<Awaited<ReturnType<typeof subjectBank>>>;
