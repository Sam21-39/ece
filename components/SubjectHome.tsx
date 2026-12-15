'use client';
import Link from 'next/link';
import { LEVELS, type ChapterSummary, type Level } from '@/content/types';
import Gate from './Gate';
import Icon, { Ring } from './Icon';
import { useAuth } from '@/lib/auth';
import { chapterKey, chapterStats, refKey, useAttempts, useProgress } from '@/lib/data';
import { avg, PASS, today, useLocal } from '@/lib/store';

type S = { id: string; sem: number; name: string; code: string; blurb: string; icon: string; base: string; papers: number };

// Share of a chapter's questions at one level answered fully correct (results = first-try scores).
export function levelStats(levels: Record<string, Level>, results: Record<string, number>) {
  return LEVELS.map(({ key, label }) => {
    const ids = Object.keys(levels).filter((q) => levels[q] === key);
    const tried = ids.filter((q) => results[q] !== undefined);
    return { key, label, total: ids.length, tried: tried.length, score: avg(tried.map((q) => results[q])) };
  });
}

// Three small bars, one per level: how much of it has been tried.
export function LevelBars({ stats }: { stats: ReturnType<typeof levelStats> }) {
  return (
    <span className="lvl-bars" aria-label="Practice by level">
      {stats.map((s) => (
        <span key={s.key} className={'lvl-col ' + s.key} title={`${s.label}: ${s.tried} of ${s.total} marked, ${Math.round(s.score * 100)}% right`}>
          <span className="lvl-bar-label">{s.label}<span>{s.tried}/{s.total}</span></span>
          <span className="lvl-bar"><span style={{ width: `${(s.tried / Math.max(1, s.total)) * 100}%` }} /></span>
        </span>
      ))}
    </span>
  );
}

function Hero({ subject, cta, children }: { subject: S; cta?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="subject-hero">
      <span className="subject-icon big" aria-hidden><Icon name={subject.icon} size={34} stroke={1.8} /></span>
      <div className="subject-hero-text">
        <p className="eyebrow">Semester {subject.sem} · {subject.code}</p>
        <h1>{subject.name}</h1>
        <p className="lead">{subject.blurb}</p>
        {cta}
      </div>
      {children}
    </header>
  );
}

export default function SubjectHome({ subject, chapters }: { subject: S; chapters: { id: string; title: string }[] }) {
  const { access } = useAuth();
  if (access === 'none') return (
    <main className={'page s-' + subject.base.split('/').pop()}>
      <Hero subject={subject} />
      <h2 className="section-title"><Icon name="layers" size={20} /> Chapters</h2>
      <ol className="chapter-names">{chapters.map((c, i) => <li key={c.id}><span className="num">{i + 1}</span>{c.title}</li>)}</ol>
      <Gate>{null}</Gate>
    </main>
  );
  return (
    <main className={'page s-' + subject.base.split('/').pop()}>
      <Gate subject={subject.id}>{(outline) => <Full subject={subject} chapters={outline} />}</Gate>
    </main>
  );
}

