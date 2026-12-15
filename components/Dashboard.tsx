'use client';
import Link from 'next/link';
import type { ChapterSummary } from '@/content/types';
import { levelStats, LevelBars } from './SubjectHome';
import Gate from './Gate';
import Icon, { Ring } from './Icon';
import ContinueCard, { totals } from './ContinueCard';
import { useAuth } from '@/lib/auth';
import { chapterStats, doneCount, useLog, useOutlines, useProgressState, type RunEntry, type SubjectStats } from '@/lib/data';
import { avg, dayOf, fmtTime, PASS, today } from '@/lib/store';

type Sub = { id: string; sem: number; name: string; icon: string; base: string; chapters: { id: string; title: string }[] };
type Kind = 'daily' | 'test' | 'mock';
type Entry = RunEntry & { name: string };
type Graded = Entry & { score: number };
const KINDS: { key: Kind; label: string }[] = [{ key: 'daily', label: 'Daily test' }, { key: 'test', label: 'Chapter test' }, { key: 'mock', label: 'Mock test' }];
const dayKey = (d: Date) => d.toLocaleDateString('en-CA');

export default function Dashboard({ subjects }: { subjects: Sub[] }) {
  const { canSeeProgress } = useAuth();
  return (
    <main className="page wide dashboard">
      <h1 className="page-title"><span className="title-icon"><Icon name="chart" size={24} /></span>Your dashboard</h1>
      <Gate>
        {canSeeProgress ? <DashboardBody subjects={subjects} /> : <HiddenBody subjects={subjects} />}
      </Gate>
    </main>
  );
}

