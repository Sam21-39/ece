import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findSubject, subjectId } from '@/content/catalog';
import { subjectParams, type SubjectParams } from '@/content/params';
import PaperList from '@/components/Papers';

export const dynamicParams = false;
export const generateStaticParams = subjectParams;
export const metadata: Metadata = { title: '70-mark papers' };

export default async function Page({ params }: SubjectParams) {
  const { sem, subject } = await params;
  const s = findSubject(sem, subject);
  if (!s) notFound();
  return <PaperList subject={subjectId(s)} name={s.name} base={`/sem-${s.sem}/${s.key}`} papers={s.papers} />;
}
