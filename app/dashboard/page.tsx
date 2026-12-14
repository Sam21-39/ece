import type { Metadata } from 'next';
import { allSubjects, subjectId } from '@/content/catalog';
import { allSummaries } from '@/content/load';
import Dashboard from '@/components/Dashboard';

export const metadata: Metadata = { title: 'Dashboard' };

export default function Page() {
  const sums = allSummaries();
  const subjects = allSubjects.map((s) => ({ id: subjectId(s), sem: s.sem, name: s.name, icon: s.icon, base: `/sem-${s.sem}/${s.key}`, chapters: sums.find((x) => x.id === subjectId(s))?.chapters ?? [] }));
  return <Dashboard subjects={subjects} />;
}