function Full({ subject, chapters }: { subject: S; chapters: ChapterSummary[] }) {
  const { canSeeProgress } = useAuth();
  const progress = useProgress();
  const local = useLocal();
  const st = progress?.[subject.id];
  const per = chapters.map((c) => (progress ? chapterStats(st, c) : null));
  const done = per.filter((x) => x?.done).length;
  const lastHere = local?.last?.subject === subject.id ? local.last.chapter : undefined;
  const next = progress ? chapters.find((_, i) => !per[i]!.done) : chapters.find((c) => c.id === lastHere) ?? chapters[0];
  const started = (id: string) => (progress ? (per[chapters.findIndex((c) => c.id === id)]?.tried ?? 0) > 0 : !!local?.pos[chapterKey(subject.id, id)]);
  const daily = st?.runs.filter((r) => r.ref === `daily:${today()}`).at(-1);
  // Same rule as the daily test page: it opens once half of some chapter's practice questions are answered.
  const counts = useAttempts(subject.id);
  const dailyOpen = !!counts && chapters.some((c) => { const ids = Object.keys(c.levels); return ids.filter((q) => counts[refKey('q', q)]).length * 2 >= ids.length; });
  const lastMock = st?.runs.filter((r) => r.kind === 'mock').at(-1);
  const pct = (x: number | null | undefined) => (x == null ? 'waiting for marking' : `${Math.round(x * 100)}%`);
  return (
    <>
      <Hero subject={subject} cta={<>
        {next && <Link className="button primary" href={`${subject.base}/${next.id}`}><Icon name={started(next.id) ? 'arrow-right' : 'play'} size={16} />{started(next.id) ? 'Continue' : 'Start'}: {next.title}</Link>}
        {!canSeeProgress && <p className="muted small hero-note"><Icon name="lock" size={13} /> Your progress is saved. The admin can show it to you.</p>}
      </>}>
        {progress && (
          <Ring value={done / Math.max(1, chapters.length)} size={92} stroke={8} tone={done === chapters.length ? 'ok' : 'accent'} label={`${done} of ${chapters.length} chapters done`}>
            <span className="ring-big"><b>{done}</b><small>of {chapters.length}</small></span>
          </Ring>
        )}
      </Hero>

      <section className="tool-row">
        <Link href={`${subject.base}/daily`} className="tool-card t-daily">
          <span className="tool-icon"><Icon name="sun" size={22} /></span>
          <b>Daily test</b>
          <span className="muted">12 questions from chapters you have practised, new every day.</span>
          <span className={'meta' + (daily?.score != null ? ' ok-text' : '')}>{!counts ? ' ' : daily ? <><Icon name="check" size={14} /> Done today: {pct(daily.score)}</> : dailyOpen ? 'Ready for today' : <><Icon name="lock" size={14} /> Opens after more practice</>}</span>
        </Link>
        <Link href={`${subject.base}/mock`} className="tool-card t-mock">
          <span className="tool-icon"><Icon name="timer" size={22} /></span>
          <b>Mock test</b>
          <span className="muted">15 questions from the whole subject in 30 minutes.</span>
          <span className="meta">{lastMock ? `Last: ${pct(lastMock.score)}` : ' '}</span>
        </Link>
        {subject.papers > 0 && (
          <Link href={`${subject.base}/papers`} className="tool-card t-papers">
            <span className="tool-icon"><Icon name="file" size={22} /></span>
            <b>70-mark papers</b>
            <span className="muted">{subject.papers} full papers in the MAKAUT pattern, to write on paper.</span>
            <span className="meta"><Icon name="lock" size={14} /> Opened by your teacher</span>
          </Link>
        )}
      </section>

      <h2 className="section-title"><Icon name="layers" size={20} /> Chapters</h2>
      <ol className="chapter-grid">
        {chapters.map((c, i) => {
          const cs = per[i];
          const total = Object.keys(c.levels).length;
          return (
            <li key={c.id}>
              <Link href={`${subject.base}/${c.id}`} className={'chapter-card' + (cs?.done ? ' done' : '')}>
                <span className="ch-num">
                  {cs ? (
                    <Ring value={cs.done ? 1 : cs.score / PASS} size={40} stroke={3.5} tone={cs.done ? 'ok' : 'accent'} label={cs.done ? 'Done' : `${Math.round(cs.score * 100)}% of marks`}>
                      {cs.done ? <Icon name="check" size={18} stroke={3} /> : <b>{i + 1}</b>}
                    </Ring>
                  ) : <span className="num">{i + 1}</span>}
                </span>
                <b className="card-title">{c.title}</b>
                <span className="muted card-blurb">{c.blurb}</span>
                <span className="ch-meta">
                  <span title="Lessons"><Icon name="book" size={14} />{c.lessons}</span>
                  <span title="Practice questions"><Icon name="target" size={14} />{total}</span>
                  {c.cards > 0 && <span title="Revision cards"><Icon name="cards" size={14} />{c.cards}</span>}
                  {c.exam > 0 && <span title="Exam questions"><Icon name="pen" size={14} />{c.exam}</span>}
                </span>
                {cs && <LevelBars stats={levelStats(c.levels, cs.first)} />}
                <span className="meta">{!cs ? ' ' : cs.done ? 'Done' : cs.tried ? `${Math.round(cs.score * 100)}% of marks so far · done at ${PASS * 100}%${cs.waiting ? ` · ${cs.waiting} waiting for marking` : ''}` : 'Not started'}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
