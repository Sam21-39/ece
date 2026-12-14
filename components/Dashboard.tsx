'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { ChapterSummary } from '@/content/load';
import { LEVELS } from '@/content/types';
import { LevelBars, levelStats } from './SubjectHome';
import Icon, { Ring } from './Icon';
import { useAuth } from '@/lib/auth';
import { answeredCount, avg, dailyStreak, emptySubject, exportCode, fmtTime, importCode, PASS, putSubject, useAll, type AllProgress, type RunRecord } from '@/lib/store';

type Sub = { id: string; sem: number; name: string; icon: string; base: string; chapters: ChapterSummary[] };
type Kind = 'daily' | 'test' | 'mock';
type Entry = RunRecord & { kind: Kind; subject: string };
const KINDS: { key: Kind; label: string }[] = [{ key: 'daily', label: 'Daily test' }, { key: 'test', label: 'Chapter test' }, { key: 'mock', label: 'Mock test' }];
const kindOf = (k: string): Kind => (k === 'daily' ? 'daily' : k === 'mock' ? 'mock' : 'test');
const dayKey = (d: Date) => d.toLocaleDateString('en-CA');

export default function Dashboard({ subjects }: { subjects: Sub[] }) {
  const all = useAll();
  const { user, role, signIn } = useAuth();
  if (!all) return (
    <main className="page wide">
      <h1>Your dashboard</h1>
      <div className="dash-tiles">{[0, 1, 2, 3].map((i) => <div key={i} className="tile skeleton" aria-hidden />)}</div>
      <div className="chart-grid">{[0, 1].map((i) => <div key={i} className="chart-card skeleton" aria-hidden />)}</div>
    </main>
  );
  const started = subjects.filter((s) => all[s.id]?.updated);
  const entries = allEntries(subjects, all);
  const done = subjects.reduce((a, s) => a + s.chapters.filter((c) => all[s.id]?.chapters[c.id]?.done).length, 0);
  const total = subjects.reduce((a, s) => a + s.chapters.length, 0);
  const answered = subjects.reduce((a, s) => a + answeredCount(all[s.id]), 0);
  const streak = dailyStreak(subjects.map((s) => all[s.id]));
  const results = Object.assign({}, ...subjects.flatMap((s) => Object.values(all[s.id]?.chapters ?? {}).map((c) => c.results))) as Record<string, number>;
  const levels = Object.assign({}, ...subjects.flatMap((s) => s.chapters.map((c) => c.levels)));
  return (
    <main className="page wide dashboard">
      <h1 className="page-title"><span className="title-icon"><Icon name="chart" size={24} /></span>Your dashboard</h1>
      <p className="muted">
        {user && role ? 'Progress is saved online and on this device.' : user ? 'Progress is saved on this device. Online saving starts once the admin gives your account access.' : <>Progress is saved on this device. <button className="link" onClick={signIn}>Sign in</button> to keep it across phones and laptops.</>}
      </p>
      <div className="dash-tiles">
        <div className="tile"><span className="ps-icon ok"><Icon name="layers" /></span><b>{done}<small>/{total}</small></b><span>chapters done</span></div>
        <div className="tile"><span className="ps-icon"><Icon name="target" /></span><b>{answered}</b><span>questions answered</span></div>
        <div className="tile"><span className={'ps-icon warm' + (streak ? ' lit' : '')}><Icon name="flame" /></span><b>{streak}<small> {streak === 1 ? 'day' : 'days'}</small></b><span>daily streak</span></div>
        <div className="tile"><span className="ps-icon gold"><Icon name="trophy" /></span><b>{entries.length}</b><span>tests finished{entries.length ? `, ${entries.filter((e) => e.score >= PASS).length} passed` : ''}</span></div>
      </div>
      {!started.length ? (
        <div className="empty dash-empty">
          <EmptyArt />
          <b>Nothing to chart yet</b>
          <span>Open a chapter from the <Link href="/#semesters">semester list</Link>. Your scores, streak and activity show up here as you go.</span>
        </div>
      ) : (
        <div className="chart-grid">
          <section className="chart-card">
            <h2><Icon name="calendar" size={18} /> Activity <span className="muted small">last 12 weeks</span></h2>
            <Heatmap entries={entries} />
          </section>
          <section className="chart-card">
            <h2><Icon name="trend" size={18} /> Scores over time</h2>
            {entries.length ? <ScoreLine entries={entries} /> : <ChartEmpty text="Finish a daily, chapter or mock test to start this chart." />}
          </section>
          <section className="chart-card">
            <h2><Icon name="target" size={18} /> Accuracy by level <span className="muted small">practice</span></h2>
            <LevelChart stats={levelStats(levels, results)} />
          </section>
        </div>
      )}
      <h2 className="section-title"><Icon name="book" size={20} /> Subjects</h2>
      {subjects.map((s) => <SubjectBlock key={s.id} s={s} />)}
    </main>
  );
}