// Progress hidden: no scores, but where she left off and today's daily tests, so the page is still useful.
function HiddenBody({ subjects }: { subjects: Sub[] }) {
  const { user } = useAuth();
  const { attempts } = useLog(user?.uid, false);
  const date = today();
  const done = new Set((attempts ?? []).filter((a) => a.kind === 'daily' && a.ref === `daily:${date}`).map((a) => a.subject));
  const sems = [...new Set(subjects.map((s) => s.sem))];
  return (
    <div className="hidden-dash">
      <ContinueCard subjects={subjects.map((s) => ({ id: s.id, name: s.name, icon: s.icon, href: s.base, chapters: s.chapters }))} />
      <section className="dash-block">
        <h2><Icon name="sun" size={18} /> Today&apos;s daily tests</h2>
        <p className="muted small">A few questions from chapters you have practised. Each subject has a new one every day.</p>
        {sems.map((sem) => (
          <ul key={sem} className="daily-list">
            {subjects.filter((s) => s.sem === sem).map((s) => (
              <li key={s.id}>
                <Link className={'daily-link' + (done.has(s.id) ? ' done' : '')} href={`${s.base}/daily`}>
                  <span className="subject-icon" aria-hidden><Icon name={s.icon} size={18} /></span>
                  <span className="daily-name">{s.name}</span>
                  {attempts === null ? <span className="muted small">…</span> : done.has(s.id) ? <span className="badge ok"><Icon name="check" size={13} stroke={3} /> Done today</span> : <span className="daily-go">Start <Icon name="arrow-right" size={15} /></span>}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </section>
      <p className="muted small"><Icon name="lock" size={13} /> Scores and charts are saved but hidden. The admin can turn them on.</p>
    </div>
  );
}

// Charts and subject blocks. uid = a student's, for the admin page; omitted = the signed-in user.
export function DashboardBody({ subjects, uid }: { subjects: Sub[]; uid?: string }) {
  const { progress, error } = useProgressState(uid);
  const outlines = useOutlines(subjects.map((s) => s.id));
  if (error) return <p className="error" role="alert">Couldn&apos;t load {uid ? 'this student\'s' : 'your'} progress: {error}</p>;
  if (!progress || !outlines) return (
    <>
      <div className="dash-tiles">{[0, 1, 2, 3].map((i) => <div key={i} className="tile skeleton" aria-hidden />)}</div>
      <div className="chart-grid">{[0, 1].map((i) => <div key={i} className="chart-card skeleton" aria-hidden />)}</div>
    </>
  );
  const ids = subjects.map((s) => s.id);
  const t = totals(progress, ids, outlines);
  const entries: Entry[] = subjects.flatMap((s) => (progress[s.id]?.runs ?? []).map((r) => ({ ...r, name: s.name }))).sort((a, b) => a.at - b.at);
  const graded = entries.filter((e): e is Graded => e.score !== null);
  const total = subjects.reduce((a, s) => a + s.chapters.length, 0);
  const first = Object.assign({}, ...ids.flatMap((id) => (outlines[id] ?? []).map((c) => chapterStats(progress[id], c).first))) as Record<string, number>;
  const levels = Object.assign({}, ...ids.flatMap((id) => (outlines[id] ?? []).map((c) => c.levels)));
  const waiting = entries.length - graded.length + ids.reduce((a, id) => a + Object.values(progress[id]?.q ?? {}).filter((q) => q.latest === null).length + Object.values(progress[id]?.exam ?? {}).filter((q) => q.latest === null).length, 0);
  return (
    <>
      {waiting > 0 && <p className="muted small"><Icon name="timer" size={14} /> {waiting} answer{waiting > 1 ? 's' : ''} waiting for marking. Scores below count only marked answers.</p>}
      <div className="dash-tiles">
        <div className="tile"><span className="ps-icon ok"><Icon name="layers" /></span><b>{t.done}<small>/{total}</small></b><span>chapters done</span></div>
        <div className="tile"><span className="ps-icon"><Icon name="target" /></span><b>{t.answered}</b><span>questions answered</span></div>
        <div className="tile"><span className={'ps-icon warm' + (t.streak ? ' lit' : '')}><Icon name="flame" /></span><b>{t.streak}<small> {t.streak === 1 ? 'day' : 'days'}</small></b><span>days in a row studying</span></div>
        <div className="tile"><span className="ps-icon gold"><Icon name="trophy" /></span><b>{entries.length}</b><span>tests finished{graded.length ? `, ${graded.filter((e) => e.score >= PASS).length} passed` : ''}</span></div>
      </div>
      {!Object.keys(progress).length ? (
        <div className="empty dash-empty">
          <EmptyArt />
          <b>Nothing to chart yet</b>
          {uid ? <span>Nothing is saved for this student yet. Scores, streak and activity show up here once she answers something.</span> : <span>Open a chapter from the <Link href="/#semesters">semester list</Link>. Scores, streak and activity show up here as you go.</span>}
        </div>
      ) : (
        <div className="chart-grid">
          <section className="chart-card">
            <h2><Icon name="calendar" size={18} /> Activity <span className="muted small">last 12 weeks</span></h2>
            <Heatmap times={ids.flatMap((id) => progress[id]?.acts ?? [])} />
          </section>
          <section className="chart-card">
            <h2><Icon name="trend" size={18} /> Scores over time</h2>
            {graded.length ? <ScoreLine entries={graded} /> : <ChartEmpty text={entries.length ? 'Tests are waiting for marking.' : 'Finish a daily, chapter or mock test to start this chart.'} />}
          </section>
          <section className="chart-card">
            <h2><Icon name="target" size={18} /> Accuracy by level <span className="muted small">practice, first tries, {ids.length > 1 ? `all ${ids.length} subjects` : 'this subject'}</span></h2>
            <LevelChart stats={levelStats(levels, first)} />
          </section>
        </div>
      )}
      <h2 className="section-title"><Icon name="book" size={20} /> Subjects</h2>
      {subjects.map((s) => <SubjectBlock key={s.id} s={s} st={progress[s.id]} chapters={outlines[s.id] ?? []} />)}
    </>
  );
}

function ChartEmpty({ text }: { text: string }) {
  return <p className="chart-empty"><Icon name="sparkle" size={18} />{text}</p>;
}

function EmptyArt() {
  return (
    <svg className="empty-art" viewBox="0 0 120 70" aria-hidden>
      <path d="M10 60H110" className="ea-axis" />
      {[18, 32, 26, 44, 38, 52].map((h, i) => <rect key={i} x={16 + i * 16} y={60 - h} width="10" height={h} rx="3" className="ea-bar" style={{ animationDelay: `${i * 70}ms` }} />)}
      <path d="M21 40L37 28 53 34 69 18 85 24 101 10" className="ea-line" />
    </svg>
  );
}

// GitHub-style grid: 12 columns of weeks (Monday at the top), darker = more tests that day.
// Every saved answer or test per day, practice included.
function Heatmap({ times }: { times: number[] }) {
  const count: Record<string, number> = {};
  times.forEach((t) => { const k = dayOf(t); count[k] = (count[k] ?? 0) + 1; });
  const now = new Date();
  const todayKey = dayKey(now);
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7) - 11 * 7);
  const C = 14, G = 3, L = 22, T = 14;
  const cells: React.ReactNode[] = [];
  const months: React.ReactNode[] = [];
  let active = 0, lastMonth = -1;
  for (let w = 0; w < 12; w++) {
    for (let d = 0; d < 7; d++) {
      const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d);
      const k = dayKey(day);
      if (d === 0 && day.getMonth() !== lastMonth) {
        lastMonth = day.getMonth();
        const crowded = w === 0 && new Date(day.getFullYear(), day.getMonth(), day.getDate() + 7).getMonth() !== lastMonth;
        if (w < 11 && !crowded) months.push(<text key={'m' + w} x={L + w * (C + G)} y={10} className="hm-label">{day.toLocaleDateString('en', { month: 'short' })}</text>);
      }
      if (k > todayKey) continue;
      const n = count[k] ?? 0;
      if (n) active++;
      cells.push(
        <rect key={k} x={L + w * (C + G)} y={T + d * (C + G)} width={C} height={C} rx={3} className={'hm h' + Math.min(4, n) + (k === todayKey ? ' today' : '')}>
          <title>{`${day.toLocaleDateString('en', { day: 'numeric', month: 'short' })}: ${n ? `${n} answer${n > 1 ? 's' : ''} or test${n > 1 ? 's' : ''}` : 'nothing saved'}`}</title>
        </rect>,
      );
    }
  }
  const W = L + 12 * (C + G), H = T + 7 * (C + G);
  return (
    <div className="heatmap">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Active on ${active} ${active === 1 ? 'day' : 'days'} in the last 12 weeks`}>
        {months}
        {['Mon', 'Wed', 'Fri'].map((t, i) => <text key={t} x={0} y={T + (i * 2) * (C + G) + 11} className="hm-label">{t}</text>)}
        {cells}
      </svg>
      <div className="hm-legend muted small"><span>{active ? `Active on ${active} day${active > 1 ? 's' : ''}` : 'Nothing saved in these weeks yet'}</span><span className="hm-scale">Less {[0, 1, 2, 3, 4].map((i) => <i key={i} className={'hm h' + i} />)} More</span></div>
    </div>
  );
}

// Every finished test in date order, last 30, coloured by kind. The dashed line is the pass mark.
function ScoreLine({ entries }: { entries: Graded[] }) {
  const pts = entries.slice(-30);
  const W = 320, H = 170, l = 34, r = 10, t = 12, b = 26;
  const x = (i: number) => l + (pts.length > 1 ? (i / (pts.length - 1)) * (W - l - r) : (W - l - r) / 2);
  const y = (v: number) => t + (1 - v) * (H - t - b);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.score).toFixed(1)}`).join('');
  const area = pts.length > 1 ? `${line}L${x(pts.length - 1).toFixed(1)} ${y(0)}L${x(0).toFixed(1)} ${y(0)}Z` : '';
  const fmt = (ms: number) => new Date(ms).toLocaleDateString('en', { day: 'numeric', month: 'short' });
  const recent = avg(pts.slice(-5).map((p) => p.score));
  return (
    <div className="line-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${pts.length} test scores; the last five average ${Math.round(recent * 100)}%`}>
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={l} x2={W - r} y1={y(v)} y2={y(v)} className="grid-line" />
            <text x={l - 6} y={y(v) + 4} className="axis-label" textAnchor="end">{v * 100}%</text>
          </g>
        ))}
        <line x1={l} x2={W - r} y1={y(PASS)} y2={y(PASS)} className="pass-line" />
        <text x={W - r} y={y(PASS) - 4} className="axis-label" textAnchor="end">pass {PASS * 100}%</text>
        {area && <path d={area} className="line-area" />}
        <path d={line} className="line-path" />
        {pts.map((p, i) => (
          <circle key={i} cx={x(i)} cy={y(p.score)} r={4} className={'line-dot k-' + p.kind + (p.redo ? ' redo' : '')}>
            <title>{`${KINDS.find((k) => k.key === p.kind)!.label}${p.redo ? ` (redo, attempt ${p.n})` : ''}, ${p.name}, ${fmt(p.at)}: ${Math.round(p.score * 100)}%`}</title>
          </circle>
        ))}
        <text x={l} y={H - 6} className="axis-label">{fmt(pts[0].at)}</text>
        {pts.length > 1 && <text x={W - r} y={H - 6} className="axis-label" textAnchor="end">{fmt(pts[pts.length - 1].at)}</text>}
      </svg>
      <div className="chart-legend small">
        {KINDS.filter((k) => pts.some((p) => p.kind === k.key)).map((k) => <span key={k.key}><i className={'k-' + k.key} />{k.label}</span>)}
        {pts.some((p) => p.redo) && <span><i className="redo-key" />Redo</span>}
        <span className="muted">Last 5 average: <b>{Math.round(recent * 100)}%</b></span>
      </div>
    </div>
  );
}

