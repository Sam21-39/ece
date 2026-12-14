import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allSubjects, findSubject, subjectId } from '@/content/catalog';
import { chapterList } from '@/content/load';
import SubjectHome from '@/components/SubjectHome';

type P = { params: Promise<{ sem: string; subject: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => allSubjects.map((s) => ({ sem: `sem-${s.sem}`, subject: s.key }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { sem, subject } = await params;
  const s = findSubject(sem, subject);
  return { title: s ? `${s.name} (Semester ${s.sem})` : 'Subject' };
}

// Chapter ids and titles only: blurbs, counts and lessons come from Firestore after sign-in.
export default async function SubjectPage({ params }: P) {
  const { sem, subject } = await params;
  const s = findSubject(sem, subject);
  if (!s) notFound();
  return <SubjectHome subject={{ id: subjectId(s), sem: s.sem, name: s.name, code: s.code, blurb: s.blurb, icon: s.icon, base: `/sem-${s.sem}/${s.key}`, papers: s.papers.length }} chapters={chapterList(s)} />;
}