function allEntries(subjects: Sub[], all: AllProgress): Entry[] {
  return subjects
    .flatMap((s) => Object.entries(all[s.id]?.history ?? {}).flatMap(([k, list]) => list.map((r) => ({ ...r, kind: kindOf(k), subject: s.name }))))
    .sort((a, b) => a.at.localeCompare(b.at)); // stable: same-day runs keep their order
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
function Heatmap({ entries }: { entries: Entry[] }) {
  const count: Record<string, number> = {};
  entries.forEach((e) => { count[e.at] = (count[e.at] ?? 0) + 1; });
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
          <title>{`${day.toLocaleDateString('en', { day: 'numeric', month: 'short' })}: ${n ? `${n} test${n > 1 ? 's' : ''}` : 'no tests'}`}</title>
        </rect>,
      );
    }
  }
  const W = L + 12 * (C + G), H = T + 7 * (C + G);
  return (
    <div className="heatmap">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tests finished on ${active} days in the last 12 weeks`}>
        {months}
        {['Mon', 'Wed', 'Fri'].map((t, i) => <text key={t} x={0} y={T + (i * 2) * (C + G) + 11} className="hm-label">{t}</text>)}
        {cells}
      </svg>
      <div className="hm-legend muted small"><span>{active ? `Tests finished on ${active} day${active > 1 ? 's' : ''}` : 'No tests in these weeks yet'}</span><span className="hm-scale">Less {[0, 1, 2, 3, 4].map((i) => <i key={i} className={'hm h' + i} />)} More</span></div>
    </div>
  );
}

// Every finished test in date order, last 30, coloured by kind. The dashed line is the pass mark.
function ScoreLine({ entries }: { entries: Entry[] }) {
  const pts = entries.slice(-30);
  const W = 320, H = 170, l = 34, r = 10, t = 12, b = 26;
  const x = (i: number) => l + (pts.length > 1 ? (i / (pts.length - 1)) * (W - l - r) : (W - l - r) / 2);
  const y = (v: number) => t + (1 - v) * (H - t - b);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.score).toFixed(1)}`).join('');
  const area = pts.length > 1 ? `${line}L${x(pts.length - 1).toFixed(1)} ${y(0)}L${x(0).toFixed(1)} ${y(0)}Z` : '';
  const fmt = (s: string) => new Date(s + 'T00:00').toLocaleDateString('en', { day: 'numeric', month: 'short' });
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
          <circle key={i} cx={x(i)} cy={y(p.score)} r={4} className={'line-dot k-' + p.kind}>
            <title>{`${KINDS.find((k) => k.key === p.kind)!.label}, ${p.subject}, ${fmt(p.at)}: ${Math.round(p.score * 100)}%`}</title>
          </circle>
        ))}
        <text x={l} y={H - 6} className="axis-label">{fmt(pts[0].at)}</text>
        {pts.length > 1 && <text x={W - r} y={H - 6} className="axis-label" textAnchor="end">{fmt(pts[pts.length - 1].at)}</text>}
      </svg>
      <div className="chart-legend small">
        {KINDS.filter((k) => pts.some((p) => p.kind === k.key)).map((k) => <span key={k.key}><i className={'k-' + k.key} />{k.label}</span>)}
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

