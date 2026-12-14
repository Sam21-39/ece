import type { Metadata } from 'next';
import { allSubjects, subjectId } from '@/content/catalog';
import { allSummaries } from '@/content/load';
import Admin from '@/components/Admin';

export const metadata: Metadata = { title: 'Admin', robots: { index: false } };
export default function Page() {
  const sums = allSummaries();
  const subjects = allSubjects.map((s) => ({ id: subjectId(s), name: s.name, papers: s.papers, chapters: (sums.find((x) => x.id === subjectId(s))?.chapters ?? []).map((c) => ({ id: c.id, title: c.title, total: Object.keys(c.levels).length })) }));
  return <Admin subjects={subjects} />;
}
