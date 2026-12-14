// Built once at build time: chapter titles only. Signed-in students also search lessons and revision
// cards, loaded from Firestore in the browser (components/Search.tsx).
import { allSubjects } from '@/content/catalog';
import { chapterList } from '@/content/load';

export const dynamic = 'force-static';

export function GET() {
  return Response.json(allSubjects.flatMap((s) => chapterList(s).map((c) => ({ t: c.title, w: `Sem ${s.sem} · ${s.short}`, h: `/sem-${s.sem}/${s.key}/${c.id}` }))));
}
