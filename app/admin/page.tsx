import type { Metadata } from 'next';
import { allSubjects, subjectId } from '@/content/catalog';
import { chapterList } from '@/content/load';
import Admin from '@/components/Admin';

export const metadata: Metadata = { title: 'Admin', robots: { index: false } };
export default function Page() {
  const subjects = allSubjects.map((s) => ({ id: subjectId(s), sem: s.sem, name: s.name, icon: s.icon, base: `/sem-${s.sem}/${s.key}`, papers: s.papers, chapters: chapterList(s) }));
  return <Admin subjects={subjects} />;
}