// Accuracy (share right among questions tried) per level, with how many were tried underneath.
function LevelChart({ stats }: { stats: ReturnType<typeof levelStats> }) {
  if (!stats.some((s) => s.tried)) return <ChartEmpty text="Answer a few practice questions to see how each level is going." />;
  const W = 260, H = 160, t = 22, b = 36, bw = 46, gap = (W - 3 * bw) / 4;
  const y = (v: number) => t + (1 - v) * (H - t - b);
  return (
    <div className="level-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={stats.map((s) => `${s.label} ${s.tried ? Math.round(s.score * 100) + '%' : 'not tried'}`).join(', ')}>
        <line x1={0} x2={W} y1={y(0)} y2={y(0)} className="grid-line" />
        {stats.map((s, i) => {
          const x = gap + i * (bw + gap);
          return (
            <g key={s.key} className={'lv ' + s.key}>
              <rect x={x} y={y(1)} width={bw} height={y(0) - y(1)} rx={8} className="lv-track" />
              {s.tried > 0 && <rect x={x} y={y(s.score)} width={bw} height={Math.max(0, y(0) - y(s.score))} rx={8} className="lv-fill" />}
              <text x={x + bw / 2} y={y(s.tried ? s.score : 0) - 6} textAnchor="middle" className="lv-value">{s.tried ? `${Math.round(s.score * 100)}%` : '–'}</text>
              <text x={x + bw / 2} y={H - 20} textAnchor="middle" className="lv-name">{s.label}</text>
              <text x={x + bw / 2} y={H - 6} textAnchor="middle" className="axis-label">{s.tried}/{s.total} tried</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// First try vs latest try over a subject's practice questions, and how many redos.
function redoStats(st?: SubjectStats) {
  const qs = Object.values(st?.q ?? {});
  const first = qs.filter((q) => q.first !== null).map((q) => q.first!);
  const latest = qs.filter((q) => q.latest !== null).map((q) => q.latest!);
  const redos = qs.reduce((a, q) => a + q.tries - 1, 0) + (st?.runs.filter((r) => r.redo).length ?? 0);
  return { first: first.length ? avg(first) : null, latest: latest.length ? avg(latest) : null, redos };
}

// Exam set answers in a subject: how many, their average mark (latest try), and how many wait for marking.
function examStats(st?: SubjectStats) {
  const qs = Object.values(st?.exam ?? {});
  const marked = qs.filter((q) => q.latest !== null).map((q) => q.latest!);
  return { answered: qs.length, avg: marked.length ? avg(marked) : null, waiting: qs.length - marked.length };
}

function SubjectBlock({ s, st, chapters }: { s: Sub; st?: SubjectStats; chapters: ChapterSummary[] }) {
  const first = Object.assign({}, ...chapters.map((c) => chapterStats(st, c).first)) as Record<string, number>;
  const levels = Object.assign({}, ...chapters.map((c) => c.levels));
  const done = doneCount(st, chapters);
  const rs = redoStats(st);
  const ex = examStats(st);
  const examTotal = chapters.reduce((a, c) => a + (c.exam ?? 0), 0);
  const recent = (st?.runs ?? []).slice(-6).reverse();
  const label = (r: RunEntry) => (r.kind === 'daily' ? `Daily test ${r.ref.slice(6)}` : r.kind === 'mock' ? 'Mock test' : `Test: ${s.chapters.find((c) => c.id === r.chapter)?.title ?? r.chapter}`);
  const pct = (x: number | null) => (x === null ? '–' : `${Math.round(x * 100)}%`);
  return (
    <section className={'dash-block s-' + s.base.split('/').pop()}>
      <header className="dash-head">
        <span className="dash-title">
          <Ring value={done / Math.max(1, s.chapters.length)} size={48} stroke={4.5} tone={done && done === s.chapters.length ? 'ok' : 'accent'} label={`${done} of ${s.chapters.length} chapters done`}><Icon name={s.icon} size={20} /></Ring>
          <span><h2><Link href={s.base}>{s.name}</Link></h2><span className="muted small">Semester {s.sem} · {done} of {s.chapters.length} chapters done</span></span>
        </span>
      </header>
      {st ? (
        <>
          <div className="stat-grid">
            <div className="stat stat-levels"><span className="stat-head">Practice by level (first tries)</span><LevelBars stats={levelStats(levels, first)} /></div>
            <div className="stat"><b>{pct(rs.first)}<span> first try</span></b><span>latest {pct(rs.latest)} · {rs.redos} redo{rs.redos === 1 ? '' : 's'}</span></div>
            {ex.answered > 0 && <div className="stat"><b>{pct(ex.avg)}<span> exam sets</span></b><span>{ex.answered} of {examTotal} answered{ex.waiting ? ` · ${ex.waiting} waiting for marking` : ''}</span></div>}
          </div>
          {recent.length > 0 && (
            <table className="history">
              <thead><tr><th>Test</th><th>Date</th><th>Score</th><th className="hide-sm">Time</th></tr></thead>
              <tbody>{recent.map((r) => (
                <tr key={r.id || r.at}>
                  <td>{label(r)}{r.redo && <span className="redo-tag">Redo · attempt {r.n}</span>}</td>
                  <td>{dayOf(r.at)}</td>
                  <td>{r.score === null ? <span className="score-pill">waiting</span> : <span className={'score-pill' + (r.score >= PASS ? ' ok' : '')}>{Math.round(r.score * 100)}%</span>}</td>
                  <td className="hide-sm">{fmtTime(r.seconds)}</td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </>
      ) : <p className="muted small">Not started yet. <Link href={s.base}>Open {s.name}</Link></p>}
    </section>
  );
}
