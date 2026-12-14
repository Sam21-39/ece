import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allSubjects, findSubject, subjectId } from '@/content/catalog';
import { PaperView } from '@/components/Papers';

type P = { params: Promise<{ sem: string; subject: string; paper: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => allSubjects.flatMap((s) => s.papers.map((paper) => ({ sem: `sem-${s.sem}`, subject: s.key, paper })));
export const metadata: Metadata = { title: 'Paper' };

export default async function Page({ params }: P) {
  const { sem, subject, paper } = await params;
  const s = findSubject(sem, subject);
  if (!s || !s.papers.includes(paper)) notFound();
  return <PaperView subject={subjectId(s)} name={s.name} code={s.code} base={`/sem-${s.sem}/${s.key}`} paper={paper} />;
}
