import type { Metadata } from 'next';
import { allSubjects, subjectId } from '@/content/catalog';
import { chapterList } from '@/content/load';
import Dashboard from '@/components/Dashboard';

export const metadata: Metadata = { title: 'Dashboard' };

export default function Page() {
  const subjects = allSubjects.map((s) => ({ id: subjectId(s), sem: s.sem, name: s.name, icon: s.icon, base: `/sem-${s.sem}/${s.key}`, chapters: chapterList(s) }));
  return <Dashboard subjects={subjects} />;
}
