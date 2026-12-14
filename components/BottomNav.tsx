'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';

type Sub = { href: string; short: string; icon: string };

// Phones only (CSS hides it on wider screens): thumb-reach links to the places used most.
// Inside a subject the second tab opens the chapter drawer; elsewhere it goes to the last subject opened.
export default function BottomNav({ subjects }: { subjects: Sub[] }) {
  const path = usePathname().replace(/\/$/, '') || '/';
  const here = subjects.find((s) => path === s.href || path.startsWith(s.href + '/'));
  const [last, setLast] = useState<string | null>(null);
  useEffect(() => {
    if (here) localStorage.setItem('ece-last-subject', here.href);
    setLast(localStorage.getItem('ece-last-subject'));
  }, [here]);
  const sub = here ?? subjects.find((s) => s.href === last) ?? subjects[0];
  if (!sub) return null;
  const item = (href: string, label: string, icon: string, active: boolean) => (
    <Link href={href} className={'bn-item' + (active ? ' active' : '')} aria-current={active ? 'page' : undefined}>
      <Icon name={icon} size={22} /><span>{label}</span>
    </Link>
  );
  return (
    <nav className="bottom-nav no-print" aria-label="Quick links">
      {item('/', 'Home', 'home', path === '/')}
      {here ? (
        <button className="bn-item" onClick={() => window.dispatchEvent(new Event('ece-side'))}>
          <Icon name="list" size={22} /><span>Chapters</span>
        </button>
      ) : item(sub.href, sub.short, sub.icon, false)}
      {item(`${sub.href}/daily`, 'Daily', 'sun', path === `${sub.href}/daily`)}
      {item('/dashboard', 'Dashboard', 'chart', path === '/dashboard')}
    </nav>
  );
}
