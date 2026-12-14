// Built once at build time: a small list of chapters, lessons and revision cards for the search page.
import { allSubjects } from '@/content/catalog';
import { chaptersOf } from '@/content/load';

export const dynamic = 'force-static';
const plain = (s: string) => s.replace(/\$\$?[^$]*\$\$?/g, ' ').replace(/\\[a-z]+/gi, ' ').replace(/[{}_^*#]/g, ' ').replace(/\s+/g, ' ').trim();

export function GET() {
  const items = allSubjects.flatMap((s) => chaptersOf(s).flatMap((c) => {
    const href = `/sem-${s.sem}/${s.key}/${c.id}`;
    const where = `Sem ${s.sem} · ${s.short}`;
    return [
      { t: c.title, w: where, h: href, x: plain(c.blurb) },
      ...c.lessons.map((l) => ({ t: l.title, w: `${where} · ${c.title}`, h: href, x: plain(l.steps.slice(0, 2).map((st) => st.text).join(' ')).slice(0, 160) })),
      ...(c.revision ?? []).map((r) => ({ t: plain(r.front).slice(0, 90), w: `${where} · ${c.title} · card`, h: `${href}#revise`, x: plain(r.back).slice(0, 120) })),
    ];
  }));
  return Response.json(items);
}
