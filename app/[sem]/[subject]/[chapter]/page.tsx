import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allSubjects, findSubject, subjectId } from '@/content/catalog';
import { chaptersOf } from '@/content/load';
import ChapterView from '@/components/ChapterView';

type P = { params: Promise<{ sem: string; subject: string; chapter: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  allSubjects.flatMap((s) => chaptersOf(s).map((c) => ({ sem: `sem-${s.sem}`, subject: s.key, chapter: c.id })));

async function load(params: P['params']) {
  const { sem, subject, chapter } = await params;
  const s = findSubject(sem, subject);
  const list = s ? chaptersOf(s) : [];
  const i = list.findIndex((c) => c.id === chapter);
  return s && i >= 0 ? { s, ch: list[i], prev: list[i - 1], next: list[i + 1], n: i + 1 } : null;
}
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const x = await load(params);
  return { title: x ? `${x.ch.title} · ${x.s.short}` : 'Chapter', description: x?.ch.blurb };
}

export default async function ChapterPage({ params }: P) {
  const x = await load(params);
  if (!x) notFound();
  const base = `/sem-${x.s.sem}/${x.s.key}`;
  return (
    <ChapterView
      subject={subjectId(x.s)} base={base} subjectName={x.s.name} n={x.n} chapter={x.ch}
      prev={x.prev && { id: x.prev.id, title: x.prev.title }} next={x.next && { id: x.next.id, title: x.next.title }}
    />
  );
}