function SubjectBlock({ s }: { s: Sub }) {
  const all = useAll()!;
  const p = all[s.id];
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [tools, setTools] = useState(false);
  const results = Object.assign({}, ...Object.values(p?.chapters ?? {}).map((c) => c.results)) as Record<string, number>;
  const levels = Object.assign({}, ...s.chapters.map((c) => c.levels));
  const stats = levelStats(levels, results);
  const done = s.chapters.filter((c) => p?.chapters[c.id]?.done).length;
  const cards = s.chapters.reduce((a, c) => a + c.cards, 0);
  const known = Object.values(p?.chapters ?? {}).reduce((a, c) => a + Object.values(c.cards ?? {}).filter((v) => v === 1).length, 0);
  const runs: [string, RunRecord][] = Object.entries(p?.history ?? {}).flatMap(([k, list]) => list.map((r) => [k, r] as [string, RunRecord]));
  const recent = runs.slice(-6).reverse();
  const label = (k: string) => (k === 'daily' ? 'Daily test' : k === 'mock' ? 'Mock test' : `Test: ${s.chapters.find((c) => `test:${c.id}` === k)?.title ?? k}`);

  return (
    <section className={'dash-block s-' + s.base.split('/').pop()}>
      <header className="dash-head">
        <span className="dash-title">
          <Ring value={done / Math.max(1, s.chapters.length)} size={48} stroke={4.5} tone={done && done === s.chapters.length ? 'ok' : 'accent'} label={`${done} of ${s.chapters.length} chapters done`}><Icon name={s.icon} size={20} /></Ring>
          <span><h2><Link href={s.base}>{s.name}</Link></h2><span className="muted small">Semester {s.sem} · {done} of {s.chapters.length} chapters done</span></span>
        </span>
        <button className="small" onClick={() => setTools(!tools)} aria-expanded={tools}><Icon name={tools ? 'x' : 'refresh'} size={15} />{tools ? 'Hide' : 'Move or reset'}</button>
      </header>
      {p?.updated ? (
        <>
          <div className="stat-grid">
            <div className="stat stat-levels"><span className="stat-head">Practice by level</span><LevelBars stats={stats} /></div>
            <div className="stat"><b>{known}<span>/{cards}</span></b><span>revision cards known</span><span className="bar"><span style={{ width: `${(known / Math.max(1, cards)) * 100}%` }} /></span></div>
          </div>
          {recent.length > 0 && (
            <table className="history">
              <thead><tr><th>Test</th><th>Date</th><th>Score</th><th className="hide-sm">Time</th></tr></thead>
              <tbody>{recent.map(([k, r], i) => <tr key={i}><td>{label(k)}</td><td>{r.at}</td><td><span className={'score-pill' + (r.score >= PASS ? ' ok' : '')}>{Math.round(r.score * 100)}%</span></td><td className="hide-sm">{fmtTime(r.seconds)}</td></tr>)}</tbody>
            </table>
          )}
        </>
      ) : <p className="muted small">Not started yet. <Link href={s.base}>Open {s.name}</Link></p>}
      {tools && (
        <div className="tools-box">
          <p className="small muted">Move progress to another device without signing in: copy this code there and paste it below. Codes from the old one-subject sites work here too.</p>
          <div className="row-btns">
            <button onClick={() => navigator.clipboard.writeText(exportCode(p ?? emptySubject())).then(() => setMsg('Code copied.'))}><Icon name="copy" size={16} />Copy my progress code</button>
          </div>
          <textarea rows={3} value={code} onChange={(e) => setCode(e.target.value)} placeholder="Paste a progress code here" />
          <div className="row-btns">
            <button disabled={!code.trim()} onClick={() => {
              try { putSubject(s.id, importCode(code)); setCode(''); setMsg('Progress loaded.'); } catch { setMsg('That code could not be read. Check it was copied in full.'); }
            }}>Load this code</button>
            <button className="danger" onClick={() => { if (confirm(`Clear all progress in ${s.name} on this device${p ? ' and online' : ''}? This can't be undone.`)) { putSubject(s.id, { ...emptySubject(), updated: Date.now() }); setMsg('Progress cleared.'); } }}>Reset {s.name}</button>
          </div>
          {msg && <p className="small" role="status">{msg}</p>}
        </div>
      )}
      {p?.updated ? <p className="small muted">{LEVELS.length} levels: beginner questions check one idea, medium ones take a few steps, hard ones are exam length.</p> : null}
    </section>
  );
}
