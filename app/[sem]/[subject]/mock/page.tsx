import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { subjectBank, subjectParams, type SubjectParams } from '@/content/params';
import MockTest from '@/components/MockTest';

export const dynamicParams = false;
export const generateStaticParams = subjectParams;
export const metadata: Metadata = { title: 'Mock test' };

export default async function Page({ params }: SubjectParams) {
  const b = await subjectBank(params);
  if (!b) notFound();
  return <MockTest subject={b.id} name={b.meta.name} chapters={b.chapters} />;
}
