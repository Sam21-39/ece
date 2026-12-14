import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { subjectBank, subjectParams, type SubjectParams } from '@/content/params';
import DailyTest from '@/components/DailyTest';

export const dynamicParams = false;
export const generateStaticParams = subjectParams;
export const metadata: Metadata = { title: 'Daily test' };

export default async function Page({ params }: SubjectParams) {
  const b = await subjectBank(params);
  if (!b) notFound();
  return <DailyTest subject={b.id} name={b.meta.name} base={b.base} chapters={b.chapters} />;
}
