'use client';
import Link from 'next/link';
import { answeredCount, dailyStreak, today, useAll } from '@/lib/store';
import Icon, { Ring } from './Icon';

type Sub = { id: string; name: string; icon: string; href: string; chapters: { id: string; title: string }[] };

// "Carry on where you left off": the most recently touched subject and its first unfinished chapter.
export default function ContinueCard({ subjects }: { subjects: Sub[] }) {
  const all = useAll();
  if (!all) return <aside className="continue skeleton" aria-hidden />;
  const started = subjects.filter((s) => all[s.id]?.updated).sort((a, b) => (all[b.id].updated ?? 0) - (all[a.id].updated ?? 0));
  if (!started.length) {
    const first = subjects[0];
    return (
      <aside className={'continue s-' + first?.href.split('/').pop()}>
        <p className="eyebrow"><Icon name="sparkle" size={14} /> Start here</p>
        <span className="continue-head">
          {first && <span className="subject-icon" aria-hidden><Icon name={first.icon} size={22} /></span>}
          <b>{first?.name}</b>
        </span>
        <p className="muted">Open the first chapter and press Space (or tap Next) to move through it one step at a time.</p>
        {first && <Link className="button primary" href={`${first.href}/${first.chapters[0]?.id}`}><Icon name="play" size={16} /> Start {first.chapters[0]?.title}</Link>}
      </aside>
    );
  }
  const s = started[0], p = all[s.id];
  const next = s.chapters.find((c) => !p.chapters[c.id]?.done) ?? s.chapters[s.chapters.length - 1];
  const done = s.chapters.filter((c) => p.chapters[c.id]?.done).length;
  const daily = p.daily[today()];
  return (
    <aside className={'continue s-' + s.href.split('/').pop()}>
      <p className="eyebrow"><Icon name="play" size={12} /> Carry on</p>
      <span className="continue-head">
        <Ring value={done / Math.max(1, s.chapters.length)} size={52} stroke={5} tone="accent"><Icon name={s.icon} size={20} /></Ring>
        <span><b>{s.name}</b><span className="muted small">{done} of {s.chapters.length} chapters done</span></span>
      </span>
      <p className="continue-next"><span className="muted small">Next up</span>{next.title}</p>
      <div className="row-btns">
        <Link className="button primary" href={`${s.href}/${next.id}`}>Continue <Icon name="arrow-right" size={16} /></Link>
        <Link className={'button' + (daily?.finished ? ' done' : '')} href={`${s.href}/daily`}><Icon name={daily?.finished ? 'check' : 'sun'} size={16} />{daily?.finished ? 'Daily test done' : 'Daily test'}</Link>
      </div>
      {started.length > 1 && <p className="small muted">Also started: {started.slice(1).map((x) => <Link key={x.id} href={x.href}>{x.name}</Link>).reduce<React.ReactNode[]>((a, el, i) => (i ? [...a, ', ', el] : [el]), [])}</p>}
    </aside>
  );
}

// Three numbers that show the work adds up. Only once there is some progress.
export function ProgressStrip({ subjects }: { subjects: Sub[] }) {
  const all = useAll();
  if (!all) return null;
  const ps = subjects.map((s) => all[s.id]);
  const answered = ps.reduce((a, p) => a + answeredCount(p), 0);
  if (!answered && !ps.some((p) => p?.updated)) return null;
  const chapters = subjects.reduce((a, s) => a + s.chapters.length, 0);
  const done = subjects.reduce((a, s) => a + s.chapters.filter((c) => all[s.id]?.chapters[c.id]?.done).length, 0);
  const streak = dailyStreak(ps);
  return (
    <ul className="progress-strip" aria-label="Your progress">
      <li><span className="ps-icon ok"><Icon name="layers" /></span><b>{done}<small>/{chapters}</small></b><span>chapters done</span></li>
      <li><span className="ps-icon"><Icon name="target" /></span><b>{answered}</b><span>questions answered</span></li>
      <li><span className={'ps-icon warm' + (streak ? ' lit' : '')}><Icon name="flame" /></span><b>{streak}<small> {streak === 1 ? 'day' : 'days'}</small></b><span>daily test streak</span></li>
      <li className="ps-link"><Link href="/dashboard"><Icon name="chart" size={18} /> See charts <Icon name="arrow-right" size={16} /></Link></li>
    </ul>
  );
}
