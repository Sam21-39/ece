'use client';
import Link from 'next/link';
import type { ChapterSummary } from '@/content/types';
import { useAuth } from '@/lib/auth';
import { doneCount, useOutlines, useProgress, type Progress } from '@/lib/data';
import { firebaseReady } from '@/lib/firebase';
import { dailyStreak, dayOf, today, useLocal } from '@/lib/store';
import Icon, { Ring } from './Icon';

type Sub = { id: string; name: string; icon: string; href: string; chapters: { id: string; title: string }[] };

// Signed out: what signing in gives. Signed in: "carry on where you left off". With her progress shown,
// the most recently practised subject and its first unfinished chapter; otherwise the last chapter opened.
export default function ContinueCard({ subjects }: { subjects: Sub[] }) {
  const { ready, user, access, signIn, signOut, error, canSeeProgress } = useAuth();
  const local = useLocal();
  const progress = useProgress();
  const outlines = useOutlines(progress ? subjects.map((s) => s.id) : []);
  const first = subjects[0];
  if (!ready || !local) return <aside className="continue skeleton" aria-hidden />;
  if (!user) return (
    <aside className={'continue s-' + first?.href.split('/').pop()}>
      <p className="eyebrow"><Icon name="lock" size={14} /> Sign in to start</p>
      <span className="continue-head"><span className="subject-icon" aria-hidden><Icon name="user" size={22} /></span><b>Lessons open after you sign in</b></span>
      <p className="muted">Step-by-step lessons, practice at three levels, flip cards and timed tests for every chapter listed below.</p>
      {firebaseReady && <button className="primary" onClick={signIn}><Icon name="user" size={16} /> Sign in with Google</button>}
      {error && <p className="error small">{error}</p>}
    </aside>
  );
  if (access === 'none') return (
    <aside className="continue">
      <p className="eyebrow"><Icon name="timer" size={14} /> Almost there</p>
      <b>Your account is waiting for access.</b>
      <p className="muted">The admin will let you in. Signed in as {user.email}.</p>
      <button onClick={signOut}>Sign out</button>
    </aside>
  );

  // Most recent subject: by her attempts when progress is shown, else the last chapter opened here.
  const recent = progress ? subjects.filter((s) => progress[s.id]).sort((a, b) => progress[b.id].last - progress[a.id].last) : subjects.filter((s) => s.id === local.last?.subject);
  if (!recent.length) {
    return (
      <aside className={'continue s-' + first?.href.split('/').pop()}>
        <p className="eyebrow"><Icon name="sparkle" size={14} /> Start here</p>
        <span className="continue-head">
          {first && <span className="subject-icon" aria-hidden><Icon name={first.icon} size={22} /></span>}
          <b>{first?.name}</b>
        </span>
        <p className="muted">Open the first chapter and press Space (or tap Next) to move through it one step at a time.</p>
        {first && <Link className="button primary" href={`${first.href}/${first.chapters[0]?.id}`}><Icon name="play" size={16} /> Start {first.chapters[0]?.title}</Link>}
        {!canSeeProgress && <p className="small muted"><Icon name="lock" size={13} /> Your progress is saved. The admin can show it to you.</p>}
      </aside>
    );
  }
  const s = recent[0];
  const sum = outlines?.[s.id];
  const done = progress && sum ? doneCount(progress[s.id], sum) : null;
  const lastHere = local.last?.subject === s.id ? local.last.chapter : undefined;
  const next = (progress && sum ? s.chapters.find((c) => !doneCount(progress[s.id], sum.filter((x) => x.id === c.id))) : s.chapters.find((c) => c.id === lastHere)) ?? s.chapters[0];
  const daily = progress?.[s.id]?.runs.some((r) => r.ref === `daily:${today()}`);
  return (
    <aside className={'continue s-' + s.href.split('/').pop()}>
      <p className="eyebrow"><Icon name="play" size={12} /> Carry on</p>
      <span className="continue-head">
        {done !== null ? <Ring value={done / Math.max(1, s.chapters.length)} size={52} stroke={5} tone="accent"><Icon name={s.icon} size={20} /></Ring> : <span className="subject-icon" aria-hidden><Icon name={s.icon} size={22} /></span>}
        <span><b>{s.name}</b>{done !== null && <span className="muted small">{done} of {s.chapters.length} chapters done</span>}</span>
      </span>
      <p className="continue-next"><span className="muted small">{progress ? 'Next up' : 'Last opened'}</span>{next.title}</p>
      <div className="row-btns">
        <Link className="button primary" href={`${s.href}/${next.id}`}>Continue <Icon name="arrow-right" size={16} /></Link>
        <Link className={'button' + (daily ? ' done' : '')} href={`${s.href}/daily`}><Icon name={daily ? 'check' : 'sun'} size={16} />{daily ? 'Daily test done' : 'Daily test'}</Link>
      </div>
      {!canSeeProgress && <p className="small muted"><Icon name="lock" size={13} /> Your progress is saved. The admin can show it to you.</p>}
      {recent.length > 1 && <p className="small muted">Also started: {recent.slice(1).map((x) => <Link key={x.id} href={x.href}>{x.name}</Link>).reduce<React.ReactNode[]>((a, el, i) => (i ? [...a, ', ', el] : [el]), [])}</p>}
    </aside>
  );
}

// Three numbers that show the work adds up. Only when her progress is shown, and once there is some.
export function ProgressStrip({ subjects }: { subjects: Sub[] }) {
  const progress = useProgress();
  const outlines = useOutlines(progress ? subjects.map((s) => s.id) : []);
  if (!progress || !outlines) return null;
  const t = totals(progress, subjects.map((s) => s.id), outlines);
  if (!t.answered) return null;
  const chapters = subjects.reduce((a, s) => a + s.chapters.length, 0);
  return (
    <ul className="progress-strip" aria-label="Your progress">
      <li><span className="ps-icon ok"><Icon name="layers" /></span><b>{t.done}<small>/{chapters}</small></b><span>chapters done</span></li>
      <li><span className="ps-icon"><Icon name="target" /></span><b>{t.answered}</b><span>questions answered</span></li>
      <li><span className={'ps-icon warm' + (t.streak ? ' lit' : '')}><Icon name="flame" /></span><b>{t.streak}<small> {t.streak === 1 ? 'day' : 'days'}</small></b><span>days in a row</span></li>
      <li className="ps-link"><Link href="/dashboard"><Icon name="chart" size={18} /> See charts <Icon name="arrow-right" size={16} /></Link></li>
    </ul>
  );
}

export function totals(progress: Progress, ids: string[], outlines: Record<string, ChapterSummary[]>) {
  // Days in a row with anything saved: practice, revision answers, exam sets or tests.
  const days = new Set(ids.flatMap((id) => (progress[id]?.acts ?? []).map(dayOf)));
  return {
    done: ids.reduce((a, id) => a + doneCount(progress[id], outlines[id]), 0),
    answered: ids.reduce((a, id) => a + Object.keys(progress[id]?.q ?? {}).length, 0),
    streak: dailyStreak(days),
  };
}
