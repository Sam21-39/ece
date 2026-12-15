'use client';
// Wraps anything that needs a signed-in account with access. With a subject, also waits for that
// subject's outline (chapter summaries) from Firestore and hands it to the children.
import type { ChapterSummary } from '@/content/types';
import { useAuth } from '@/lib/auth';
import { useOutline } from '@/lib/data';
import { firebaseReady } from '@/lib/firebase';
import Icon from './Icon';

const PERKS: { icon: string; title: string; text: string }[] = [
  { icon: 'book', title: 'Lessons', text: 'Small steps with live graphs and diagrams.' },
  { icon: 'target', title: 'Practice', text: 'Beginner, medium and hard questions.' },
  { icon: 'cards', title: 'Revision', text: 'Flip cards for formulas and facts.' },
  { icon: 'timer', title: 'Tests', text: 'Daily, chapter and mock tests.' },
];

export function SignInPanel({ text }: { text?: string }) {
  const { signIn, error } = useAuth();
  if (!firebaseReady) return <p className="locked"><Icon name="lock" size={18} /> Sign-in is not set up on this copy of the site.</p>;
  return (
    <div className="intro-card start-card gate">
      <span className="start-icon"><Icon name="lock" size={26} /></span>
      <h2>Sign in to start learning</h2>
      <p className="muted">{text ?? 'Lessons, questions and tests open once you sign in.'}</p>
      <ul className="gate-perks">
        {PERKS.map((p) => <li key={p.title}><span className="how-icon"><Icon name={p.icon} size={18} /></span><span><b>{p.title}</b><span className="muted small">{p.text}</span></span></li>)}
      </ul>
      <button className="primary" onClick={signIn}><Icon name="user" size={16} /> Sign in with Google</button>
      {error && <p className="error small">{error}</p>}
    </div>
  );
}

export function Waiting() {
  const { user, signOut } = useAuth();
  return (
    <div className="intro-card start-card gate">
      <span className="start-icon"><Icon name="timer" size={26} /></span>
      <h2>Your account is waiting for access</h2>
      <p>The admin will let you in. Signed in as {user?.email}.</p>
      <button onClick={signOut}>Sign out</button>
    </div>
  );
}

type Props = { subject?: string; children: React.ReactNode | ((outline: ChapterSummary[]) => React.ReactNode) };
export default function Gate({ subject, children }: Props) {
  const { ready, user, access } = useAuth();
  const outline = useOutline(subject ?? '');
  const chapters = outline.chapters;
  if (!firebaseReady) return <SignInPanel />;
  if (!ready) return <div className="intro-card skeleton gate-skel" aria-hidden />;
  if (!user) return <SignInPanel />;
  if (access === 'none') return <Waiting />;
  if (subject) {
    if (outline.error) return <p className="error">Could not load this subject: {outline.error}</p>;
    if (outline.missing) return <NotUploaded />;
    if (!chapters) return <div className="intro-card skeleton gate-skel" aria-hidden />;
  }
  return <>{typeof children === 'function' ? children(chapters ?? []) : children}</>;
}

export function NotUploaded() {
  const { access } = useAuth();
  return (
    <p className="locked"><Icon name="file" size={18} />
      {access === 'admin' ? <span>Lessons aren&apos;t online yet. Upload the content pack on the <a href="/admin">Admin page</a>.</span> : "Lessons aren't uploaded yet. Check back soon."}
    </p>
  );
}
