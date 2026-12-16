'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { firebaseReady } from '@/lib/firebase';
import Icon from './Icon';

type Nav = { n: number; subjects: { key: string; short: string; name: string }[] }[];

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);
  if (dark === null) return <button className="icon-btn" aria-label="Theme" />;
  return (
    <button className="icon-btn" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}
      onClick={() => { const t = dark ? 'light' : 'dark'; document.documentElement.dataset.theme = t; localStorage.setItem('ece-theme', t); setDark(!dark); }}>
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  );
}

// Sign-in problems used to hide in a tooltip; show them where people will see them.
function AuthError({ msg }: { msg: string }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <div className="toast error" role="alert">
      <Icon name="x" className="toast-icon" />
      <span>{msg}</span>
      <button className="icon-btn" onClick={() => setHidden(true)} aria-label="Dismiss"><Icon name="x" size={16} /></button>
    </div>
  );
}

function Account() {
  const { ready, user, access, superAdmin, signIn, signOut, error } = useAuth();
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const wrap = useRef<HTMLDivElement>(null);
  // Close on a tap outside the menu, on Escape and when the page changes.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const tap = (e: PointerEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', tap);
    window.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', tap); window.removeEventListener('keydown', key); };
  }, [open]);
  if (!firebaseReady) return null;
  if (!ready) return <span className="muted small">…</span>;
  if (!user) return (
    <>
      <button className="primary small" onClick={signIn} title="Sign in to save progress across devices">Sign in</button>
      {error && <AuthError msg={error} />}
    </>
  );
  return (
    <div className="menu-wrap" ref={wrap}>
      <button className="avatar" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Account">
        {user.photoURL ? <img src={user.photoURL} alt="" width={30} height={30} referrerPolicy="no-referrer" /> : (user.displayName ?? '?')[0]}
      </button>
      {open && (
        <div className="menu right" onClick={() => setOpen(false)}>
          <div className="menu-head"><b>{user.displayName}</b><span className="muted small">{access === 'admin' ? (superAdmin ? 'Super admin' : 'Admin (view only)') : access === 'student' ? 'Your work is saved online' : 'Waiting for access from the admin'}</span></div>
          <Link href="/dashboard"><Icon name="chart" size={18} /> My dashboard</Link>
          {access === 'admin' && <Link href="/admin"><Icon name="user" size={18} /> Admin</Link>}
          <button className="link" onClick={signOut}>Sign out</button>
        </div>
      )}
    </div>
  );
}

export default function TopBar({ semesters }: { semesters: Nav }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState<number | 'mobile' | null>(null);
  const [q, setQ] = useState('');
  useEffect(() => setOpen(null), [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(t.tagName)) { e.preventDefault(); (document.getElementById('site-search') as HTMLInputElement | null)?.focus(); }
      if (e.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  const live = semesters.filter((s) => s.subjects.length);

  return (
    <header className="topbar no-print">
      <div className="topbar-in">
        <Link href="/" className="brand"><span className="logo" aria-hidden><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-3" /></svg></span><span className="brand-name">ECE <b>Study</b></span></Link>
        <nav className={'mainnav' + (open === 'mobile' ? ' show' : '')} aria-label="Semesters">
          {live.map((s) => (
            <div key={s.n} className="menu-wrap" onMouseLeave={() => open === s.n && setOpen(null)}>
              <button className={'navlink' + (path.startsWith(`/sem-${s.n}`) ? ' active' : '')} aria-expanded={open === s.n}
                onClick={() => setOpen(open === s.n ? null : s.n)} onMouseEnter={() => setOpen(s.n)}>Semester {s.n} <Icon name="chevron-down" size={16} /></button>
              {open === s.n && (
                <div className="menu">
                  {s.subjects.map((x) => <Link key={x.key} href={`/sem-${s.n}/${x.key}`} className={path.startsWith(`/sem-${s.n}/${x.key}`) ? 'active' : ''}>{x.name}</Link>)}
                </div>
              )}
            </div>
          ))}
          <Link href="/#semesters" className="navlink">All semesters</Link>
          <Link href="/dashboard" className={'navlink' + (path === '/dashboard' ? ' active' : '')}>Dashboard</Link>
        </nav>
        <form className="search-box" role="search" onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(q)}`); }}>
          <Icon name="search" size={16} className="search-icon" />
          <input id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search" />
          <kbd className="search-kbd" aria-hidden>/</kbd>
        </form>
        <ThemeToggle />
        <Account />
        <button className="icon-btn burger" aria-label="Menu" onClick={() => setOpen(open === 'mobile' ? null : 'mobile')}>{open === 'mobile' ? <Icon name="x" /> : <Icon name="menu" />}</button>
      </div>
    </header>
  );
}
