'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSubject } from '@/lib/store';

type Props = { id: string; base: string; name: string; sem: number; chapters: { id: string; title: string }[] };

export default function SubjectNav({ id, base, name, sem, chapters }: Props) {
  const path = usePathname().replace(/\/$/, '');
  const p = useSubject(id);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const link = (href: string, label: React.ReactNode, extra = '') => (
    <Link href={href} className={(path === href ? 'active ' : '') + extra} aria-current={path === href ? 'page' : undefined}>{label}</Link>
  );
  return (
    <>
      <button className="side-toggle no-print" onClick={() => setOpen(!open)} aria-expanded={open}>☰ {name} · chapters</button>
      <aside className={'side no-print' + (open ? ' open' : '')} aria-label={`${name} chapters`}>
        <div className="side-head">
          <span className="muted small">Semester {sem}</span>
          {link(base, <b>{name}</b>, 'side-title')}
        </div>
        <nav>
          <p className="side-label">Chapters</p>
          <ol className="side-list">
            {chapters.map((c, i) => {
              const done = p?.chapters[c.id]?.done;
              const href = `${base}/${c.id}`;
              return (
                <li key={c.id}>
                  {link(href, <><span className={'num' + (done ? ' done' : '')}>{done ? '✓' : i + 1}</span><span>{c.title}</span></>)}
                </li>
              );
            })}
          </ol>
          <p className="side-label">Tests</p>
          <ul className="side-list tools">
            <li>{link(`${base}/daily`, <><span className="num">☀</span><span>Daily test</span></>)}</li>
            <li>{link(`${base}/mock`, <><span className="num">⏱</span><span>Mock test</span></>)}</li>
            <li>{link(`${base}/papers`, <><span className="num">📄</span><span>70-mark papers</span></>)}</li>
          </ul>
        </nav>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
    </>
  );
}
