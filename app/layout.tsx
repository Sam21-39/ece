import './globals.css';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import TopBar from '@/components/TopBar';
import BottomNav from '@/components/BottomNav';
import { AuthProvider } from '@/lib/auth';
import { allSubjects, semesters } from '@/content/catalog';

export const metadata: Metadata = {
  title: { default: 'ECE Study', template: '%s · ECE Study' },
  description: 'B.Tech ECE (MAKAUT) study site: lessons in small steps, practice at three levels, revision cards, tests and exam papers for every semester.',
};
export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f5f6fa' }, { media: '(prefers-color-scheme: dark)', color: '#0a0f1d' }],
};

// Sets the colour theme before the first paint, so dark mode never flashes white.
const themeScript = `try{var t=localStorage.getItem('ece-theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const nav = semesters.map((s) => ({ n: s.n, subjects: s.subjects.map((x) => ({ key: x.key, short: x.short, name: x.name })) }));
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <AuthProvider>
          <a className="skip" href="#main">Skip to content</a>
          <TopBar semesters={nav} />
          <div id="main">{children}</div>
          <footer className="site-footer no-print">
            <span>ECE Study · B.Tech Electronics and Communication Engineering, MAKAUT</span>
            <span className="site-version" title="Site version">v{process.env.NEXT_PUBLIC_VERSION}{process.env.NEXT_PUBLIC_BUILD ? ` · ${process.env.NEXT_PUBLIC_BUILD}` : ''}</span>
            <nav><Link href="/">Home</Link><Link href="/dashboard">Dashboard</Link><Link href="/search">Search</Link></nav>
          </footer>
          <BottomNav subjects={allSubjects.map((x) => ({ href: `/sem-${x.sem}/${x.key}`, short: x.short, icon: x.icon }))} />
        </AuthProvider>
      </body>
    </html>
  );
}
