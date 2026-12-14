'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { allSubjects, subjectId } from '@/content/catalog';
import { chapterStats, useOutline, useProgress } from '@/lib/data';
import Icon, { Ring } from './Icon';

type Props = { id: string; base: string; name: string; sem: number; chapters: { id: string; title: string }[] };

export default function SubjectNav({ id, base, name, sem, chapters }: Props) {
  const path = usePathname().replace(/\/$/, '');
  // Rings only when her progress is shown (or for the admin).
  const progress = useProgress();
  const outline = useOutline(progress ? id : '').chapters;
  const p = progress && outline ? Object.fromEntries(outline.map((c) => [c.id, chapterStats(progress[id], c)])) : null;
  const meta = allSubjects.find((s) => subjectId(s) === id);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  // The phone bottom bar's "Chapters" tab toggles this drawer.
  useEffect(() => {
    const t = () => setOpen((o) => !o);
    window.addEventListener('ece-side', t);
    return () => window.removeEventListener('ece-side', t);
  }, []);
  const link = (href: string, label: React.ReactNode, extra = '') => (
    <Link href={href} className={(path === href ? 'active ' : '') + extra} aria-current={path === href ? 'page' : undefined}>{label}</Link>
  );
  const done = p ? chapters.filter((c) => p[c.id]?.done).length : 0;
  return (
    <>
      <button className="side-toggle no-print" onClick={() => setOpen(!open)} aria-expanded={open}>
        <Icon name="list" size={18} /><span className="side-toggle-name">{name}</span>
        <span className="side-toggle-meta">{p ? `${done}/${chapters.length} done` : ''}<Icon name="chevron-right" size={16} /></span>
      </button>
      <aside className={'side no-print' + (meta ? ' s-' + meta.key : '') + (open ? ' open' : '')} aria-label={`${name} chapters`}>
        <div className="side-head">
          {meta && <span className="subject-icon" aria-hidden><Icon name={meta.icon} size={20} /></span>}
          <div className="side-head-text">
            <span className="muted small">Semester {sem}</span>
            {link(base, <b>{name}</b>, 'side-title')}
          </div>
          <button className="icon-btn side-close" onClick={() => setOpen(false)} aria-label="Close chapters"><Icon name="x" /></button>
        </div>
        {p && (
          <div className="side-progress">
            <Ring value={done / Math.max(1, chapters.length)} size={34} stroke={4} tone="ok" />
            <span><b>{done} of {chapters.length}</b> chapters done</span>
          </div>
        )}
        <nav>
          <p className="side-label">Chapters</p>
          <ol className="side-list">
            {chapters.map((c, i) => {
              const cp = p?.[c.id];
              return (
                <li key={c.id}>
                  {link(`${base}/${c.id}`, <>
                    {p ? (
                      <Ring value={cp?.done ? 1 : 0} size={24} stroke={2.5} tone="ok">
                        <span className={'ring-num' + (cp?.tried && !cp.done ? ' started' : '')}>{cp?.done ? <Icon name="check" size={13} stroke={3} /> : i + 1}</span>
                      </Ring>
                    ) : <span className="num">{i + 1}</span>}
                    <span>{c.title}</span>
                  </>)}
                </li>
              );
            })}
          </ol>
          <p className="side-label">Tests</p>
          <ul className="side-list tools">
            <li>{link(`${base}/daily`, <><span className="num"><Icon name="sun" size={16} /></span><span>Daily test</span></>)}</li>
            <li>{link(`${base}/mock`, <><span className="num"><Icon name="timer" size={16} /></span><span>Mock test</span></>)}</li>
            {(meta?.papers.length ?? 0) > 0 && <li>{link(`${base}/papers`, <><span className="num"><Icon name="file" size={16} /></span><span>70-mark papers</span></>)}</li>}
          </ul>
        </nav>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
    </>
  );
}
