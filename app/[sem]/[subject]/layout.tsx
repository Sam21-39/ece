import 'katex/dist/katex.min.css';
import { notFound } from 'next/navigation';
import { allSubjects, findSubject, subjectId } from '@/content/catalog';
import { chaptersOf } from '@/content/load';
import SubjectNav from '@/components/SubjectNav';

type P = { params: Promise<{ sem: string; subject: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => allSubjects.map((s) => ({ sem: `sem-${s.sem}`, subject: s.key }));

// Every page of a subject: chapter list on the left (a drawer on phones), page on the right.
export default async function SubjectLayout({ children, params }: P & { children: React.ReactNode }) {
  const { sem, subject } = await params;
  const s = findSubject(sem, subject);
  if (!s) notFound();
  const chapters = chaptersOf(s).map((c) => ({ id: c.id, title: c.title }));
  return (
    <div className="subject-shell">
      <SubjectNav id={subjectId(s)} base={`/sem-${s.sem}/${s.key}`} name={s.name} sem={s.sem} chapters={chapters} />
      <div className="subject-main">{children}</div>
    </div>
  );
}
