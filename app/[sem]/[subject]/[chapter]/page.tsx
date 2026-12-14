import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { allSubjects, findSubject, subjectId } from '@/content/catalog';
import { chapterList } from '@/content/load';
import ChapterView from '@/components/ChapterView';

type P = { params: Promise<{ sem: string; subject: string; chapter: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  allSubjects.flatMap((s) => chapterList(s).map((c) => ({ sem: `sem-${s.sem}`, subject: s.key, chapter: c.id })));

// Ids and titles only: the chapter itself is loaded from Firestore after sign-in.
async function load(params: P['params']) {
  const { sem, subject, chapter } = await params;
  const s = findSubject(sem, subject);
  const list = s ? chapterList(s) : [];
  const i = list.findIndex((c) => c.id === chapter);
  return s && i >= 0 ? { s, ch: list[i], prev: list[i - 1], next: list[i + 1], n: i + 1 } : null;
}
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const x = await load(params);
  return { title: x ? `${x.ch.title} · ${x.s.short}` : 'Chapter' };
}

export default async function ChapterPage({ params }: P) {
  const x = await load(params);
  if (!x) notFound();
  return (
    <ChapterView
      subject={subjectId(x.s)} base={`/sem-${x.s.sem}/${x.s.key}`} subjectName={x.s.name} n={x.n} chapterId={x.ch.id} title={x.ch.title}
      prev={x.prev} next={x.next}
    />
  );
}
