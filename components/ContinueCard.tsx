'use client';
import Link from 'next/link';
import { today, useAll } from '@/lib/store';

type Sub = { id: string; name: string; href: string; chapters: { id: string; title: string }[] };

// "Carry on where you left off": the most recently touched subject and its first unfinished chapter.
export default function ContinueCard({ subjects }: { subjects: Sub[] }) {
  const all = useAll();
  if (!all) return <aside className="continue skeleton" aria-hidden />;
  const started = subjects.filter((s) => all[s.id]?.updated).sort((a, b) => (all[b.id].updated ?? 0) - (all[a.id].updated ?? 0));
  if (!started.length) {
    const first = subjects[0];
    return (
      <aside className="continue">
        <p className="eyebrow">Start here</p>
        <b>{first?.name}</b>
        <p className="muted">Open the first chapter and press Space to move through it one step at a time.</p>
        {first && <Link className="button primary" href={`${first.href}/${first.chapters[0]?.id}`}>Start {first.chapters[0]?.title}</Link>}
      </aside>
    );
  }
  const s = started[0], p = all[s.id];
  const next = s.chapters.find((c) => !p.chapters[c.id]?.done) ?? s.chapters[s.chapters.length - 1];
  const daily = p.daily[today()];
  return (
    <aside className="continue">
      <p className="eyebrow">Carry on</p>
      <b>{s.name}</b>
      <p className="muted">Next: {next.title}</p>
      <div className="row-btns">
        <Link className="button primary" href={`${s.href}/${next.id}`}>Continue</Link>
        <Link className="button" href={`${s.href}/daily`}>{daily?.finished ? 'Daily test done ✓' : 'Daily test'}</Link>
      </div>
      {started.length > 1 && <p className="small muted">Also started: {started.slice(1).map((x) => <Link key={x.id} href={x.href}>{x.name}</Link>).reduce<React.ReactNode[]>((a, el, i) => (i ? [...a, ', ', el] : [el]), [])}</p>}
    </aside>
  );
}
